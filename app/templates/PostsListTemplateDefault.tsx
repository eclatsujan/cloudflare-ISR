import { ListPageHeader } from "@/app/components/ListPageHeader";
import { PageContainer } from "@/app/components/PageContainer";
import { PostListItem } from "@/app/components/PostListItem";
import type { PostsListTemplateProps } from "./types";

export function PostsListTemplateDefault({ posts, revalidatedAt }: PostsListTemplateProps) {
  return (
    <PageContainer variant="default">
      <ListPageHeader revalidatedAt={revalidatedAt} variant="default" />
      <ul style={{ listStyle: "none", padding: 0 }}>
        {posts.map((post) => (
          <PostListItem key={post.id} post={post} variant="default" />
        ))}
      </ul>
    </PageContainer>
  );
}
