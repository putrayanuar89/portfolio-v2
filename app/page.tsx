import { HomeView } from '@/components/HomeView';
import { getPortfolio } from '@/lib/portfolio';

export default async function HomePage() {
  const data = await getPortfolio();
  return <HomeView data={data} />;
}
