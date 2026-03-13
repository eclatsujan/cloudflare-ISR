import type { Post } from "@/app/templates/types";

type Variant = "default" | "card" | "minimal";

const listItemStyles: Record<Variant, React.CSSProperties> = {
  default: { marginBottom: "1rem", padding: "1rem", border: "1px solid #eee" },
  card: {
    marginBottom: "1rem",
    padding: "1.5rem",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    backgroundColor: "#fff",
    border: "1px solid #e5e7eb",
  },
  minimal: {
    marginBottom: "2rem",
    paddingBottom: "2rem",
    borderBottom: "1px solid #e5e7eb",
  },
};

const linkStyles: Record<Variant, React.CSSProperties> = {
  default: { fontWeight: "bold" },
  card: {
    fontWeight: 600,
    fontSize: "1.125rem",
    color: "#2563eb",
    textDecoration: "none",
  },
  minimal: {
    fontSize: "1.125rem",
    fontFamily: "Georgia, serif",
    color: "#111827",
    textDecoration: "none",
  },
};

const excerptStyles: Record<Variant, React.CSSProperties> = {
  default: { margin: "0.5rem 0 0", fontSize: "0.9rem", color: "#444" },
  card: { margin: "0.5rem 0 0", fontSize: "0.9rem", color: "#4b5563", lineHeight: 1.5 },
  minimal: {
    margin: "0.5rem 0 0",
    fontSize: "1rem",
    color: "#4b5563",
    lineHeight: 1.6,
    fontFamily: "Georgia, serif",
  },
};

type PostListItemProps = {
  post: Post;
  variant?: Variant;
};

export function PostListItem({ post, variant = "default" }: PostListItemProps) {
  const excerpt = post.body.slice(0, 80) + (post.body.length > 80 ? "…" : "");
  return (
    <li style={listItemStyles[variant]}>
      <a href={`/posts/${post.id}`} style={linkStyles[variant]}>
        {post.title}
      </a>
      <p style={excerptStyles[variant]}>{excerpt}</p>
    </li>
  );
}
