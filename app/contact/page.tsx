import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send the Spinwave team a message or suggest an album.",
};

export default function ContactPage() {
  return (
    <div className="max-w-xl">
      <SectionHeading title="Contact the Spinwave team" subtitle="Suggest an artist or album, report an issue, or share feedback about the music player." />
      <ContactForm />
    </div>
  );
}
