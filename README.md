# Minellion-style Minecraft Trivia Dig

A static browser game built with HTML, CSS, JavaScript, and a procedural Canvas world.

## Run it
Open `index.html` in a modern browser, or serve the repository root with a local static web server.

GitHub Pages: https://stepbacksteven.github.io/test/

## Gameplay
- Ten curated prompt categories. Each run selects seven in shuffled order. The daily selection is deterministic for the UTC date, while Unlimited creates a new shuffle.
- Ten reusable prompt catalogs contain 210 curated answer entries across the ten prompts, with aliases and fixed block rewards. Some Minecraft answers legitimately appear in more than one prompt.
- Every prompt has exactly one manually assigned `One in a Minellion` answer. The catalog validates both that rule and every rarity's point range when the app starts.
- Rarity tiers are Uncommon (8-11), Rare (12-15), Legendary (16-19), Mythic (20-25), and One in a Minellion (30).
- A three-second countdown precedes every prompt. The active answer window lasts 20 seconds.
- Accepted answers trigger a paced camera descent. The rarity reveal appears after the camera reaches the new depth. Timeouts reveal immediately with zero blocks.
- Browser-local streaks, best score, daily history, and Knowledge Book.

## Rendering
- The world uses a 48px tile size. The supplied 3x3 block sheet is stored in `assets/block-atlas.png` and sliced as nine 16x16 source tiles, scaled by an integer factor of three.
- Canvas image smoothing is disabled. Camera, terrain, particles, and Steve's head snap to the 3px atlas-pixel grid.
- Steve's 8x8 head is drawn from the supplied colour grid and rendered one tile wide.
- A central carved shaft follows the camera through Stone, Cave, Iron, Deepslate, Redstone, Ancient City, Diamond, Bedrock, and Nether strata.
- The cave field uses connected winding tunnels and chamber pockets. Cave areas can contain small pixel silhouettes. Wall torches add warm radial lighting, while depth markers show notable layer and ore thresholds.
- The nine-slot hotbar uses square slots and atlas textures. Results use Steve markers and mapped item/block/mob icons.

## Item sprite source
Answer icons are loaded from the community-maintained Minecraft Auto-Updated Textures API. The API documents direct PNG paths in the form `/items/{item_name}.png` and a current item index. The game maps answer identifiers to likely vanilla item texture names and falls back to a small local symbol if an image is unavailable.
- https://project-crafting.github.io/minecraft-auto-updated-textures-api/
- https://mcasset.cloud/

## Accuracy and limits
Rarity values and pick-rate percentages are curated estimates. The histogram is simulated. They do not represent live Minellion player submissions. The answer explorer lists the answers curated for each prompt. It does not claim that each list contains every possible Minecraft answer. For instance, the Nether-biome prompt retains the five Nether biome names rather than inventing additional biomes.

Potato Party, friends, sign-in, cloud sync, shared leaderboards, reminders, and past-dig archives are not connected to an online backend. The prompt suggestion form currently provides local confirmation only.

This is an independent fan-made project. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.
