type Variant = "default" | "card" | "minimal";

const titleStyles: Record<Variant, React.CSSProperties> = {
  default: {},
  card: { marginBottom: "0.25rem", fontSize: "1.875rem", color: "#111827" },
  minimal: {
    marginBottom: "2rem",
    fontSize: "2.25rem",
    fontWeight: 400,
    fontFamily: "Georgia, serif",
    color: "#111827",
  },
};

const subtitleStyles: Record<Variant, React.CSSProperties> = {
  default: { color: "#666", fontSize: "0.9rem" },
  card: { color: "#6b7280", fontSize: "0.875rem", marginBottom: "1.5rem" },
  minimal: {
    marginBottom: "2rem",
    fontSize: "0.8125rem",
    color: "#9ca3af",
    fontFamily: "ui-monospace, monospace",
  },
};

type ListPageHeaderProps = {
  title?: string;
  revalidatedAt?: string;
  variant?: Variant;
};

export function ListPageHeader({
  title = "Posts (ISR)",
  revalidatedAt,
  variant = "default",
}: ListPageHeaderProps) {
  const isMinimal = variant === "minimal";
  const displayTitle = isMinimal ? "Posts" : title;
  const minimalTitleStyle = {
    ...titleStyles.minimal,
    marginBottom: revalidatedAt ? "0.5rem" : "2rem",
  };
  const h1Style = variant === "minimal" ? minimalTitleStyle : titleStyles[variant];
  return (
    <>
      <h1 style={h1Style}>{displayTitle}</h1>
      {revalidatedAt && (
        <p style={subtitleStyles[variant]}>
          {variant === "default" ? "Revalidated every 60 seconds. Last built: " : "Last built: "}
          {revalidatedAt}
        </p>
      )}
    </>
  );
}
