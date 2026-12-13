import type { WorkBlock } from '@/content/work'

/* Which part of a TSO or ICT page a block belongs to. */

/** The services a page holds: the ids of the blocks that open one. */
export function serviceIds(blocks: WorkBlock[]): Set<string> {
  return new Set(blocks.flatMap((block) => (block.type === 'section' && block.id ? [block.id] : [])))
}

/** The part of the page a block belongs to. A block left pointing at a service that is gone falls back to the overview. */
export function ownerOf(block: WorkBlock, services: Set<string>): string {
  return block.service && services.has(block.service) ? block.service : ''
}
