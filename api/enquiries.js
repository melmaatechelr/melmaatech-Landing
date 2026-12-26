import { randomUUID } from "node:crypto";
import { z } from "zod";

const enquiry = z.object({
  kind: z.enum(["training", "project"]),
  subject: z.string().trim().min(2).max(200).regex(/^[^\r\n]+$/),
  email: z.string().trim().email().max(200),
  body: z.string().trim().min(10).max(5000),
}).strict();

// The recipient is server-controlled. Never expose the webhook URL or token to the client.
export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  const url = process.env.LEAD_WEBHOOK_URL;
  const enabled = URL.canParse(url) && new URL(url).protocol === "https:";
  if (request.method === "GET") return response.status(200).json({ enabled });
  if (request.method !== "POST") {
    response.setHeader("Allow", "GET, POST");
    return response.status(405).json({ accepted: false });
  }
  if (!enabled) return response.status(503).json({ accepted: false });
  if (request.headers["sec-fetch-site"] === "cross-site" ||
      request.headers["content-type"]?.split(";")[0] !== "application/json") {
    return response.status(400).json({ accepted: false });
  }
  const parsed = enquiry.safeParse(request.body);
  if (!parsed.success) return response.status(400).json({ accepted: false });

  const id = randomUUID();
  const headers = { "Content-Type": "application/json" };
  if (process.env.LEAD_WEBHOOK_TOKEN) headers.Authorization = "Bearer " + process.env.LEAD_WEBHOOK_TOKEN;
  try {
    const result = await fetch(url, {
      method: "POST", headers, redirect: "error", signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ ...parsed.data, id, receivedAt: new Date().toISOString() }),
    });
    if (result.ok) return response.status(202).json({ accepted: true, id });
  } catch {
    // Preserve the visitor's draft and keep provider details out of responses and logs.
  }
  return response.status(502).json({ accepted: false });
}
