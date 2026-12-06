"use client";

import { useState } from "react";
import styles from "./case.module.css";

export function CopyCaseLink() {
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState("");

  async function copy() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setFallback("");
    } catch {
      setCopied(false);
      setFallback(url);
    }
  }

  return <div className={styles.share}>
    <button className="button" type="button" onClick={copy}>{copied ? "Link copiado" : "Copiar link"}</button>
    <span className="sr-only" role="status">{copied ? "Link copiado para a área de transferência." : ""}</span>
    {fallback && <div className={styles.shareFallback}>
      <label htmlFor="case-link">Selecione para copiar</label>
      <input id="case-link" value={fallback} readOnly onFocus={(event) => event.target.select()} />
    </div>}
  </div>;
}
