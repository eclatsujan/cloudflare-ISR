import { BackLink } from "@/app/components/BackLink";
import { PageContainer } from "@/app/components/PageContainer";
import { PostArticle } from "@/app/components/PostArticle";
import type { PostTemplateProps } from "./types";

export function PostTemplateDefault({ post, backHref = "/posts" }: PostTemplateProps) {
  return (
    <PageContainer variant="default">
      <BackLink href={backHref} variant="default" />
      <PostArticle post={post} variant="default" />
    </PageContainer>
  );
}
