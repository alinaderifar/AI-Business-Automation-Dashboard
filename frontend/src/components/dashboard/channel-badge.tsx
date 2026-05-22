import { Globe, Mail, MessageCircle, Send } from "lucide-react";
import type { Channel } from "@/lib/types";
import { cn } from "@/lib/utils";

const config: Record<Channel, { label: string; icon: React.ComponentType<{ className?: string }>; color: string }> = {
  website: { label: "Website", icon: Globe, color: "text-blue-400" },
  telegram: { label: "Telegram", icon: Send, color: "text-sky-400" },
  whatsapp: { label: "WhatsApp", icon: MessageCircle, color: "text-emerald-400" },
  email: { label: "Email", icon: Mail, color: "text-amber-400" },
};

export function ChannelBadge({ channel, className }: { channel: Channel; className?: string }) {
  const { label, icon: Icon, color } = config[channel];
  return (
    <span className={cn("inline-flex items-center gap-1 text-[10px] text-zinc-500", className)}>
      <Icon className={cn("h-3 w-3", color)} />
      {label}
    </span>
  );
}
