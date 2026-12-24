// Pages are plain files made by scripts/pages.mjs. This is only used for the "not found" answer.
export const metadata = { title: "Faberland" }
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#0a2233", color: "#fff", font: "18px/1.5 system-ui, sans-serif" }}>{children}</body></html>
}
