import { HomeView } from '@/components/HomeView';
import { getLocalizedPortfolio } from '@/lib/portfolio';

export default async function HomePage() {
  const data = await getLocalizedPortfolio();
  return <HomeView data={data} />;
}
