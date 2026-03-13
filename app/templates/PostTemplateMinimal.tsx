import { BackLink } from "@/app/components/BackLink";
import { PageContainer } from "@/app/components/PageContainer";
import { PostArticle } from "@/app/components/PostArticle";
import type { PostTemplateProps } from "./types";

export function PostTemplateMinimal({ post, backHref = "/posts" }: PostTemplateProps) {
  return (
    <PageContainer variant="minimal">
      <BackLink href={backHref} variant="minimal" />
      <PostArticle post={post} variant="minimal" />
    </PageContainer>
  );
}
