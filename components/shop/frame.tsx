import { SiteFooter, SiteHeader } from "@/components/site/chrome"

export function ShopFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="fl-site">
      <div className="fl-shell">
        <SiteHeader opaque />
        <main style={{ padding: "55px 0 0" }}>{children}</main>
      </div>
      <SiteFooter />
    </div>
  )
}

export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`

export const fieldStyle: React.CSSProperties = {
  width: "100%",
  height: 44,
  padding: "0 13px",
  borderRadius: 10,
  border: "1px solid var(--fl-border-strong)",
  background: "var(--fl-surface)",
  color: "var(--fl-ink)",
}

export const cardStyle: React.CSSProperties = {
  border: "1px solid var(--fl-border)",
  borderRadius: 10,
  background: "var(--fl-surface)",
  padding: 21,
}
