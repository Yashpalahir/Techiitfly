import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

/** Homepage band for the "Building our own AI chatbot in 45 days" series. Links to the latest post. */
export default function AiBuildBand() {
  const latest = getAllPosts().find((p) => p.category === "AI & Chatbots");
  if (!latest) return null;

  return (
    <section
      id="ai-chatbot"
      style={{
        padding: "72px 24px",
        borderTop: "1px solid var(--border)",
        background: "var(--bg)",
      }}
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "40px",
          alignItems: "center",
        }}
      >
        {latest.cover && (
          <Link href={`/blog/${latest.slug}`} aria-label={latest.title} style={{ display: "block" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={latest.cover}
              alt={latest.coverAlt || latest.title}
              width={1200}
              height={630}
              loading="lazy"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: "14px",
                border: "1px solid var(--border)",
                boxShadow: "0 14px 40px rgba(0,0,0,0.18)",
              }}
            />
          </Link>
        )}

        <div>
          <span className="section-label">BUILDING IN PUBLIC · AI</span>
          <h2
            style={{
              fontFamily: "var(--font-instrument-serif)",
              fontSize: "clamp(2rem, 4vw, 2.9rem)",
              fontWeight: 400,
              lineHeight: 1.15,
              color: "var(--text)",
              margin: "12px 0 16px",
            }}
          >
            We&apos;re building our own AI chatbot, one day at a time.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-geist-sans)",
              fontSize: "1.05rem",
              lineHeight: 1.65,
              color: "var(--muted)",
              marginBottom: "24px",
            }}
          >
            A chatbot that answers from a business&apos;s own documents, Google Sheets and website. Over 45 days
            we&apos;re sharing how it works, what we built, and what we got wrong. It&apos;s in development, not
            open to the public yet.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link
              href={`/blog/${latest.slug}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "13px 22px",
                borderRadius: "8px",
                background: "var(--accent)",
                color: "var(--primary-btn-text)",
                fontFamily: "var(--font-geist-sans)",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Read the latest post <span>→</span>
            </Link>
            <Link
              href="/blog?category=AI+%26+Chatbots"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "12px 20px",
                borderRadius: "8px",
                border: "1.5px solid var(--border)",
                color: "var(--text)",
                fontFamily: "var(--font-geist-sans)",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              All posts in the series
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
