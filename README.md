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
- Version-scoped Minecraft prompts.
- Curated Minecraft Wiki-linked answer reference data.
- Answer validation and conservative typo tolerance.
- Local rarity estimates and underground progression.
- Results, answer details, and wiki source links.
- Browser-local streak, best score, and Knowledge Book.
- Unlimited and previous-day practice modes.
- Responsive desktop and mobile layout.

## Current limitations
The answer database is curated, not a complete live import of the Minecraft Wiki. Each accepted entry links to its wiki page, and the prompt version is checked against the entry's recorded introduction version. Rarity values are local estimates, not shared player submission statistics.

Google authentication, cloud synchronization, Minecraft skin lookup, friends, shared leaderboards, weekly leagues, and real-time multiplayer are not connected in this static version. Those features need a backend and should not be represented as working until implemented.

## Sources
- [Minecraft Wiki](https://minecraft.wiki/)
- [Minecraft Java Edition version history](https://minecraft.wiki/w/Java_Edition_version_history)
- [Minecraft Bedrock Edition version history](https://minecraft.wiki/w/Bedrock_Edition_version_history)
- [Official Minecraft website](https://www.minecraft.net/)

Independent fan-made project. Not an official Minecraft product and not approved by or associated with Mojang or Microsoft.
