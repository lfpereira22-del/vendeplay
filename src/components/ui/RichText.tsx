/** Renderiza **negrito** do conteúdo sem precisar de markdown completo. */
export function RichText({ text, className, strongClass = "font-extrabold text-primary" }: { text: string; className?: string; strongClass?: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span className={className}>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className={strongClass}>
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  );
}
