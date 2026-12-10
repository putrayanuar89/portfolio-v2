import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/ArticleView';
import { getPortfolio } from '@/lib/portfolio';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const data = await getPortfolio();
  return data.projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPortfolio();
  const project = data.projects.find((item) => item.id === slug);

  if (!project) {
    return { title: 'Post Not Found — ATPY.' };
  }

  return {
    title: `${project.title} — ATPY.`,
    description: project.summary
  };
}

export default async function ProjectPostPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await getPortfolio();
  const index = data.projects.findIndex((project) => project.id === slug);

  if (index === -1) {
    notFound();
  }

  const { default: Post } = await import(`@/content/blog/${slug}.mdx`);

  return (
    <ArticleView
      project={data.projects[index]}
      previous={index > 0 ? data.projects[index - 1] : null}
      next={index < data.projects.length - 1 ? data.projects[index + 1] : null}
    >
      <Post />
    </ArticleView>
  );
}
