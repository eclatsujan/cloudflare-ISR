type CardProps = {
  children: React.ReactNode;
};

const style: React.CSSProperties = {
  padding: "2rem",
  borderRadius: "12px",
  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  backgroundColor: "#fff",
  border: "1px solid #e5e7eb",
};

export function Card({ children }: CardProps) {
  return <article style={style}>{children}</article>;
}
