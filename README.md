# Minellion-style Minecraft Trivia Dig

A browser-based Minecraft trivia digging game built with HTML, CSS, JavaScript, and a procedural Canvas world.

## Run locally
Open `index.html` in a modern browser, or serve this folder with a static web server.

## GitHub Pages
The repository is configured for a static GitHub Pages deployment at https://stepbacksteven.github.io/test/ when Pages is enabled for the main branch and root folder.

## Gameplay
- Seven prompts per run, shuffled from a pool of ten.
- Daily prompt selection is deterministic for the UTC date. Unlimited mode creates a fresh shuffled set.
- Each prompt has a curated answer list with fixed, hand-assigned rarity and points.
- Exactly one answer per prompt is manually designated as One in a Minellion, worth 30 blocks.
- Rarity tiers: Uncommon (8-11), Rare (12-15), Legendary (16-19), Mythic (20-25), and One in a Minellion (30).
- Twenty-second timer, answer reveal, animated camera descent, layer notifications, particles, and a nine-slot hotbar.
- Procedural pixel-style surface and underground layers, including stone, caves, iron, deepslate, redstone, ancient city, diamond, bedrock, and Nether strata.
- Results include a score histogram, seven mini shafts, layer table, answer explorer, stats, and sharing controls.
- Browser-local streak, best score, daily history, and Knowledge Book.
- Synthesized sound effects use the Web Audio API and require sound to be enabled.

## Accuracy and limitations
The rarity scores and pick-rate percentages are curated estimates. The histogram is simulated. They do not represent real Minellion player submissions or live multiplayer data. The answer explorer lists the curated answer pool for each prompt. The game currently accepts answers in those curated lists and does not query the Minecraft Wiki.

Potato Party, friends, sign-in, cloud sync, shared leaderboards, reminders, and past-dig archives are visual entry points only. They are not connected to an online backend. The prompt idea form currently gives local confirmation and does not transmit suggestions.

This is an independent fan-made project. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.
