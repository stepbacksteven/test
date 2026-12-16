# Minellion-style Minecraft Trivia Dig

A static browser game built with HTML, CSS, JavaScript, and a procedural Canvas world.

## Run it
Open `index.html` in a modern browser, or serve the repository root with a local static web server.

GitHub Pages: https://stepbacksteven.github.io/test/

## Gameplay and question bank
- The game contains 100 unique, hand-curated Minecraft Java Edition prompts for version 26.4, bank version v6.
- The bank contains 859 curated answer candidates. Each question has its own narrow answer pool, ranging from 2 to 23 answers. Small genuine categories are not padded to 100 with unrelated items.
- Every candidate has a manually assigned score for how likely a player is to name it for that exact prompt. Scores do not use Minecraft spawn rates, loot odds, or Survival acquisition difficulty.
- Each prompt has exactly one hand-picked One in a Minellion answer. Rarity is an informed estimate, not live player response data.
- Daily and Unlimited share a saved question history. A prompt cannot appear again until the current 100-question cycle is exhausted. The final run in a cycle can contain fewer than seven prompts. After all 100 are used, a new cycle starts.
- Question history is stored in this browser. Clearing site data or switching browsers/devices resets it.
- A three-second countdown and 20-second answer timer run from performance.now() in the animation frame loop.
- Accepted answers trigger a paced camera descent. The rarity reveal appears after the camera reaches the new depth. Timeouts reveal immediately with zero blocks.
- The hotbar starts with nine empty slots. It records the actual terrain materials mined during that run, including ore types.
- Browser-local streaks, best score, daily history, Knowledge Book, and question history are saved locally.

## Research and reference sources
The reusable bank lives in `assets/question-bank.json`. Its five community reference cross-checks are Minecraft Wiki, Minecraft Fandom, DigMinecraft, Wikily, and MyGamesWiki. Official Mojang Java Edition 26.3 and 26.4 release notes, plus the 1.21.9 Copper Age notes, take priority for newer content. Some community catalogues lag behind Java 26.4, so older lists are used only for established mechanics and category cross-checks.

Java 26.3 adds Dappled Forest, Poplar trees and wood, Shelf Mushrooms, Red Shrubs, and Abandoned Camps. Java 26.4 adds Ice Caves, Frostbite, the Freezing effect, Ice Crystals, Icicles, Brittle Ice, Ice Balls, and the Flurry music disc. The bank includes these where they fit a precise prompt.

Rarity is assigned within each prompt. A block can be rare to obtain but obvious to name for a question, or easy to obtain but an obscure answer to a specific prompt. “One in a Minellion” reflects expected recall for that question, not the item's in-game drop chance. No public source provides actual Minellion answer-frequency data, so values are estimates.

## Pixel rendering and terrain
- The world uses 48px tiles with one 8x8 source grid for terrain, ore overlays, Steve, and all six mob heads. Each logical world pixel is exactly 6x6 display pixels. The old 16x16 atlas draw path is removed to prevent mixed pixel scales.
- Every terrain material uses an 8x8 texture, including snow/grass, dirt, stone, deepslate, bedrock, netherrack, nether brick, basalt, oak bark, oak planks, and leaves. The hotbar previews use 8x8 canvases too.
- Stone ores use complete mid-gray stone bases. Deepslate ores use a complete dark deepslate base with grouped mineral clusters for coal, copper, iron, gold, lapis, redstone, diamond, and emerald. Netherrack uses a full crimson/maroon base, with quartz, nether gold, and glowstone accents.
- Canvas image smoothing is disabled. Terrain, Steve's head, mob sprites, camera motion, particles, and surface scenery snap to the pixel grid.
- Steve's 8x8 head is drawn from the supplied colour grid and rendered exactly one tile wide.
- Steve and the six in-game mob heads (pig, cow, sheep, zombie, skeleton, spider) each use exact 8x8 pixel maps rendered at the same 48px tile scale. Every logical pixel is exactly TILE_SIZE / 8, with canvas smoothing disabled. No bat sprite, spawn, or movement code remains.
- Surface animals move smoothly left and right using frame delta time. They stay on their starting ground row and turn around at trees and ledges. Surface mobs render after trees.
- Zombies, skeletons, and spiders spawn only in cave air cells with a solid floor. They move smoothly left and right along that same floor row and turn around at cave walls. They do not float, climb, fall, or change depth.
- The cave field uses deterministic horizontal tile-grid tunnels and chambers. Cave interior tiles retain a darkened rock texture instead of a flat black background. Bedrock remains solid.
- Stone gradually mixes into deepslate from depths 59 through 67 using a smooth depth curve and per-tile variation. Deepslate becomes fully solid at depth 68, while the Deepslate layer marker still begins at depth 64.
- Ore generation uses lower overall rates and depth-based distributions. Coal, copper, and iron concentrate in upper/mid stone. Gold increases in lower stone/deepslate. Lapis, redstone, and diamond become more common at greater depths, while emerald remains very rare. Every ore overlay uses compact connected 2-3 pixel clusters on its complete stone/deepslate base texture.
- Terrain, cave-edge, and ore combinations are baked to offscreen 48x48 canvases and cached. Surface heights and cave-cell tests are cached as well.
- The compact nine-slot hotbar uses square slots, with item icons and counts only for blocks mined during the current dig.

## Item sprite source
Answer sprites load from the community-maintained Minecraft Auto-Updated Textures API. Its repository documents direct PNG paths in the form `/items/{item_name}.png`.
- https://project-crafting.github.io/minecraft-auto-updated-textures-api/
- https://github.com/Project-crafting/minecraft-auto-updated-textures-api

## Accuracy and limitations
Curated rarity values and pick-rate percentages are estimates. The histogram is simulated. They do not represent live Minellion player submissions. The answer explorer sorts by fixed points from highest to lowest, supports rarity filters and search, and displays square pixel-art icon frames. Search and filters cover the full saved candidate pool. To avoid creating thousands of image elements at once, it renders up to 240 matching rows at a time. It lists curated answers plus bundled/locally imported candidates, not a claim that every possible valid answer is present.

Potato Party, friends, sign-in, cloud sync, shared leaderboards, reminders, and past-dig archives are not connected to an online backend. The prompt suggestion form currently provides local confirmation only.

This is an independent fan-made project. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.
