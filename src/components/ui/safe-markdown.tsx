import type { ReactNode } from "react";

function isSafeHref(href: string): boolean {
  if (href.startsWith("/")) return true;
  try {
    const parsed = new URL(href);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={key++}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.86em] text-indigo-700 dark:bg-white/10 dark:text-indigo-300"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={key++} className="font-semibold text-slate-950 dark:text-white">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("[")) {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (m && isSafeHref(m[2])) {
        const external = m[2].startsWith("http");
        parts.push(
          <a
            key={key++}
            href={m[2]}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="font-medium text-indigo-600 underline hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            {m[1]}
          </a>,
        );
      } else {
        parts.push(token);
      }
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export function SafeMarkdown({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <pre
          key={key++}
          className="overflow-x-auto rounded-xl bg-[#0b101b] p-4 font-mono text-[0.84rem] leading-relaxed text-slate-200"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    if (/^###\s+/.test(line)) {
      blocks.push(
        <h3 key={key++} className="mt-7 text-[1.25rem] font-bold text-slate-950 dark:text-white">
          {renderInline(line.replace(/^###\s+/, ""))}
        </h3>,
      );
      i++;
      continue;
    }

    if (/^##\s+/.test(line)) {
      blocks.push(
        <h2 key={key++} className="mt-9 text-[1.5rem] font-bold text-slate-950 dark:text-white">
          {renderInline(line.replace(/^##\s+/, ""))}
        </h2>,
      );
      i++;
      continue;
    }

    if (/^#\s+/.test(line)) {
      blocks.push(
        <h2 key={key++} className="mt-10 text-[1.75rem] font-extrabold text-slate-950 dark:text-white">
          {renderInline(line.replace(/^#\s+/, ""))}
        </h2>,
      );
      i++;
      continue;
    }

    if (/^>\s+/.test(line)) {
      blocks.push(
        <blockquote
          key={key++}
          className="border-l-4 border-indigo-500 bg-indigo-50/50 py-2 pl-4 italic text-slate-700 dark:border-indigo-400 dark:bg-indigo-500/10 dark:text-slate-300"
        >
          {renderInline(line.replace(/^>\s+/, ""))}
        </blockquote>,
      );
      i++;
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={key++} className="list-disc space-y-1.5 pl-6 text-slate-700 dark:text-slate-300">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (!line.trim()) {
      i++;
      continue;
    }

    blocks.push(
      <p key={key++} className="leading-[1.8] text-slate-700 dark:text-slate-300">
        {renderInline(line)}
      </p>,
    );
    i++;
  }

  return <div className="space-y-4 text-[1.02rem]">{blocks}</div>;
}
