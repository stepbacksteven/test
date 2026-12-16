# Minellion-style Minecraft Trivia Dig

A static browser game built with HTML, CSS, JavaScript, and a procedural Canvas world.

## Run it
Open `index.html` in a modern browser, or serve the repository root with a local static web server.

GitHub Pages: https://stepbacksteven.github.io/test/

## Gameplay and answer catalog
- Seventeen reusable prompt types. Each daily or unlimited run selects seven in shuffled order.
- The daily selection is deterministic for the UTC date. Unlimited creates a new shuffle.
- The curated seed catalog contains 362 answer entries across the 17 prompts, including aliases and fixed block rewards.
- Every prompt has exactly one manually assigned `One in a Minellion` answer. Startup validation checks this and enforces the fixed rarity bands.
- Rarity tiers: Uncommon (8-11), Rare (12-15), Legendary (16-19), Mythic (20-25), and One in a Minellion (30).
- A three-second countdown precedes every prompt. The active answer window lasts 20 seconds.
- Accepted answers trigger a paced camera descent. The rarity reveal appears after the camera reaches the new depth. Timeouts reveal immediately with zero blocks.
- Browser-local streaks, best score, daily history, Knowledge Book, and Wiki candidate cache.

## Optional Minecraft Wiki sync
Open the in-game menu and choose `Refresh / Sync from Wiki`.
- The importer queries MediaWiki category members for Blocks, Hostile mobs, Passive mobs, Biomes, Generated structures, Status effects, Items, Enchantments, Redstone components, and Ores.
- It tries the Minecraft Wiki first and uses Minecraft Fandom as a fallback if a category request fails or returns no pages. Categories are fetched in parallel, capped, and deduplicated.
- Requests use MediaWiki's anonymous CORS parameter `origin=*`.
- Imported pages are stored in localStorage and merged into future prompt draws. The original curated prompt and answer data remains unchanged.
- New candidate rarity is assigned deterministically and stored locally, so a later sync does not change the candidate's score. Imported candidates do not receive the special One in a Minellion tier. Invalid cached entries are ignored.
- Wiki categories may include pages that are not suitable answers. Imported entries are labelled as candidates in their flavor note. The curated seed list remains available if both sources are offline.

## Pixel rendering and terrain
- The world uses 48px tiles. The supplied 3x3 block sheet is stored in `assets/block-atlas.png` and sliced as nine 16x16 source textures, scaled by an integer factor of three.
- Custom 8x8 textures are generated for dark deepslate, bedrock, netherrack, nether brick, basalt, oak bark, oak planks, and leaves. Each source cell scales to 6x6 display pixels.
- Stone ores use complete mid-gray stone bases. Deepslate ores use a complete dark deepslate base with grouped mineral clusters for coal, copper, iron, gold, lapis, redstone, diamond, and emerald. Netherrack uses a full crimson/maroon base, with quartz, nether gold, and glowstone accents.
- Canvas image smoothing is disabled. Terrain, Steve's head, mob sprites, camera motion, particles, and surface scenery snap to the pixel grid.
- Steve's 8x8 head is drawn from the supplied colour grid and rendered exactly one tile wide.
- Surface pig, sheep, and cow sprites and underground zombie, skeleton, creeper, spider, and bat sprites use 8x8 colour grids.
- The cave field uses deterministic winding tunnel paths and chamber pockets, carved as pixel masks over fully rendered base tiles. It runs through stone, deepslate, and netherrack while leaving bedrock solid. Cave masks are cached by world tile.
- A central carved shaft follows the player through Stone, Cave, Iron, Deepslate, Redstone, Ancient City, Diamond, Bedrock, and Nether strata. Wall torches add warm radial lighting, and depth markers show layer and ore thresholds.
- The compact nine-slot hotbar uses square slots and previews for the current strata. Results use Steve markers and mapped item/block/mob icons.

## Item sprite source
Answer sprites load from the community-maintained Minecraft Auto-Updated Textures API. Its repository documents direct PNG paths in the form `/items/{item_name}.png`, single-item metadata endpoints, and an all-items index.
- https://project-crafting.github.io/minecraft-auto-updated-textures-api/
- https://github.com/Project-crafting/minecraft-auto-updated-textures-api
- https://www.mediawiki.org/wiki/API:Cross-site_requests

## Accuracy and limitations
Curated rarity values and pick-rate percentages are estimates. The histogram is simulated. They do not represent live Minellion player submissions. The answer explorer lists the curated answers plus locally imported Wiki candidates, not an authoritative list of every possible valid Minecraft answer.

Potato Party, friends, sign-in, cloud sync, shared leaderboards, reminders, and past-dig archives are not connected to an online backend. The prompt suggestion form currently provides local confirmation only.

This is an independent fan-made project. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.


## Latest renderer and responsiveness fixes
- Surface elevation now varies per column using deterministic stepped height data. Snow/grass caps, dirt layers, tree trunks, leaf canopies, surface animals, torches, cave mobs, depth markers, and Steve all render under the same world camera transform.
- Trees and leaf canopies are built from whole 48px tiles. No fractional tree scaling is used.
- Generic stone and cave layers no longer randomly substitute cobblestone. Stone and ore tiles retain their full atlas-backed stone texture.
- Cave carving now uses connected, seeded tile-grid worm paths and chamber pockets with stepped walls. Cave openings are intentional dark tiles with rock-edge rims, not transparent holes or background gaps.
- Deepslate and Nether ores are rendered over full 8x8 dark deepslate or crimson netherrack textures. Nether Fortress uses nether brick with basalt accents.
- Cave mobs spawn only on walkable cave cells with open neighboring cells. Their grid movement checks destination occupancy and cave collision before moving.
- Terrain, cave-edge, and ore combinations are baked to offscreen 48x48 canvases and cached. Surface heights and cave-cell tests are cached as well.
- Countdown and 20-second answer timer are driven by elapsed `performance.now()` time in the animation loop. The submit handler also checks the exact deadline, so a late click cannot beat a delayed animation frame.
- The world camera, terrain, trees, surface mobs, torches, cave mobs, depth markers, and Steve share the same translated world coordinate system. Steve follows the animated camera depth while the shaft is carved to the accepted target depth.
