import type { Metadata } from 'next';
import { ProjectsView } from '@/components/ProjectsView';
import { getLocale, getMessages } from '@/lib/i18n-server';
import { getLocalizedPortfolio } from '@/lib/portfolio';

export async function generateMetadata(): Promise<Metadata> {
  const m = getMessages(await getLocale());
  return { title: m.projects.metaTitle };
}

export default async function ProjectsPage() {
  const data = await getLocalizedPortfolio();
  return <ProjectsView data={data} />;
}
