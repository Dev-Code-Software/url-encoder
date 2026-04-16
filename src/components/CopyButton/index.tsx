"use client";

import { useState } from "react";
import styles from "./styles.module.css";

type CopyButtonColor = "green" | "cyan" | "purple";

interface CopyButtonProps {
  text: string;
  color?: CopyButtonColor;
  label?: string;
  labelCopied?: string;
  className?: string;
}

export default function CopyButton({
  text,
  color = "cyan",
  label = "Copiar",
  labelCopied = "✓ Copiado!",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const cls = [styles.copyBtn, styles[color], className]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" onClick={handleCopy} className={cls}>
      {copied ? labelCopied : label}
    </button>
  );
}
