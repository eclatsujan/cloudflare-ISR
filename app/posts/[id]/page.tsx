import { BackLink, PageContainer } from "@/app/components";
import type { Post } from "@/app/templates/types";
import { getActiveTemplate, getTemplateComponent } from "@/lib/templates";

/**
 * Dynamic route with ISR: pre-renders at build and revalidates on interval.
 * Uses active template from env (see GET /api/template for current template).
 */
export const revalidate = 60;

async function getPost(id: string): Promise<Post | null> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) return null;
  return res.json();
}

export async function generateStaticParams() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
  const posts = (await res.json()) as Post[];
  return posts.map((post) => ({ id: String(post.id) }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [post, { templateId }] = await Promise.all([
    getPost(id),
    Promise.resolve(getActiveTemplate()),
  ]);

  if (!post) {
    return (
      <PageContainer variant="default">
        <BackLink href="/posts" variant="default" />
        <h1>Post not found</h1>
      </PageContainer>
    );
  }

  const Template = getTemplateComponent(templateId);
  return <Template post={post} backHref="/posts" />;
}
