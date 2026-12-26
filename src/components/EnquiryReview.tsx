import { useEffect, useRef, useState } from "react";
import { Copy, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { emailLink, type Draft } from "@/lib/enquiries";
import { trackEvent } from "@/lib/analytics";

export default function EnquiryReview({ draft }: { draft: Draft }) {
  const [direct, setDirect] = useState(false);
  const [state, setState] = useState<"ready" | "sending" | "sent" | "error">("ready");
  const [feedback, setFeedback] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const text = useRef<HTMLTextAreaElement>(null);
  const application = draft.kind === "application";

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
    trackEvent("enquiry_review", { kind: draft.kind });
    // Applications require a resume attachment in the applicant's mail client.
    if (application) return;
    const controller = new AbortController();
    fetch("/api/enquiries", { signal: controller.signal, cache: "no-store" })
      .then(response => response.ok && response.headers.get("content-type")?.includes("application/json")
        ? response.json() : null)
      .then(config => setDirect(config?.enabled === true))
      .catch(() => setDirect(false));
    return () => controller.abort();
  }, [application, draft.kind]);

  async function send() {
    setState("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok || (await response.json()).accepted !== true) throw new Error();
      trackEvent("enquiry_sent", { kind: draft.kind });
      setState("sent");
    } catch {
      setState("error");
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft.subject + "\n\n" + draft.body);
      setFeedback("Copied. Paste into a new email to support@melmaa.com.");
    } catch {
      text.current?.select();
      setFeedback("Copy the selected text and email it to support@melmaa.com.");
    }
  }

  if (state === "sent") return <p role="status" className="rounded-xl bg-emerald-50 p-4 text-emerald-900">
    Your enquiry was received. We’ll use the contact details you provided to reply.
  </p>;

  return (
    <div className="min-w-0 [overflow-wrap:anywhere] rounded-xl border border-indigo-200 bg-indigo-50 p-4 space-y-3 text-sm text-indigo-950">
      <h3 ref={heading} tabIndex={-1} className="scroll-mt-32 text-base">
        Review your {application ? "application" : "enquiry"}
      </h3>
      <p>{application ? "Attach your resume in your email app, then send your application to support@melmaa.com."
        : direct ? "Send your details to Melmaa Tech below or use your email app."
        : "Send your draft to support@melmaa.com using your email app. You can also copy it into webmail."}</p>
      <p className="break-words font-semibold">{draft.subject}</p>
      <textarea ref={text} aria-label="Prepared message" readOnly value={draft.body} rows={8}
        className="block w-full resize-y rounded-lg border border-indigo-200 p-3 bg-white text-slate-900" />
      <div className="flex flex-wrap gap-3">
        {direct && <Button type="button" disabled={state === "sending"} onClick={send}>
          <Send />{state === "sending" ? "Sending…" : "Send enquiry"}
        </Button>}
        <Button variant={direct ? "outline" : "default"} asChild>
          <a href={emailLink(draft)}><Mail />Open email app</a>
        </Button>
        <Button type="button" variant="outline" onClick={copy}><Copy />Copy draft</Button>
      </div>
      {state === "error" && <p role="alert">We couldn’t confirm delivery. Your draft is still here. You can send it by email.</p>}
      <p role="status">{feedback}</p>
    </div>
  );
}
