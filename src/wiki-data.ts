// Auto-generated - do not edit
export interface WikiPage {
  slug: string
  title: string
  tags: string[]
  content: string
}

export const wikiPages: WikiPage[] = [
  {
    "slug": "sino-american-hyperwar",
    "title": "Sino-American Hyperwar (2394)",
    "tags": [
      "america",
      "china",
      "war",
      "conflict"
    ],
    "content": "The **Sino-American Hyperwar** was the defining conflict of the 24th century, a seventeen-year struggle that reshaped the geopolitical order and ushered in the age of directed-energy warfare.\n\n## Origins\n\nTensions had been building since the 2340s as the People's Federation of China expanded its orbital infrastructure. The immediate cause of the war was the *Zheng He Incident* — the destruction of the Jupiter-4 mining collective by PLA-N (People's Liberation Army, Naval) forces in disputed asteroidal territory.\n\n## The War\n\nThe conflict spanned three phases:\n1. **Orbital War (2394–2401)** — Battles fought in cis-lunar space\n2. **Continental War (2401–2407)** — Direct strikes on mainland targets\n3. **Defeat War (2407–2411)** — American forces pushed back to the Pacific\n\nThe war introduced directed-energy weapons, autonomous swarm doctrinal, and the *Knox Array* — a network of orbital defense platforms that proved decisive in the final phase.\n\n## Aftermath\n\nThe Treaty of Honolulu (2410) established the Pacific Coalition and marked the end of American military dominance. An estimated 340 million died in the conflict."
  }
]

export function getPage(slug: string): WikiPage | undefined {
  return wikiPages.find(p => p.slug === slug)
}

export function getAllPages(): WikiPage[] {
  return [...wikiPages].sort((a, b) => a.title.localeCompare(b.title))
}

export function getAllTags(): { tag: string; count: number }[] {
  const tagCounts = new Map<string, number>()
  for (const page of wikiPages) {
    for (const tag of page.tags) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1)
    }
  }
  return Array.from(tagCounts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
}

export function getPagesByTag(tag: string): WikiPage[] {
  return wikiPages.filter(p => p.tags.includes(tag))
}

export function searchPages(query: string): WikiPage[] {
  const q = query.toLowerCase()
  return wikiPages.filter(p => p.title.toLowerCase().includes(q))
}
