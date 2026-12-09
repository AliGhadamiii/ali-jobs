import { notFound } from "next/navigation";
import { BlogArticleView } from "@/components/BlogArticleView";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { portfolioData } from "@/data/portfolio";

export function generateStaticParams() {
  return portfolioData.blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = portfolioData.blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <BlogArticleView post={post} />
      </main>
      <Footer />
    </div>
  );
}
