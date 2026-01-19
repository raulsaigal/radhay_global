import { ContactContent } from "@/components/pages/ContactContent";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | Radhay Global Connectd",
    description: "Get in touch with Radhay Global for premium digital marketing and web development services.",
};

export default function ContactPage() {
    return <ContactContent />;
}
