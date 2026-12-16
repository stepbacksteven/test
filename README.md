# Minellion-style Minecraft Trivia Dig

A static browser game built with HTML, CSS, JavaScript, and a procedural Canvas world.

## Run it
Open `index.html` in a modern browser, or serve the repository root with a local static web server.

GitHub Pages: https://stepbacksteven.github.io/test/

## Gameplay and answer catalog
- Seventeen reusable prompt types. Each daily or unlimited run selects seven in shuffled order.
- The daily selection is deterministic for the UTC date. Unlimited creates a new shuffle.
- The curated seed catalog contains 362 answer entries with aliases and fixed block rewards. Every prompt has exactly one manually assigned `One in a Minellion` answer.
- Bundled structured data adds broad reusable candidate pools. The current local pools include about 220 candidates for natural blocks, 1,507 items, 117 redstone components, 95 wood-related blocks, 55 Overworld biomes, 50 effects, 47 foods, 45 passive mobs, and 43 hostile mobs. Narrower categories remain smaller when the game data contains fewer relevant entries. The Nether biome question has five actual biome choices.
- Rarity points are stable per imported answer and stay in fixed bands: Uncommon (8-11), Rare (12-15), Legendary (16-19), Mythic (20-25), and One in a Minellion (30). Imported candidates never receive the special tier.
- A three-second countdown and 20-second answer timer run from `performance.now()` in the animation frame loop.
- Accepted answers trigger a paced camera descent. The rarity reveal appears after the camera reaches the new depth. Timeouts reveal immediately with zero blocks.
- The hotbar starts with nine empty slots. It records the actual terrain materials mined during that run, including ore types.
- Browser-local streaks, best score, daily history, Knowledge Book, and imported answer cache.

## Reusable Minecraft reference database
The bundled file `assets/minecraft-catalog.json` provides an offline reference dataset for blocks, items, mobs, biomes, enchantments, effects, foods, wood blocks, light sources, redstone components, and ores.

- Source: [PrismarineJS minecraft-data](https://github.com/PrismarineJS/minecraft-data), Java Edition dataset version 26.1.
- The bundled dataset is stored with its source/version metadata. It is loaded locally on the first dig and merged into the per-prompt database in `localStorage`.
- New candidate rarity is calculated deterministically from the normalized answer name, then stored. The same imported name therefore retains its assigned tier and points across later digs.
- Structured data supplies category-specific candidate pools. It does not claim that every item is a valid answer to every prompt. For example, the sword-enchantment prompt uses a sword-compatible allow-list rather than every enchantment in the game.

## Optional multi-source sync
Open the in-game menu and choose `Refresh / Sync from Wiki`.

- The sync queries the Minecraft Wiki and Minecraft Fandom MediaWiki APIs for the 16 prompt categories that have useful Wiki categories.
- It compares page titles from both wikis. Wiki-only candidates are added when both sources list the same title. A single-wiki result can also be added when it matches the structured Minecraft reference list.
- It checks the matching PrismarineJS structured JSON endpoint when available. The bundled JSON remains the offline fallback when remote APIs or CORS are unavailable.
- Requests use MediaWiki's anonymous CORS parameter `origin=*`.
- Imported entries are normalized, deduplicated per prompt, assigned stable non-special rarity, and saved in `localStorage`. Existing curated prompt data and manually selected special answers are preserved.
- Wiki page titles are candidates, not proof of live player acceptance. Review the flavor note/source metadata in the local database before treating an imported title as definitive.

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
