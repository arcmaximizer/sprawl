import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { config } from './config'

type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

app.use('*', cors())

const layoutHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{title}}</title>
  <script src="/htmx.min.js"></script>
  <link rel="stylesheet" href="/style.css">
  <style>
    .page-content { animation: fade-in 0.35s ease-out forwards; }
    .wiki-logo { font-family: Georgia, serif; font-size: 1.5rem; font-weight: 500; }
  </style>
</head>
<body class="min-h-screen">
  <div class="wiki-container">
    <header class="wiki-header">
      <a href="/" class="wiki-logo">${config.name}</a>
    </header>
    <main class="wiki-main">
      <div class="page-content">{{content}}</div>
    </main>
    <footer class="wiki-footer">
      <p>${config.name} — ${config.description}</p>
    </footer>
  </div>
</body>
</html>`

function pageHtml(title: string, content: string): string {
  return layoutHtml.replace('{{title}}', title).replace('{{content}}', content)
}

app.get('/', async (c) => {
  const assets = c.env.ASSETS
  const pages = await listPages(assets)
  const pageLinks = pages.map(p => 
    `<a href="/wiki/${p.slug}" class="wiki-page-link"><div class="wiki-page-title">${p.title}</div><div class="wiki-page-excerpt">${p.excerpt}...</div></a>`
  ).join('')
  return c.html(pageHtml(config.name, `<div class="prose"><h1>Welcome to ${config.name}</h1><p>${config.description}.</p></div><div class="section-header">All Pages</div>${pageLinks || '<p>No pages yet.</p>'}`))
})

app.get('/wiki/:slug', async (c) => {
  const assets = c.env.ASSETS
  const slug = c.req.param('slug')
  const page = await getPage(assets, slug)
  
  if (!page) {
    return c.html(pageHtml('Not Found', '<h1>Page Not Found</h1><p>The requested page does not exist.</p>'), 404)
  }
  
  return c.html(pageHtml(page.title, `<h1>${page.title}</h1><div class="prose">${page.html}</div>`))
})

app.get('/search', async (c) => {
  const assets = c.env.ASSETS
  const query = c.req.query('q') ?? ''
  const results = query.length >= 2 ? await searchPages(assets, query) : []
  return c.html(pageHtml(`Search: ${query}`, `<h1>Search: ${query}</h1><p>${results.length} result${results.length !== 1 ? 's' : ''}</p>${results.map(p => `<a href="/wiki/${p.slug}" class="wiki-page-link"><div class="wiki-page-title">${p.title}</div></a>`).join('')}`))
})

app.notFound(async (c) => {
  return c.html(pageHtml('Not Found', '<h1>Not Found</h1><p>The page does not exist.</p>'), 404)
})

app.all('*', async (c) => {
  const url = new URL(c.req.url)
  if (url.pathname.startsWith('/_')) return c.text('Forbidden', 403)
  
  try {
    const res = await c.env.ASSETS.fetch(url.pathname.slice(1))
    if (res.ok) return new Response(res.body, { status: res.status, headers: res.headers })
  } catch (e) { console.error('Asset error:', e) }
  return c.text('Not Found', 404)
})

interface Page { slug: string; title: string; tags: string[]; html: string; excerpt: string }

async function listPages(assets: Fetcher): Promise<Page[]> {
  try {
    const res = await assets.fetch(new Request('https://assets.local/_pages.json'))
    if (res.ok) {
      const data = await res.json() as { pages: string[] }
      const pages: Page[] = []
      for (const slug of data.pages) {
        const page = await getPage(assets, slug)
        if (page) pages.push(page)
      }
      return pages.sort((a, b) => a.title.localeCompare(b.title))
    }
  } catch (e) { console.error('Error loading pages:', e) }
  return []
}

async function getPage(assets: Fetcher, slug: string): Promise<Page | null> {
  try {
    const res = await assets.fetch(new Request(`https://assets.local/wiki/${slug}.md`))
    if (!res.ok) return null
    const content = await res.text()
    const { metadata, body } = parseFrontmatter(content)
    return { slug, title: metadata.title || slug, tags: metadata.tags, html: mdToHtml(body), excerpt: body.slice(0, 120).replace(/[#*_]/g, '') }
  } catch (e) { return null }
}

async function searchPages(assets: Fetcher, query: string): Promise<Page[]> {
  const pages = await listPages(assets)
  return pages.filter(p => p.title.toLowerCase().includes(query.toLowerCase()))
}

function parseFrontmatter(content: string): { metadata: { title: string; tags: string[] }; body: string } {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { metadata: { title: '', tags: [] }, body: content }
  const fm = match[1]!, body = match[2]!
  return { metadata: { title: fm.match(/title:\s*(.+)/)?.[1]?.trim() ?? '', tags: fm.match(/tags:\s*(.+)/)?.[1]?.split(',').map(t => t.trim()) ?? [] }, body: body ?? '' }
}

function mdToHtml(md: string): string {
  let h = md.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  h = h.replace(/^### (.+)$/gm, '<h3>$1</h3>').replace(/^## (.+)$/gm, '<h2>$1</h2>').replace(/^# (.+)$/gm, '<h1>$1</h1>')
  const out: string[] = []
  let inList = false
  for (const line of h.split('\n')) {
    if (line.startsWith('- ')) { if (!inList) { out.push('<ul>'); inList = true } out.push(`<li>${line.slice(2)}</li>`) }
    else { if (inList) { out.push('</ul>'); inList = false } if (line.trim()) out.push(`<p>${line}</p>`) }
  }
  if (inList) out.push('</ul>')
  return out.join('').replace(/<p><\/p>/g, '').replace(/<p>(<h[123]>)/g, '$1').replace(/(<\/h[123]>)<\/p>/g, '$1')
}

export default app