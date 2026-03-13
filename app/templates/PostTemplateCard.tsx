import { BackLink } from "@/app/components/BackLink";
import { PageContainer } from "@/app/components/PageContainer";
import { PostArticle } from "@/app/components/PostArticle";
import type { PostTemplateProps } from "./types";

export function PostTemplateCard({ post, backHref = "/posts" }: PostTemplateProps) {
  return (
    <PageContainer variant="card">
      <BackLink href={backHref} variant="card" />
      <PostArticle post={post} variant="card" />
    </PageContainer>
  );
}
