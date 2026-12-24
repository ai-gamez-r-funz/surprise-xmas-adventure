# Jingle Games 🎄

Four Christmas browser games that share one cast and one engine. The front page (`index.html`) lets you choose.

| Game | Folder | What it is | Best with |
|---|---|---|---|
| Jingle Kaiju 12 | [`kaiju/`](kaiju/) (code in `src/`) | Village building and monster brawling | Gamepad or keyboard |
| Jingle Quest | [`quest/`](quest/) | Point-and-click story | Touch |
| Jingle Express | [`express/`](express/) | Falling-cracker puzzle on a train | Touch |
| Silent Bite | [`station/`](station/) | Spooky-silly whodunnit | Gamepad or keyboard |

# Jingle Kaiju 12 🦖

A third-person Christmas village adventure and kaiju brawler for the browser, built with Three.js in the spirit of late Dreamcast arcade games.

Becky has lost her Christmas spirit. Over the twelve days of Christmas she helps Julio the elf (with Rudy the reindeer) and three friends who are each handling the wait for presents differently: **Beets**, who cannot sit still, **Pouch**, who tried to stay awake for all of it, and **Mei**, who thinks the waiting is the best part. Every good deed grows the tiniest village in the world. Every other night something very large comes to flatten it.

## Play

The game is a static site with no build step. To run it locally:

```bash
npx serve .
```

(or any static file server; opening `index.html` straight from disk will not work, because browsers block modules and models on `file://`).

To publish it, set **Settings → Pages → Source** to **GitHub Actions**. Every push to `main` then deploys.

| | Keyboard / mouse | Gamepad | Touch |
|---|---|---|---|
| Move | WASD / arrows | Left stick | Left side of screen |
| Camera | Drag, wheel to zoom | Right stick | Drag right side |
| Jump (double jump) | Space | A | ⤴ |
| Attack / Heavy | J / K or left / right click | X / Y | 👊 / 💥 |
| Talk, use, grab, ride | E | B | ★ |
| Dash | Shift | RB | » |
| Spirit Drive (3 gems) | L or Q | LB | ✦ |

## How it works

- **12 days, 12 errands**: runaway presents, missing melodies, night lights, guarding a nap, cocoa deliveries, reindeer races, ice fishing, a copy-me dance-off and rooftop bells. Finishing an elf's story earns a gift that helps in fights.
- **Build**: the same buildings go up in the same place every evening, 31 in all. The border, forest and grand tree grow with the village. Spirit makes Becky's guardian form tougher.
- **Kaiju nights** (days 2, 4, 6, 8, 10, 12): combos, throwable scenery, gems and a super beam. Each kaiju is after one or two particular buildings and nothing else can be destroyed. Hit it to distract it.
- **Morning repairs**: anything flattened overnight is mended with a short, untimed chore, so nothing is lost for good.
- The final rank counts missions cleared, kaiju nights won and buildings kept safe.

## Code map

| File | Purpose |
|---|---|
| `src/gfx.js` | Cel shading, ink outlines, texture array, geometry builder |
| `src/characters.js` | GLB loading, clip aliases, animation sharing between rigs |
| `src/props.js` | Kenney kit baking and modular building recipes |
| `src/world.js` | Terrain, sky, lighting moods, plots, colliders, railway |
| `src/player.js` | Becky, Rudy, the elves and the camera |
| `src/story.js` | The whole twelve-day plan: dialogue, missions, build order, kaiju targets |
| `src/missions.js` | Every mission type and the repair chore |
| `src/battle.js` | Kaiju fighting and enemy behaviour |
| `src/audio.js` | Synthesised music and sound effects |
| `src/ui.js`, `style.css` | HUD, dialogue and menus |

Developer URLs (add to `kaiju/`): `?day=7` starts on a given day, `?day=9&ruins=7,28` starts with repairs to do, `?battle=dragon` or `?battle=xeno&level=4` starts in a fight, and `tools/inspect.html?m=becky` shows every animation clip.

## Bonus: Silent Bite (proof of concept)

[`station/`](station/) is a second game built from the same cast and engine: a comedy survival-horror whodunnit. The Queen has invited everyone to her space station for Christmas dinner, the lights go out, and somebody takes the pudding. Search seven rooms for clues, work out which of the five elves did it, and ring the dinner gong to accuse them. The Queen is stalking the corridors, but only because you have not finished your sprouts. The thief and the clue locations change every time.

- **Easy case:** three clues, which together always name one elf.
- **Hard case:** one clue is ruined, so question the four robot guests as well. One of them politely ate a sprout, keeps hiccuping, and gets its testimony backwards.
- In both, run to a robot when the Queen is chasing you and it will stall her with small talk, once each.

Play it at `station/` on the same site. Move with WASD, sprint with Shift, search/talk/hide with E, pull a cracker with J, open the case file with Q. Gamepad and touch use the same scheme as the main game.

## Jingle Express

[`express/`](express/) is a colour-matching puzzle for touch screens. Humbugs have eaten the cheer out of the presents, so Becky rides the Christmas train from stop to stop and fills them up again. Drop two-coloured crackers, line up matching colours to pop the humbugs, and whoever gets the present climbs aboard.

- **Slide** to move, **tap** to turn, **flick down** to drop. Buttons, arrow keys and space work too.
- Every stop adds a colour (each has its own symbol as well) and a passenger with a helping power: Ember toasts the bottom rows, Starry pops humbugs, Boogie clears a colour, the mechs plough the tallest columns and the Queen tidies up everything loose.
- Chains, back-to-back pops and golden bells multiply the score. Tap flying presents between stops for extra points.
- **Cosy** and **Jolly** match three. **Blizzard** matches four, much faster, and rotates the colours. A full box gets shaken down, or swapped for a fresh one with some extra help.
- The rules live in `express/board.js` with no graphics attached, so difficulty can be tuned by simulation.

## Credits

- **Character models** (`Models/`): made by the repository owner with [Meshy](https://www.meshy.ai/), licensed CC BY 4.0. These are the exception to the repository's CC0 licence.
- **[Holiday Kit](https://kenney.nl/assets/holiday-kit)** by [Kenney](https://kenney.nl): CC0.
- **[Space Kit](https://kenney.nl/assets/space-kit)** by [Kenney](https://kenney.nl): CC0 (used by `station/`).
- **[three.js](https://threejs.org)**: MIT (`vendor/three/LICENSE`).
- **Fonts**: Luckiest Guy (Apache 2.0) and Fredoka (SIL OFL 1.1), licences in `vendor/fonts/`.
- **Music**: original synth arrangements of public-domain carols, generated in code.
- Everything else: CC0.

## Jingle Quest

A third, gentler game in [`quest/`](quest/), made for tablets: a one-finger point-and-click adventure for kids and grown-ups. Becky finds Rudy in the woods, follows him to the Elf Village and brings Christmas cheer to the kaiju and the robots so the sleepy elves can wake up and save Christmas.

- **Tap the ground** to walk, **tap anything interesting** for a wheel of things to do (look, talk, pick up, use, play).
- **Tap something in your bag**, then tap what to use it on.
- **Hint** asks Rudy what to do next, **Show** labels everything you can tap, **Read** reads the talking aloud.
- Three small puzzles (push the presents, match the pairs, tilt the ice maze). Nothing can go wrong for good, and Rudy offers to help if one takes a while.
- Progress is saved in the browser. Mouse works too.
