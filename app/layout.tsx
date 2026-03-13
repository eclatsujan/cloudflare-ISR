import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ISR Test — Next.js on Cloudflare",
  description: "Next.js app on Cloudflare Workers with Incremental Static Regeneration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, padding: "1rem" }}>
        <header style={{ marginBottom: "2rem", borderBottom: "1px solid #eee" }}>
          <nav>
            <a href="/" style={{ marginRight: "1rem" }}>Home</a>
            <a href="/posts" style={{ marginRight: "1rem" }}>Posts (ISR)</a>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
