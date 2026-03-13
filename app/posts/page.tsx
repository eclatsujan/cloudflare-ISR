import type { Post } from "@/app/templates/types";
import { getActiveTemplate, getListTemplateComponent } from "@/lib/templates";

/**
 * ISR: statically generated, revalidated every 60 seconds.
 * Uses the same active template as post detail pages; templates use shared components.
 */
export const revalidate = 60;

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5", {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export default async function PostsPage() {
  const [posts, { templateId }] = await Promise.all([
    getPosts(),
    Promise.resolve(getActiveTemplate()),
  ]);

  const ListTemplate = getListTemplateComponent(templateId);
  return (
    <ListTemplate
      posts={posts}
      revalidatedAt={new Date().toISOString()}
    />
  );
}
