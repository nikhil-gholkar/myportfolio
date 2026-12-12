import { Check, Copy } from "lucide-react";
import { useState } from "react";

type CopyEmailProps = {
  email: string;
  dark?: boolean;
  className?: string;
};

export default function CopyEmail({ email, dark = false, className = "" }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
        dark
          ? "border-white/15 bg-white/5 text-slate-200 hover:border-white/30 hover:bg-white/10"
          : "border-slate-300 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-700"
      } ${className}`}
    >
      {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}
