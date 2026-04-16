import { useCallback, useState } from "react";
import Button from "./components/Button";
import CopyButton from "./components/CopyButton";
import styles from "./App.module.css";

type Mode = "encode" | "decode";
type EncodeType = "component" | "full";

const EXAMPLES: Record<Mode, string> = {
  encode: "https://exemplo.com/busca?q=olá mundo&filtro=ação & reação",
  decode:
    "https%3A%2F%2Fexemplo.com%2Fbusca%3Fq%3Dol%C3%A1%20mundo%26filtro%3Da%C3%A7%C3%A3o%20%26%20rea%C3%A7%C3%A3o",
};

export default function UrlEncoderTool() {
  const [mode, setMode] = useState<Mode>("encode");
  const [encodeType, setEncodeType] = useState<EncodeType>("component");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const process = useCallback(
    (src?: string, m?: Mode, et?: EncodeType) => {
      const val = src ?? input;
      const md = m ?? mode;
      const typ = et ?? encodeType;

      if (!val.trim()) {
        setError(
          md === "encode"
            ? "Cole uma URL ou texto para codificar."
            : "Cole um texto codificado para decodificar.",
        );
        setOutput("");
        return;
      }

      try {
        let result: string;
        if (md === "encode") {
          result =
            typ === "component" ? encodeURIComponent(val) : encodeURI(val);
        } else {
          // Try decodeURIComponent first, fall back to decodeURI
          try {
            result = decodeURIComponent(val);
          } catch {
            result = decodeURI(val);
          }
        }
        setOutput(result);
        setError("");
      } catch (_e) {
        setOutput("");
        setError(
          md === "decode"
            ? "String inválida. Verifique se está corretamente codificada em URL."
            : "Erro ao codificar. Verifique o conteúdo.",
        );
      }
    },
    [input, mode, encodeType],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      process();
    }
  };

  const clear = () => {
    setInput("");
    setOutput("");
    setError("");
  };

  const loadExample = () => {
    const ex = EXAMPLES[mode];
    setInput(ex);
    setOutput("");
    setError("");
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    setOutput("");
    setError("");
  };

  const switchType = (t: EncodeType) => {
    setEncodeType(t);
    if (output) process(undefined, undefined, t);
  };

  const swapInputOutput = () => {
    if (!output) return;
    setInput(output);
    setOutput("");
    setError("");
    switchMode(mode === "encode" ? "decode" : "encode");
  };

  return (
    <div className={styles.wrapper}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <Button
            onClick={() => process()}
            variant="primary"
            hint="Ctrl+Enter"
            size="sm"
          >
            {mode === "encode" ? "Codificar" : "Decodificar"}
          </Button>
          {output && (
            <Button onClick={swapInputOutput} variant="secondary" size="sm">
              ⇄ Inverter
            </Button>
          )}
          <Button onClick={clear} variant="ghost" size="sm">
            Limpar
          </Button>
          <Button onClick={loadExample} variant="ghost" size="sm">
            Exemplo
          </Button>
        </div>
        <div className={styles.toolbarRight}>
          {/* Mode */}
          <div className={styles.switch}>
            <button
              type="button"
              onClick={() => switchMode("encode")}
              className={`${styles.switchBtn} ${mode === "encode" ? styles.switchActive : ""}`}
            >
              Codificar
            </button>
            <button
              type="button"
              onClick={() => switchMode("decode")}
              className={`${styles.switchBtn} ${mode === "decode" ? styles.switchActive : ""}`}
            >
              Decodificar
            </button>
          </div>
          {/* Encode type (only in encode mode) */}
          {mode === "encode" && (
            <div className={styles.typeSwitch}>
              <button
                type="button"
                onClick={() => switchType("component")}
                className={`${styles.typeBtn} ${encodeType === "component" ? styles.typeActive : ""}`}
                title="encodeURIComponent — codifica tudo exceto A-Z a-z 0-9 - _ . ! ~ * ' ( )"
              >
                Component
              </button>
              <button
                type="button"
                onClick={() => switchType("full")}
                className={`${styles.typeBtn} ${encodeType === "full" ? styles.typeActive : ""}`}
                title="encodeURI — preserva caracteres de estrutura de URL como :// / ? = &"
              >
                Full URI
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Panels */}
      <div className={styles.panels}>
        {/* Input */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelLabel}>
              {mode === "encode" ? "Texto / URL Original" : "URL Codificada"}
            </span>
            {input && (
              <span className={styles.panelCount}>
                {input.length} caracteres
              </span>
            )}
          </div>
          <textarea
            className={styles.textarea}
            placeholder={
              mode === "encode"
                ? "Cole uma URL ou texto para codificar..."
                : "Cole uma URL codificada para decodificar..."
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
          />
        </div>

        {/* Divider */}
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
        </div>

        {/* Output */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelLabel}>
              {error
                ? "Erro"
                : mode === "encode"
                  ? "URL Codificada"
                  : "Texto / URL Original"}
            </span>
            {output && !error && <CopyButton text={output} color="cyan" />}
          </div>
          {error ? (
            <div className={styles.errorBox}>
              <span className={styles.errorIcon}>✕</span>
              <span>{error}</span>
            </div>
          ) : (
            <textarea
              className={`${styles.textarea} ${mode === "encode" ? styles.outputEncode : styles.outputDecode}`}
              value={output}
              readOnly
              placeholder={
                mode === "encode"
                  ? "A URL codificada aparece aqui..."
                  : "O texto decodificado aparece aqui..."
              }
              spellCheck={false}
            />
          )}
        </div>
      </div>

      {/* Info strip when encode mode selected */}
      {mode === "encode" && (
        <div className={styles.infoStrip}>
          {encodeType === "component" ? (
            <span>
              <code>encodeURIComponent</code> — codifica <strong>todos</strong>{" "}
              os caracteres especiais incluindo <code>: / ? = &</code>. Use para
              codificar <em>parâmetros</em> individuais de uma query string.
            </span>
          ) : (
            <span>
              <code>encodeURI</code> — preserva a estrutura da URL (
              <code>:// / ? = &</code>). Use para codificar uma URL{" "}
              <em>completa</em> mantendo-a válida e navegável.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
