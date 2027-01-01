# Low Block

A pixel-art football game that runs in the browser. Seven-a-side under the lights, seen from a low camera instead of from above.

![Low Block gameplay](docs/screenshot.png)

## Features

- Quick matches and a seven-round season with a league table
- A history of your finished seasons, and the option to abandon one you no longer want
- Eight invented clubs, each with its own kit, stats and crowd chant
- Squads of 22, where every player has a card, a position, a star rating and their own stats
- Create your own club: name, colours and kit, with a squad of its own
- Take your club through league seasons and earn coins for results, goals and final position
- Spend coins on training to improve each player's stats
- Pick your team on a pitch, or let the game choose the best one
- Buy players on a transfer market that changes after every round, and sell the ones you do not need
- Save codes to back up your progress or move it to another device
- Can be added to the home screen and opened like an app
- Passes, lobs, headers, slide tackles, fouls, penalties and curl after the shot
- Two cameras: behind the play or from the touchline
- Three difficulty levels
- Works on phones (touch) and on desktop (keyboard)

## Run it

No build step and no dependencies. The sounds need a local server, so opening the file directly will run the game without sound.

```bash
git clone https://github.com/samueldervishii/lowblock.git
cd lowblock
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Controls

| Action | Touch | Keyboard |
| --- | --- | --- |
| Move | Left thumb | Arrows or WASD |
| Sprint | Push the stick all the way | Shift |
| Pass (hold for a lob) | PASS | J or Z |
| Shoot (hold for power) | SHOOT | K or X |
| Switch player | SWAP | J, without the ball |
| Slide tackle | SLIDE | K, without the ball |
| Change camera | Pause menu | C |
| Pause | Pause button | P or Esc |

## Code

Plain JavaScript drawn on a canvas. The scripts load in this order:

| File | What it does |
| --- | --- |
| `js/core.js` | Helpers, pixel buffer and bitmap font |
| `js/clubs.js` | Clubs, kits, squads and player stats |
| `js/sprites.js` | Players, drawn by code at any size |
| `js/stadium.js` | Camera, pitch, stands, goals and effects |
| `js/sound.js` | Loads and mixes the audio in `sfx/` |
| `js/match.js` | Rules, physics, AI and celebrations |
| `js/season.js` | Saved settings, fixtures, table and season history |
| `js/career.js` | Your own club, its league, coins and transfers |
| `js/input.js` | Touch and keyboard |
| `js/screens.js` | Menus and the in-match display |
| `js/backup.js` | Save codes |
| `js/main.js` | Game loop |

## Credits

Music, chants and sound effects were generated with ElevenLabs.

## License

The code is under the [MIT License](LICENSE).
