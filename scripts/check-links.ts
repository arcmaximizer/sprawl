#!/usr/bin/env bun
import { readdirSync, readFileSync } from 'fs'

const WIKI_DIR = './public/wiki'

function getAllPages(): Set<string> {
  const files = readdirSync(WIKI_DIR).filter(f => f.endsWith('.md'))
  return new Set(files.map(f => f.replace('.md', '')))
}

function checkLinks() {
  const pages = getAllPages()
  console.log('Checking for dead links...\n')
  
  let hasErrors = false
  
  for (const file of readdirSync(WIKI_DIR).filter(f => f.endsWith('.md'))) {
    const content = readFileSync(`${WIKI_DIR}/${file}`, 'utf-8')
    const slug = file.replace('.md', '')
    const links = [...content.matchAll(/\[([^\]]+)\]\(\/wiki\/([^)]+)\)/g)]
    
    for (const link of links) {
      const targetSlug = link[2]?.replace('.md', '') ?? ''
      if (targetSlug && !pages.has(targetSlug)) {
        console.log(`DEAD LINK in ${slug}: ${link[1] ?? ''} -> /wiki/${targetSlug}`)
        hasErrors = true
      }
    }
  }
  
  if (!hasErrors) {
    console.log('No dead links found.')
  }
  
  process.exit(hasErrors ? 1 : 0)
}

checkLinks()