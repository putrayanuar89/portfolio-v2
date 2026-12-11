import type { Metadata } from 'next';
import { SkillsView } from '@/components/SkillsView';
import { getMessages } from '@/lib/i18n-server';
import { getLocale } from '@/lib/i18n-server';
import { getLocalizedPortfolio } from '@/lib/portfolio';

export async function generateMetadata(): Promise<Metadata> {
  const m = getMessages(await getLocale());
  return { title: m.skills.metaTitle };
}

export default async function SkillsPage() {
  const data = await getLocalizedPortfolio();
  return <SkillsView data={data} />;
}
