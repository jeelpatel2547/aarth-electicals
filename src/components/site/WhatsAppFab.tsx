import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/site-data";

export const WHATSAPP_PREFILL = `Hello AARTH ELECTRICALS,

I visited your website and I'm interested in your transformer and electrical engineering services.

Please share more information regarding:

 My project requirements

 Quotation

 Product/Service details

 Estimated timeline

Looking forward to your response.

Thank you.`;

export const whatsappHref = (message: string = WHATSAPP_PREFILL) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;

export function WhatsAppFab() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noreferrer"
      aria-label="Contact on WhatsApp"
      title="Contact on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:scale-105 sm:px-5 sm:py-3.5"
    >
      <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
      <span className="hidden sm:inline">Contact on WhatsApp</span>
      <span className="absolute inset-0 rounded-full animate-ping bg-[#25D366]/40" aria-hidden />
    </a>
  );
}