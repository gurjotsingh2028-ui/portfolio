import { mkdir, writeFile } from 'node:fs/promises'
await writeFile('docs/CNAME', 'portfolio.gurjotsingh.me')
const dir = 'docs/portfolio'
await mkdir(dir, { recursive: true })
await writeFile(
  dir + '/index.html',
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Gurjot Singh — portfolio</title>
    <link rel="canonical" href="https://portfolio.gurjotsingh.me/" />
    <meta http-equiv="refresh" content="0; url=https://portfolio.gurjotsingh.me/" />
    <script>location.replace('https://portfolio.gurjotsingh.me/' + location.hash)</script>
  </head>
  <body style="background:#0f3b2d;color:#f6efe3;font-family:system-ui,sans-serif;padding:2rem">
    <p>This page moved to <a style="color:#f6efe3" href="https://portfolio.gurjotsingh.me/">portfolio.gurjotsingh.me</a>.</p>
  </body>
</html>
`
)
