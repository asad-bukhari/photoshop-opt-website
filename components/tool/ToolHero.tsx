import { ShieldCheck } from 'lucide-react';
import type { ToolEntry } from '@/lib/types';
import { ToolIcon } from "./ToolIcon";
import { TOOL_CATEGORY_LABELS } from '@/lib/data/tools';

export function ToolHero({ tool }: { tool: ToolEntry }) {
  return (
    <header className="space-y-2.5 border-l-4 border-doc pl-3 sm:space-y-3 sm:pl-5">
      <p className="inline-flex items-center gap-1.5 rounded-md bg-doc-soft px-2 py-1 text-xs font-bold uppercase tracking-wider text-doc"><ToolIcon name={tool.icon} className="h-3.5 w-3.5" />{TOOL_CATEGORY_LABELS[tool.category]}</p>
      <h1 className="max-w-3xl font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
        {tool.h1}
      </h1>
      <p className="hidden max-w-2xl text-sm sm:block leading-relaxed sm:text-base text-ink-soft">{tool.intro}</p>
      <p className="flex max-w-2xl items-center gap-2 text-xs leading-relaxed text-ink-soft sm:text-sm">
        <ShieldCheck className="h-4 w-4 flex-shrink-0 text-doc" />
        <span>Your files stay on your device. The site uses analytics.</span>
      </p>
    </header>
  );
}
