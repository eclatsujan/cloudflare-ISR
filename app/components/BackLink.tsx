type Variant = "default" | "card" | "minimal";

const styles: Record<Variant, React.CSSProperties> = {
  default: { display: "inline-block", marginBottom: "1rem" },
  card: {
    display: "inline-block",
    marginBottom: "1.5rem",
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: 500,
  },
  minimal: {
    display: "inline-block",
    marginBottom: "3rem",
    color: "#374151",
    textDecoration: "none",
    fontSize: "0.875rem",
  },
};

const labels: Record<Variant, string> = {
  default: "← Back to posts",
  card: "← Back to posts",
  minimal: "← Back",
};

type BackLinkProps = {
  href: string;
  variant?: Variant;
};

export function BackLink({ href, variant = "default" }: BackLinkProps) {
  return (
    <a href={href} style={styles[variant]}>
      {labels[variant]}
    </a>
  );
}
