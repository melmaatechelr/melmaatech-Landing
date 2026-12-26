import { useState, type FormEvent } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { programs, industrialBatch } from "@/lib/programs";
import { validPhone, phoneError, type Draft } from "@/lib/enquiries";
import EnquiryReview from "./EnquiryReview";

export default function TrainingEnquiry({ program = programs[0] }: { program?: typeof programs[number] }) {
  const [draft, setDraft] = useState<Draft | null>(null);

  const industrial = program.id === "industrial-training";
  const programName = industrial ? program.title + " – " + industrialBatch : program.title;

  function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const field = (name: string) => String(values.get(name) ?? "").trim();
    const body = [
      "Program: " + programName,
      "Name: " + field("name"),
      "Email: " + field("email"),
      "Phone: " + (field("phone") || "Not provided"),
      "College / branch: " + (field("college") || "Not provided"),
      "Preferred mode: " + field("mode"),
      "",
      field("message") || "Please share the next available dates, fees and joining requirements.",
    ].join("\n");
    setDraft({ kind: "training", subject: programName + " enquiry", body, email: field("email") });
  }

  return (
    <section id="training-enquiry" className="enquiry-panel" aria-labelledby="enquiry-title">
      <div>
        <p className="eyebrow">{program.title}</p>
        <h2 id="enquiry-title" className="text-3xl sm:text-4xl mt-3 mb-4">{industrial ? "Ask about the " + industrialBatch + " batch" : "Ask about the next intake"}</h2>
        <p className="text-slate-600 mb-5">Tell us what you want to learn. Ask about dates, fees, eligibility or the training format.</p>
        <p className="text-sm text-slate-600">You can review your message before you send it. Fields marked * are required.</p>
        <a className="inline-flex items-center gap-2 font-semibold text-indigo-700 py-3 mt-3" href="tel:+917997280049"><Phone size={18} />Call 7997280049</a>
      </div>
      <form method="post" onSubmit={prepareEnquiry} className="enquiry-form min-w-0" onChange={() => setDraft(null)}>
        <div className="grid sm:grid-cols-2 gap-4 min-w-0">
          <label>Full name *<input name="name" autoComplete="name" required minLength={2} maxLength={100}
            onInput={({ currentTarget }) => currentTarget.setCustomValidity(currentTarget.value.trim().length < 2 ? "Enter at least two characters." : "")} /></label>
          <label>Email address *<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
          <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={30}
            onInput={({ currentTarget }) => currentTarget.setCustomValidity(!currentTarget.value || validPhone(currentTarget.value) ? "" : phoneError)} /></label>
          <label>College / branch (optional)<input name="college" maxLength={150} /></label>
        </div>
        <label>Preferred training mode<select name="mode" defaultValue="Please help me choose"><option>Please help me choose</option><option>Online</option><option>Offline</option></select></label>
        <label>What would you like to know?<textarea name="message" rows={4} maxLength={1500} placeholder="Your questions about the program…" /></label>
        {draft ? <EnquiryReview draft={draft} /> :
          <Button type="submit" className="w-full min-h-12 gap-2 bg-indigo-700 hover:bg-indigo-800">Review enquiry <ArrowUpRight size={18} /></Button>}
      </form>
    </section>
  );
}
