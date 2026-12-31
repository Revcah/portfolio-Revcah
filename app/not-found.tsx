import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{
      minHeight: "100svh", display: "grid", placeItems: "center", textAlign: "center",
      padding: 24, fontFamily: "var(--font-jakarta), system-ui, sans-serif", color: "#07263f",
    }}>
      <div>
        <p style={{ fontFamily: "var(--font-mono), monospace", letterSpacing: 3, fontSize: 12, fontWeight: 700, color: "#075a9e" }}>
          404 — TERBAWA ANGIN / BLOWN AWAY
        </p>
        <h1 style={{ fontSize: "clamp(44px,9vw,84px)", lineHeight: 1, margin: "14px 0 10px", letterSpacing: -2 }}>
          REVCAH<span style={{ color: "#f59e0b" }}>.</span>
        </h1>
        <p style={{ color: "#3f637f", fontWeight: 600, margin: "0 0 26px" }}>
          Halaman ini tertiup angin. / This page blew away with the wind.
        </p>
        <Link href="/" style={{
          display: "inline-block", background: "#07263f", color: "#fff", fontWeight: 800,
          padding: "14px 26px", textDecoration: "none", clipPath: "polygon(0 0,100% 0,100% 72%,92% 100%,0 100%)",
          boxShadow: "6px 6px 0 #f59e0b",
        }}>
          Kembali ke beranda →
        </Link>
      </div>
    </main>
  );
}
