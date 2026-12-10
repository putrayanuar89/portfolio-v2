import type { Metadata } from 'next';
import { SkillsView } from '@/components/SkillsView';
import { getPortfolio } from '@/lib/portfolio';

export const metadata: Metadata = {
  title: 'ATPY. — Services & Tools'
};

export default async function ToolsPage() {
  const data = await getPortfolio();
  return <SkillsView data={data} />;
}
