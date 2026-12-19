export type Entry = {
  hook: string
  slug: string
  title: string
  target: 'Browser' | 'Desktop'
}

// A target platform describes intent. Add launch destinations only after verification.
export const games: Entry[] = [
  { slug: 'rebound-reactor', title: 'Rebound Reactor', target: 'Browser',
    hook: 'Smash reactor bricks, dodge boss lasers and upgrade your paddle between chambers.' },
  { slug: 'orbital-salvage', title: 'Orbital Salvage', target: 'Browser',
    hook: 'Thread a towline through a drone field and bring your haul home in one piece.' },
  { slug: 'redlight-racing', title: 'Redlight Racing', target: 'Browser',
    hook: 'Stage at the line, time the launch and chase a perfect run down the drag strip.' },
  { slug: 'mud-county', title: 'Mud County', target: 'Desktop',
    hook: 'Winch stranded trucks out of the Florida swamp without bogging down your own rig.' },
  { slug: 'friday-night-clay', title: 'Friday Night Clay', target: 'Desktop',
    hook: 'Race a dirt modified under the lights. Follow the fast line as the clay changes lap by lap.' },
  { slug: 'neon-heist', title: 'Neon Heist', target: 'Browser',
    hook: 'Steal the cartridge, reroute security doors and shake the drones before the maze shifts.' },
  { slug: 'bankshot-bandit', title: 'Bankshot Bandit', target: 'Browser',
    hook: 'Three shots per table. Bank around brass posts and set off barrels on a tour of frontier saloons.' },
  { slug: 'runaway-rails', title: 'Runaway Rails', target: 'Browser',
    hook: 'Route opposing freight trains through a single siding. Watch the last car clear the switch.' },
  { slug: 'eight-second-echo', title: 'Eight Second Echo', target: 'Browser',
    hook: 'Record eight seconds of movement. Let an echo hold the plate while you race for the gate.' },
  { slug: 'dead-frequency', title: 'Dead Frequency', target: 'Desktop',
    hook: 'Take a sub into a sunken freighter. One ping might find the recorder and give away your position.' },
  { slug: 'gulf-rescue', title: 'Gulf Rescue', target: 'Desktop',
    hook: 'Hold a helicopter steady in the crosswind and lower a rescue basket to a stranded family.' },
]

export function source(game: Entry) {
  return 'https://github.com/Kodade/' + game.slug
}
