// The bare page behind /market, /pay and /wallet. No 3D here: these open on phones, often inside a wallet's own small browser.
import { PRIVATE } from "@/lib/http"

const project = () => { const v = (process.env.EMAIL_WALLET_PROJECT ?? "").trim(); return /^[\w-]{10,60}$/.test(v) ? v : "" }

export const marketPage = (h1: string, lead: string) => new Response(`<!DOCTYPE html>
<html lang="en"${project() && ` data-email-wallet="${project()}"`}>
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="referrer" content="origin">
<title>${h1.replace(/\.$/, "")} | Faberland</title>
<link rel="icon" href="/img/mark-star.png"><link rel="stylesheet" href="/css/market.css">
</head>
<body>
<header><a href="/" aria-label="Faberland, home"><img src="/img/mark-star.webp" alt="" width="34" height="34"><img src="/img/faberland-gold.webp" alt="Faberland" width="145" height="26"></a><nav aria-label="Market"><a href="/market">Market</a><a href="/wallet">Wallet</a><a href="/account">Account</a></nav></header>
<main><h1>${h1}</h1><p class="lead">${lead}</p><div id="view"></div></main>
<noscript><p>This page needs JavaScript.</p></noscript>
<script type="module" src="/js/market.js"></script>
<script type="module" src="/pace.js"></script>
</body>
</html>`, { headers: { ...PRIVATE, "Content-Type": "text/html; charset=utf-8" } })
