#!/usr/bin/env bun
import { readdirSync, writeFileSync } from 'fs'

const WIKI_DIR = './public/wiki'
const OUTPUT_FILE = './public/_pages.json'

function build() {
  console.log('Building wiki index...')
  
  const files = readdirSync(WIKI_DIR).filter(f => f.endsWith('.md'))
  const pages = files.map(f => f.replace('.md', ''))
  
  writeFileSync(OUTPUT_FILE, JSON.stringify({ pages }, null, 2))
  console.log(`Generated ${OUTPUT_FILE} with ${pages.length} page(s): ${pages.join(', ')}`)
}

build()