import { PageContainer } from "@/app/components";
import { getActiveTemplate } from "@/lib/templates";

export default function Home() {
  const { templateId } = getActiveTemplate();

  return (
    <PageContainer variant={templateId}>
      <h1
        style={
          templateId === "minimal"
            ? {
                marginBottom: "1.5rem",
                fontSize: "2.25rem",
                fontWeight: 400,
                fontFamily: "Georgia, serif",
                color: "#111827",
              }
            : templateId === "card"
              ? { marginBottom: "0.5rem", fontSize: "1.875rem", color: "#111827" }
              : undefined
            }
        >
          Next.js on Cloudflare with ISR
        </h1>
      <p
        style={
          templateId === "minimal"
            ? { fontSize: "1.125rem", lineHeight: 1.7, color: "#4b5563", fontFamily: "Georgia, serif" }
            : templateId === "card"
              ? { color: "#4b5563", lineHeight: 1.6 }
              : undefined
        }
        >
        This app runs on Cloudflare Workers using the OpenNext adapter and supports
        Incremental Static Regeneration (ISR).
      </p>
      <ul style={templateId === "minimal" ? { fontFamily: "Georgia, serif" } : undefined}>
        <li>
          <a
            href="/posts"
            style={
              templateId === "card"
                ? { color: "#2563eb", textDecoration: "none", fontWeight: 500 }
                : undefined
            }
          >
            /posts
          </a>
          {" "}
          — Time-based ISR (revalidate every 60s)
        </li>
      </ul>
    </PageContainer>
  );
}
