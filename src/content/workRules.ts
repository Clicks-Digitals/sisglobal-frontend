import type { TsoBlock } from '@/data/tsoPages'

/*
 * How the Idarat TSO and Identiti ICT pages read their blocks. The page
 * components and the built-in content both follow these, so they agree on which
 * cards carry a picture.
 */

export type SectionBlock = Extract<TsoBlock, { type: 'section' }>
export type CardItem = NonNullable<SectionBlock['items']>[number]

export function isSection(block: TsoBlock): block is SectionBlock {
  return block.type === 'section'
}

/** A service line as offered on an overview page: tags and a link to its own page. */
export function isOffer(block: TsoBlock) {
  return block.type === 'section' && Boolean(block.chips && block.link)
}

export function isEcosystem(block: { title?: string }) {
  return block.title === 'Technology Ecosystem'
}

/** A block that belongs to the service opened by the section before it. */
export function isServicePart(block: TsoBlock) {
  if (block.type === 'cta') return !block.title
  return isSection(block) && !block.id && !block.steps && !block.why && !block.chips && !isEcosystem(block)
}

/** The name a card's stock picture is filed under: where the card leads, or failing that its title. */
export function cardPhotoKey(item: CardItem): string {
  const path = item.href?.startsWith('/') ? item.href : undefined
  const hash = !path && item.href ? item.href.replace('#', '') : undefined
  return path?.split('/').pop() || hash || item.title
}

/** Whether a list of cards is drawn with pictures: its cards lead somewhere, or have pictures of their own. */
export function hasPictures(items: CardItem[] | undefined): boolean {
  return Boolean(items?.some((item) => item.href || item.image))
}

/**
 * The positions of the blocks whose cards are drawn with pictures.
 * `photoCards` is whether the cards inside a service get pictures too (Idarat TSO: yes, Identiti ICT: no).
 */
export function picturedBlocks(blocks: TsoBlock[], photoCards: boolean): Set<number> {
  const pictured = new Set<number>()
  let index = 0
  while (index < blocks.length) {
    const block = blocks[index]
    if (isOffer(block)) {
      index += 1
      continue
    }
    if (isSection(block) && block.id) {
      index += 1
      while (index < blocks.length && isServicePart(blocks[index])) {
        const part = blocks[index]
        if (photoCards && isSection(part) && part.items) pictured.add(index)
        index += 1
      }
      continue
    }
    if (isSection(block) && !block.steps && !block.why && block.items?.some((item) => item.href)) pictured.add(index)
    index += 1
  }
  return pictured
}
