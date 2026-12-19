type Entry = {
  slug: string
  title: string
  target: 'Browser' | 'Desktop'
}

// A target platform describes intent. Add launch destinations only after verification.
export const games: Entry[] = [
  { slug: 'rebound-reactor', title: 'Rebound Reactor', target: 'Browser' },
  { slug: 'orbital-salvage', title: 'Orbital Salvage', target: 'Browser' },
  { slug: 'redlight-racing', title: 'Redlight Racing', target: 'Browser' },
  { slug: 'mud-county', title: 'Mud County', target: 'Desktop' },
  { slug: 'friday-night-clay', title: 'Friday Night Clay', target: 'Desktop' },
  { slug: 'neon-heist', title: 'Neon Heist', target: 'Browser' },
  { slug: 'bankshot-bandit', title: 'Bankshot Bandit', target: 'Browser' },
  { slug: 'runaway-rails', title: 'Runaway Rails', target: 'Browser' },
  { slug: 'eight-second-echo', title: 'Eight Second Echo', target: 'Browser' },
  { slug: 'dead-frequency', title: 'Dead Frequency', target: 'Desktop' },
  { slug: 'gulf-rescue', title: 'Gulf Rescue', target: 'Desktop' },
]

export function source(game: Entry) {
  return 'https://github.com/Kodade/' + game.slug
}
