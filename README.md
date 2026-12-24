# Затопленный лабиринт v2.0.1

Original first-person horror browser game. No external dependencies.

Open `dist/index.html` in a browser or run `python3 -m http.server 8080 --directory dist`.

Jump across concrete platforms, avoid the water, find the fuses and open the exit. The octopus is harmless to the player while on a platform or in the air; falling into water summons it. Three levels with progressively narrower platforms and a faster pursuing creature.

Desktop: WASD or arrows, mouse drag to look, Space to jump, Shift to sprint. Touch: directional buttons, swipe to look, Jump and Sprint buttons. Sound is activated on Start. Pause and mute are available. Native double-tap zoom and gesture zoom are suppressed within the game on touch devices.

Netlify: publish dist/ from main. All visual textures, monsters and sound effects are generated procedurally and are original. Run `node test.cjs` for gameplay logic checks with a mocked browser canvas.
