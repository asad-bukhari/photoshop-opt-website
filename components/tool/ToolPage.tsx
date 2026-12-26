import { ToolWorkspace } from '@/components/tool/ToolWorkspace';
import { Children, type ReactNode } from 'react';
import { HowToSteps } from './HowToSteps';
import { RelatedTools } from './RelatedTools';
import { ToolFaq } from './ToolFaq';
import { ToolHero } from './ToolHero';
import { getToolById } from '@/lib/data/tools';

export function ToolPage({ toolId, children }: { toolId: string; children: ReactNode }) {
  const tool = getToolById(toolId);
  if (!tool) return null;

  const [editor, ...guides] = Children.toArray(children);

  return (
    <div className="space-y-5 sm:space-y-9">
      <ToolHero tool={tool} />
      <ToolWorkspace>{editor}</ToolWorkspace>
      <div className="space-y-2">
        <details suppressHydrationWarning className="tool-options">
          <summary>How to use this tool</summary>
          <p className="text-sm text-ink-soft sm:hidden">{tool.intro}</p>
          <HowToSteps steps={tool.howToSteps} />
          {guides}
        </details>
        <details className="tool-options">
          <summary>Frequently asked questions</summary>
          <ToolFaq items={tool.faq} />
        </details>
        <details className="tool-options">
          <summary>Related tools</summary>
          <RelatedTools toolId={tool.id} />
        </details>
      </div>
    </div>
  );
}
