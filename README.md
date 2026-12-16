# Minellion-style Minecraft Trivia Dig

A static browser game built with HTML, CSS, JavaScript, and a procedural Canvas world.

## Run it
Open `index.html` in a modern browser, or serve the repository root with a local static web server.

GitHub Pages: https://stepbacksteven.github.io/test/

## Gameplay and question bank
- The new bank contains 11 distinct prompts and 1531 accepted answer candidates.
- Every prompt has 50 to 500 unique answers. The app refuses to load any pool below 50.
- The catalog validator rejects duplicate answers and question pairs with more than 40% Jaccard overlap.
- Edition tags distinguish Java Edition 26.4, Bedrock Edition 26.71, and Minecraft Education 26.34 where applicable.
- The Education chemistry prompt includes all 118 Element Constructor elements and their symbols.
- The redstone prompt includes Lectern and accepts the typo "lecturn".
- Points estimate likely player recall for the exact question, not item drops or measured pick rates.
- Daily and Unlimited share question history. Prompts do not repeat until all prompts have been used. The final round can contain fewer than seven prompts.
- History stays in this browser. Clearing site data or switching browsers/devices resets it.

## Research and version scope
Each prompt stores its reference URLs in `assets/question-bank.json`. The pools cross-check Minecraft Wiki, Minecraft Fandom, and DigMinecraft where relevant pages are available. Mojang release notes take priority for new Java 26.x content. Minecraft Education's official chemistry material supports Education-specific answers. Older wiki pages may lag current updates.

Every prompt defines a vanilla category and edition/version scope. The bank excludes mods, data packs, plugins, custom names, and arbitrary player wording. A valid vanilla answer missing from a mechanic-based pool can be added after its mechanic and edition have been verified.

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


## Current answer pool audit

redstone_circuit: 164
colour_families: 288
wood_set: 241
waterloggable_java: 157
light_source: 99
copper_oxidation_family: 120
java_overworld_biome: 57
java_mobs: 89
education_elements: 118
java_slabs: 101
java_stairs: 97

Total candidates: 1531. Minimum pool: 57. Maximum pool: 288. Maximum pairwise Jaccard overlap: 19.5%.
