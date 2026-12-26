import { test, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync } from "node:fs";
import { createServer } from "vite";
import handler from "../api/enquiries.js";

const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});
after(() => server.close());
const { validPhone, contactSchema, applicationSchema, emailLink } = await server.ssrLoadModule("/src/lib/enquiries.ts");
const { programs, industrialPath, enquiryPath } = await server.ssrLoadModule("/src/lib/programs.ts");
const { platforms, industrialBatch, shiftOrigin, legacyTrainingPaths } = await server.ssrLoadModule("/src/lib/site.ts");
const { render, pages, origin } = await server.ssrLoadModule("/src/entry-server.tsx");
const html = route => readFileSync("dist" + route + "/index.html", "utf8");

test("Phone fields accept formatted local and international numbers and reject invalid input", () => {
  for (const phone of ["9876543210", "+91 98765-43210", "+1 (123) 456-7890"]) assert.ok(validPhone(phone));
  for (const phone of ["abcdefghij", "123456789", "1234567890123456", "++919876543210", "9876543210x"]) assert.ok(!validPhone(phone));
});

test("Careers and project forms render every required field and accept complete applications", () => {
  const person = { email: "test@example.com", phone: "+91 9876543210" };
  const application = { ...person, fullName: "Example Applicant", experience: "1-3", position: "Mobile App Developer", coverLetter: "I built a mobile app and would love to bring that experience to your team." };
  const project = { ...person, name: "Example Business", subject: "New website", projectType: "Other", budget: "Let's Discuss", message: "We need a new site." };
  for (const [url, schema, input] of [["/careers", applicationSchema, application], ["/contact", contactSchema, project]]) {
    for (const [name, field] of Object.entries(schema.shape)) {
      if (!field.isOptional()) assert.ok(html(url).includes('name="' + name + '"'), "missing " + name);
    }
    assert.ok(schema.safeParse(input).success);
    assert.ok(!schema.safeParse({ ...input, phone: "abcdefghij" }).success);
  }
  assert.ok(!applicationSchema.safeParse({ ...application, coverLetter: " ".repeat(60) }).success);
  assert.ok(!applicationSchema.safeParse({ ...application, coverLetter: "Too short" }).success);
});

test("Email handoff preserves spaces, Unicode, punctuation and line breaks", () => {
  const link = emailLink({subject: "Java & AI", body: "A + B\n₹100"});
  assert.equal(link, "mailto:support@melmaa.com?subject=Java%20%26%20AI&body=A%20%2B%20B%0D%0A%E2%82%B9100");
});

test("All six programs open the right student enquiry without business fields", async () => {
  assert.equal(new Set(programs.map(p => p.id)).size, 6);
  for (const p of programs) {
    const path = enquiryPath(p.id);
    assert.ok(html(p.link || "/trainings").includes('href="' + path + '"'));
    const page = await render(path);
    assert.ok(page.includes(p.title.replaceAll("&", "&amp;")));
    assert.match(page, /id="training-enquiry"/);
    assert.doesNotMatch(page, /name="(projectType|budget)"/);
  }
  assert.match(await render("/contact?interest=unknown"), /name="projectType"/);
});

test("Published pages have content, canonical metadata and working local assets and anchors", () => {
  const routes = pages.map(page => page.path);
  assert.equal(origin, "https://www.melmaatech.in");
  for (const route of routes) {
    const page = html(route);
    assert.doesNotMatch(page, /<p\b[^>]*>(?:(?!<\/p>)[\s\S])*?<div\b/);
    assert.equal(page.match(/<h1\b/g)?.length, 1);
    assert.ok(page.includes('rel="canonical" href="' + origin + route + '"'));
    for (const [, file] of page.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) assert.ok(existsSync("dist" + file), file);
    for (const [, base, id] of page.matchAll(/href="(\/?)#([^"]+)"/g)) {
      assert.ok((base ? html("/") : page).includes('id="' + id + '"'), route + " missing " + id);
    }
  }
  assert.match(readFileSync("dist/404.html", "utf8"), /noindex, nofollow/);
  assert.ok(!existsSync("dist/assets/support_list.json"));
  for (const width of [480, 800, 1200]) {
    const file = "/assets/training-collage-" + width + ".webp";
    assert.ok(html("/trainings").includes(file));
    assert.ok(statSync("dist" + file).size < 200000);
  }
});

test("Prerendered pages render visible content without opacity:0 and include consistent entity schemas", () => {
  for (const { path } of pages) {
    const page = html(path);
    const rendered = page.replace(/<noscript>[\s\S]*?<\/noscript>/gi, "");
    assert.equal((rendered.match(/opacity:\s*0(?:\D|$)/g) ?? []).length, 0, path + " has hidden opacity:0 SSR elements");
    const schemas = [...page.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    const types = schemas.map(s => s["@type"]);
    assert.ok(types.includes("Organization"), path + " missing Organization schema");
    assert.ok(types.includes("WebSite"), path + " missing WebSite schema");
    if (path !== "/") assert.ok(types.includes("BreadcrumbList"), path + " missing BreadcrumbList schema");
    if (path === "/contact") {
      assert.ok(types.includes("ContactPage"), "contact missing ContactPage schema");
      assert.ok(types.includes("ProfessionalService"), "contact missing ProfessionalService schema");
    }
    assert.ok(page.includes("3D-5-1/6, Western Street, Near LBC School"), path + " missing street address NAP");
    assert.ok(page.includes("534001"), path + " missing postal code NAP");
  }
  const notFound = readFileSync("dist/404.html", "utf8");
  assert.doesNotMatch(notFound, /property="og:url"/);
  assert.match(readFileSync("dist/robots.txt", "utf8"), /Disallow:\s*\/api\//);
  assert.match(html("/contact"), /href="\/careers"/);
  assert.match(html("/contact"), /href="\/trainings"/);
});

test("Server delivery requires configuration and valid data, and confirms only provider acceptance", async t => {
  const old = process.env.LEAD_WEBHOOK_URL;
  t.after(() => {
    if (old === undefined) delete process.env.LEAD_WEBHOOK_URL;
    else process.env.LEAD_WEBHOOK_URL = old;
  });
  const request = {
    method: "POST", headers: { "content-type": "application/json" },
    body: { kind: "project", subject: "New site", body: "Please call our team.", email: "team@example.com" },
  };
  const response = { setHeader() {}, status(code) { this.code = code; return this; }, json(value) { return value; } };
  const send = t.mock.method(globalThis, "fetch", async () => ({ ok: false }));
  delete process.env.LEAD_WEBHOOK_URL;
  assert.equal((await handler(request, response)).accepted, false);
  process.env.LEAD_WEBHOOK_URL = "https://example.invalid/test";
  await handler({ ...request, body: { ...request.body, kind: "application" } }, response);
  assert.equal(response.code, 400);
  assert.equal(send.mock.callCount(), 0);
  assert.equal((await handler(request, response)).accepted, false);
  assert.equal(response.code, 502);
  send.mock.mockImplementation(async () => ({ ok: true }));
  const accepted = await handler(request, response);
  assert.equal(accepted.accepted, true);
  assert.equal(accepted.id, JSON.parse(send.mock.calls[1].arguments[1].body).id);
});

test("The current intake matches the course schema, enquiry form, sitemap and hosting rules", async () => {
  const sitemap = readFileSync("dist/sitemap.xml", "utf8");
  const redirects = readFileSync("dist/_redirects", "utf8");
  const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));
  assert.ok(readFileSync("dist/robots.txt", "utf8").includes("Sitemap: " + origin + "/sitemap.xml"));
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).sort(), pages.map(p => origin + p.path).sort());
  for (const { path, image } of pages) {
    const page = html(path);
    assert.doesNotMatch(page, /melmaa\.tech|November 2026|industrial-training-november/i);
    assert.ok(page.includes('property="og:url" content="' + origin + path + '"'));
    assert.ok(page.includes('property="og:image" content="' + image + '"'));
    assert.ok(existsSync("dist" + new URL(image).pathname));
    if (path !== "/") {
      assert.ok(vercel.rewrites.some(r => r.source === path && r.destination === path + "/index.html"));
      assert.ok(redirects.includes(path + " " + path + "/index.html 200"));
    }
  }
  assert.ok(legacyTrainingPaths.includes("/trainings/industrial-training-november-2026"));
  for (const legacy of legacyTrainingPaths) {
    assert.ok(vercel.redirects.some(r => r.source === legacy && r.destination === origin + industrialPath && r.permanent));
    assert.ok(redirects.includes(legacy + " " + origin + industrialPath + " 301!"));
  }
  for (const route of ["/", "/trainings", industrialPath]) assert.ok(html(route).includes(industrialBatch));
  const course = JSON.parse(html(industrialPath).match(/id="course-schema">([^<]+)/)[1]);
  assert.equal(course.url, origin + industrialPath);
  assert.equal(course.hasCourseInstance.name, industrialBatch + " batch");
  assert.ok((await render(enquiryPath("industrial-training"))).includes(industrialBatch));
});

test("The services statement and four campus platforms are visible before JavaScript loads", () => {
  assert.ok(html("/").includes("Everything from Development to Branding Under One Roof"));
  assert.ok(html("/").includes("We deliver cutting-edge software &amp; branding solutions tailored to your business needs and objectives."));
  assert.deepEqual(platforms.map(p => p.name), ["Sadhana", "ECET", "Attendra", "ATS Pilot"]);
  assert.ok(html("/trainings").includes('id="programs"'));
  for (const route of ["/", "/platforms", "/trainings", industrialPath]) {
    const page = html(route);
    for (const p of platforms) {
      assert.ok(page.includes('href="' + p.url + '"'));
      assert.ok(page.includes('href="' + shiftOrigin + '/platforms/' + p.slug + '"'));
      assert.ok(page.includes(p.description.replaceAll("&", "&amp;")));
    }
  }
});
