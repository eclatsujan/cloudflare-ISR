type Variant = "default" | "card" | "minimal";

const styles: Record<Variant, React.CSSProperties> = {
  default: {},
  card: { maxWidth: "42rem", margin: "0 auto" },
  minimal: { maxWidth: "36rem", margin: "0 auto", padding: "3rem 1rem" },
};

type PageContainerProps = {
  variant?: Variant;
  children: React.ReactNode;
};

export function PageContainer({ variant = "default", children }: PageContainerProps) {
  return <main style={styles[variant]}>{children}</main>;
}
