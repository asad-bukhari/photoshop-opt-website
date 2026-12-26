import type { ReactNode } from 'react';
import { HowToSteps } from './HowToSteps';
import { RelatedTools } from './RelatedTools';
import { ToolFaq } from './ToolFaq';
import { ToolHero } from './ToolHero';
import { getToolById } from '@/lib/data/tools';

export function ToolPage({ toolId, children }: { toolId: string; children: ReactNode }) {
  const tool = getToolById(toolId);
  if (!tool) return null;

  return (
    <div className="space-y-5 sm:space-y-9">
      <ToolHero tool={tool} />
      <div className="min-w-0">{children}</div>
      <HowToSteps steps={tool.howToSteps} />
      <ToolFaq items={tool.faq} />
      <RelatedTools toolId={tool.id} />
    </div>
  );
}
