import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import { Channels, ContactForm, FAQs, Locations } from "@/components/shared/ContactSections";

export const metadata: Metadata = {
  title: "Contact - Gold Gums",
  description: "Reach Gold Gums in Sagar, MP for adhesive enquiries, samples, pricing and support.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="D"
        eyebrow="Contact"
        title="Get in touch with us."
        italic={["touch"]}
        description="We're here to help with enquiries, support and product information. Reach out today: samples are available on request."
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />
      <Channels />
      <Locations />
      <ContactForm />
      <FAQs />
    </>
  );
}
