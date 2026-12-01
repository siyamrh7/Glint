import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

// Stub: build the form in src/components/forms with react-hook-form + contactSchema,
// and submit it to the submitContact Server Action in src/actions/forms.ts.
export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Contact</h1>
    </div>
  );
}
