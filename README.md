# Low Block

A pixel-art football game that runs in the browser. Seven-a-side under the lights, seen from a low camera instead of from above.

![Low Block gameplay](docs/screenshot.png)

## Features

**On the pitch**

- Passes, lobs, headers, slide tackles, fouls, penalties and curl after the shot
- Two cameras: behind the play or from the touchline
- Three difficulty levels
- Crowd chants, flags, flares and goal celebrations
- Touch controls on phones, keyboard on desktop

**Quick match and season**

- Eight invented clubs, each with its own kit, stats and crowd chant
- Squads of 22, where every player has a card, a position, a star rating and their own stats
- A seven-round season with a league table and training between rounds
- A history of your finished seasons, and the option to abandon one you no longer want

**Career: your own club**

- Create a club with its own name, colours, kit and squad
- Play league seasons and earn coins for results, goals and final position
- Spend coins on training to improve each player's stats
- Pick your team on a pitch, or let the game choose the best one
- Buy players on a transfer market that changes after every round, and sell the ones you do not need

## Your progress

The game has no accounts, ads or tracking. Progress is saved in your browser, on your device only, so clearing the browser's data deletes it.

To keep a backup or move to another device, open Options, then Save code. Copy the code, then load it in the same place on the other device.

On a phone you can add the game to the home screen and open it like an app. On an iPhone that app keeps its own separate save, so load your code there once.

## Run it

No build step and no dependencies. The sounds need a local server, so opening the file directly will run the game without sound.

```bash
git clone https://github.com/samueldervishii/lowblock.git
cd lowblock
python3 -m http.server 8000
```

If you have Node.js instead of Python, use `npx http-server -p 8000 -c-1` for the last line.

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
| `js/season.js` | Saving and checking saves, settings, fixtures, table and season history |
| `js/career.js` | Your own club, its league, coins and transfers |
| `js/input.js` | Touch and keyboard |
| `js/screens.js` | Menus and the in-match display |
| `js/backup.js` | Save codes |
| `js/main.js` | Game loop |

## Credits

Music, chants and sound effects were generated with ElevenLabs.

## License

The code is under the [MIT License](LICENSE).
