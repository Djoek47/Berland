import { PRIVATE_HEADERS, buildUrl, hasSession, testerPassword } from "@/lib/testers"

export const dynamic = "force-dynamic"

// A plain HTML page, so it works with no JavaScript. Colours follow styles/faberland-tokens.css.
const STYLE = `
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0a0a09;color:#f4f1e9;font:16px/26px Inter,system-ui,sans-serif;min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:55px 21px}
header{display:flex;align-items:center;gap:13px;margin-bottom:55px}
header img{display:block}
main{width:100%;max-width:520px;background:#131210;border:1px solid #262420;border-radius:10px;padding:34px}
h1{font:600 26px/34px 'Space Grotesk',system-ui,sans-serif;letter-spacing:-.01em;margin-bottom:13px}
p,li{color:#a8a093}
label{display:block;font-size:14px;color:#a8a093;margin:21px 0 8px}
input{width:100%;height:55px;background:#0a0a09;color:#f4f1e9;border:1px solid #35312a;border-radius:10px;padding:0 13px;font-size:16px}
input:focus-visible,.button:focus-visible{outline:2px solid #d4a24c;outline-offset:2px}
.button{display:flex;align-items:center;justify-content:center;width:100%;height:55px;margin-top:21px;background:#d4a24c;color:#0a0a09;border:0;border-radius:10px;font:600 16px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none}
.button:hover{background:#e3b667}
.note{margin-top:13px;color:#d9825f;font-size:14px}
ol{margin:21px 0 0 21px}
li{margin-bottom:8px}
.after{margin-top:21px;border-top:1px solid #262420;padding-top:21px;font-size:14px;line-height:22px}
`

const page = (body: string, status = 200) =>
  new Response(
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Faberland testers</title>
<link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600&display=swap">
<style>${STYLE}</style>
</head>
<body>
<header>
<img src="/design/assets/mark-star.png" alt="" width="42" height="42">
<img src="/design/assets/faberland-cream.png" alt="Faberland" width="190" height="34">
</header>
<main>
${body}
</main>
</body>
</html>`,
    {
      status,
      headers: {
        ...PRIVATE_HEADERS,
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy":
          "default-src 'none'; img-src 'self'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      },
    },
  )

const MESSAGES: Record<string, string> = {
  wrong: "That password isn't right. Check it and try again.",
  wait: "Too many tries. Wait 15 minutes, then try again.",
}

export function GET(request: Request) {
  const password = testerPassword()
  if (!password) {
    return page(`<h1>Testing isn't open yet</h1><p>Come back when you've been sent a password.</p>`, 503)
  }

  if (!hasSession(request, password)) {
    const code = new URL(request.url).searchParams.get("e") ?? ""
    const message = Object.hasOwn(MESSAGES, code) ? `<p class="note" role="alert">${MESSAGES[code]}</p>` : ""
    return page(`<h1>Tester access</h1>
<p>Enter the password you were sent.</p>
<form method="post" action="/testers/login">
<label for="password">Password</label>
<input id="password" name="password" type="password" autocomplete="current-password" maxlength="200" required autofocus>
${message}
<button class="button" type="submit">Continue</button>
</form>`)
  }

  const download = buildUrl()
    ? `<a class="button" href="/testers/download">Download the Windows build</a>`
    : `<p class="note" role="status">The build isn't ready to download yet. Check back soon.</p>`

  return page(`<h1>Faberland test build</h1>
<p>Runs on a Windows PC that can do PC VR. Your Quest 2 shows it over Link.</p>
${download}
<ol>
<li>Download the file on your PC and unpack it.</li>
<li>Connect your Quest 2 with a Link cable or Air Link.</li>
<li>Once Link is on in the headset, start Faberland on the PC.</li>
</ol>
<p class="after">Something broke? Tell the person who sent you the password what you were doing and what you saw.</p>`)
}
