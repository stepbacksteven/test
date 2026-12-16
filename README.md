# Minellion-style Minecraft Trivia Dig

A static browser game built with HTML, CSS, JavaScript, and a procedural Canvas world.

## Run it
Open `index.html` in a modern browser, or serve the repository root with a local static web server.

GitHub Pages: https://stepbacksteven.github.io/test/

## Gameplay and answer catalog
- The game now contains 100 unique question prompts. Each daily or unlimited run selects seven in shuffled order.
- Every question is linked to a curated pool of at least 113 distinct answer names. The largest pool contains 1,471 answers. The game loads the full pool for each selected prompt, not a 100-answer sample.
- The 10 broad answer families are solid building blocks, natural-generation blocks, manufactured blocks, wood-family blocks, stone and earth blocks, colour-variant blocks, functional blocks, redstone components, Java inventory items, and materials/resources.
- Narrow categories such as mobs, biomes, enchantments, status effects, and structures were not used as standalone questions because the verified vanilla lists do not reach 100 distinct answers.
- Each question contains Uncommon, Rare, Legendary, and Mythic answers. The final specialised answer is selected individually for the One in a Minellion tier. Rarity is estimated from answer specificity and familiarity, not live player submissions or official Minecraft drop rates.
- A three-second countdown and 20-second answer timer run from `performance.now()` in the animation frame loop.
- Accepted answers trigger a paced camera descent. The rarity reveal appears after the camera reaches the new depth. Timeouts reveal immediately with zero blocks.
- The hotbar starts with nine empty slots. It records the actual terrain materials mined during that run, including ore types.
- Browser-local streaks, best score, daily history, Knowledge Book, and imported Wiki check results.

## Research and reference sources
The reusable bank lives in `assets/question-bank.json`. It uses the bundled PrismarineJS Java registry, category-level checks against Minecraft Wiki and Minecraft Fandom, independent block-family counts from Wikily and MyGamesWiki, and official Mojang Java 26.3 and 26.4 release notes.

The upstream PrismarineJS version list currently includes Java 26.1. The bank supplements that base registry with named content confirmed in the official 26.3 and 26.4 release notes, including Poplar content, coloured Wool and Concrete stairs/slabs, Cushions, Straw Beds, Ice Crystals, Icicles, Brittle Ice, Packed Ice Bricks, Snow Bricks, Chiseled Soulshale, and the Flurry Music Disc.

The cross-wiki page counts are used as category-level cross-checks. Counts differ between sites because they use different versions, subcategory expansion, redirects, and page types. They are not combined into a single total. Candidate pools are deduplicated by normalized answer name so one typed answer cannot represent two different entries in the same question.

## Reusable Minecraft reference database
The bundled file `assets/minecraft-catalog.json` remains the offline structured reference for blocks, items, mobs, biomes, enchantments, effects, foods, wood blocks, redstone components, and ores.

- Base source: [PrismarineJS minecraft-data](https://github.com/PrismarineJS/minecraft-data), Java Edition 26.1, MIT-licensed.
- Official update cross-checks: [Java 26.3](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-3) and [Java 26.4](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4).
- Candidate answer rarity stays fixed for the same question and candidate. The rarity bands are design estimates, not observed player pick rates.

## Optional multi-source sync
Open the in-game menu and choose `Refresh / Sync from Wiki`.

- The sync checks five broad categories against the Minecraft Wiki and Minecraft Fandom: Blocks, Natural blocks, Utility blocks, Redstone components, and Items.
- It compares category page titles with the structured candidate pool before retaining a Wiki cross-check. Unmatched page titles are not automatically treated as correct answers.
- The bundled question bank remains the offline answer source when remote APIs or CORS are unavailable.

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
