import { MicroAppRunner } from "@/components/micro-apps/MicroAppRunner";

type AppPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function AppPage({ params }: AppPageProps) {
  const { slug } = await params;

  return <MicroAppRunner appSlug={slug} />;
}
