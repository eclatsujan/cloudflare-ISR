import { ListPageHeader } from "@/app/components/ListPageHeader";
import { PageContainer } from "@/app/components/PageContainer";
import { PostListItem } from "@/app/components/PostListItem";
import type { PostsListTemplateProps } from "./types";

export function PostsListTemplateMinimal({ posts, revalidatedAt }: PostsListTemplateProps) {
  return (
    <PageContainer variant="minimal">
      <ListPageHeader revalidatedAt={revalidatedAt} variant="minimal" />
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {posts.map((post) => (
          <PostListItem key={post.id} post={post} variant="minimal" />
        ))}
      </ul>
    </PageContainer>
  );
}
