import type { Post } from "@/app/templates/types";

type Variant = "default" | "card" | "minimal";

type PostArticleProps = {
  post: Post;
  variant?: Variant;
};

export function PostArticle({ post, variant = "default" }: PostArticleProps) {
  if (variant === "card") {
    return (
      <article
        style={{
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
          backgroundColor: "#fff",
          border: "1px solid #e5e7eb",
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "#6b7280",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: "0.5rem",
          }}
        >
          Post #{post.id}
        </span>
        <h1 style={{ margin: "0 0 1rem", fontSize: "1.875rem", lineHeight: 1.2, color: "#111827" }}>
          {post.title}
        </h1>
        <p style={{ margin: 0, lineHeight: 1.7, color: "#4b5563" }}>{post.body}</p>
      </article>
    );
  }

  if (variant === "minimal") {
    return (
      <article>
        <p
          style={{
            margin: "0 0 0.5rem",
            fontSize: "0.8125rem",
            color: "#9ca3af",
            fontFamily: "ui-monospace, monospace",
          }}
        >
          #{post.id}
        </p>
        <h1
          style={{
            margin: "0 0 2rem",
            fontSize: "2.25rem",
            fontWeight: 400,
            lineHeight: 1.3,
            fontFamily: "Georgia, serif",
            color: "#111827",
          }}
        >
          {post.title}
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: "1.125rem",
            lineHeight: 1.8,
            color: "#4b5563",
            fontFamily: "Georgia, serif",
          }}
        >
          {post.body}
        </p>
      </article>
    );
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <p style={{ color: "#666", fontSize: "0.9rem" }}>Post #{post.id}</p>
      <p>{post.body}</p>
    </article>
  );
}
