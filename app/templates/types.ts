export type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

export type PostTemplateProps = {
  post: Post;
  backHref?: string;
};

export type PostsListTemplateProps = {
  posts: Post[];
  revalidatedAt?: string;
};
