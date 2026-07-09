import { Send, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppLink } from "@/services/api";

const SHARE_MESSAGE = `Hola! 👋 Te comparto el catálogo de Fersol Company: inversores, baterías y kits solares.

Visita: https://fersol.company/catalogo

¿Te interesa algún producto? Cotiza sin compromiso.`;

export function WhatsAppButton({ variant = "default", message }) {
  const link = getWhatsAppLink(message || SHARE_MESSAGE);

  return (
    <Button
      className={`rounded-2xl ${variant === "outline" ? "border-white/15 bg-white/5 hover:bg-white/10" : "bg-emerald-500 text-white hover:bg-emerald-400"}`}
      variant={variant === "outline" ? "outline" : "default"}
      onClick={() => window.open(link, "_blank")}
    >
      <Send className="mr-2 h-4 w-4" />
      {variant === "icon" ? "" : "Compartir por WhatsApp"}
    </Button>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400 hover:scale-110"
    >
      <Send className="h-6 w-6" />
    </a>
  );
}

export function WhatsAppShareButton() {
  return (
    <button
      onClick={() => {
        if (navigator.share) {
          navigator.share({
            title: "Fersol Company - Catálogo Solar",
            text: SHARE_MESSAGE,
            url: window.location.href,
          });
        } else {
          window.open(getWhatsAppLink(SHARE_MESSAGE), "_blank");
        }
      }}
      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
    >
      <Share2 className="h-4 w-4 text-emerald-400" />
      Compartir
    </button>
  );
}
