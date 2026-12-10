import type { Metadata } from 'next';
import { ProjectsView } from '@/components/ProjectsView';
import { getPortfolio } from '@/lib/portfolio';

export const metadata: Metadata = {
  title: 'ATPY. — Engineering Project Blog'
};

export default async function ProjectsPage() {
  const data = await getPortfolio();
  return <ProjectsView data={data} />;
}
