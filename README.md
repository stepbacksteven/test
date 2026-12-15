# Minellion-style Minecraft Trivia

A static browser-based Minecraft trivia digging game built with HTML, CSS, and JavaScript.

## Run locally
Open `index.html` in a modern browser, or serve this folder with any static web server.

## GitHub Pages
1. Open repository Settings, then Pages.
2. Under Build and deployment, choose Deploy from a branch.
3. Select the `main` branch and `/(root)`.
4. Save. The site should publish at https://stepbacksteven.github.io/test/.

## Current functionality
- Daily deterministic seven-question challenge.
- Twenty-second answer timer.
- Seven daily category prompts covering blocks, mobs, items, biomes, and enchantments.
- Built-in Minecraft answer reference list plus live Minecraft Wiki category lookup for additional valid answers.
- Answer validation, typo tolerance, and a retryable 20-second answer window.
- Rarity tiers, one special 30-block answer per prompt, and underground progression.
- Results, answer details, and wiki source links.
- Browser-local streak, best score, and Knowledge Book.
- Unlimited and previous-day practice modes.
- Responsive desktop and mobile layout.

## Current limitations
The built-in answer list is curated. When an answer is not in that list, the game queries the Minecraft Wiki Action API and checks whether the page belongs to the requested category. This requires an internet connection and depends on the Wiki API being available. It does not import the entire wiki or guarantee that every page is categorized perfectly. Wiki-only answers receive a basic estimated score. The original game's rarity values come from shared player submissions. This local version cannot reproduce those live percentages.

Google authentication, cloud synchronization, Minecraft skin lookup, friends, shared leaderboards, weekly leagues, and real-time multiplayer are not connected in this static version. Those features need a backend and should not be represented as working until implemented.

## Sources
- [Minecraft Wiki](https://minecraft.wiki/)
- [Minecraft Java Edition version history](https://minecraft.wiki/w/Java_Edition_version_history)
- [Minecraft Bedrock Edition version history](https://minecraft.wiki/w/Bedrock_Edition_version_history)
- [Official Minecraft website](https://www.minecraft.net/)

Independent fan-made project. Not an official Minecraft product and not approved by or associated with Mojang or Microsoft.
