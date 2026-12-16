"use strict";
const $=s=>document.querySelector(s), DAY=86400000, STORE="minellion-refactor-v3", WIKI_STORE=STORE+"-wiki";
const layers=[
 {name:"Grass",start:0,end:5,color:"#719b50",icon:"▦"},{name:"Stone",start:6,end:22,color:"#72777b",icon:"▧"},
 {name:"Cave",start:23,end:47,color:"#3d4148",icon:"◼"},{name:"Iron",start:48,end:63,color:"#9a795f",icon:"◆"},
 {name:"Deepslate",start:64,end:93,color:"#292c33",icon:"◈"},{name:"Redstone",start:94,end:114,color:"#743e42",icon:"◆"},
 {name:"Ancient City",start:115,end:121,color:"#243b49",icon:"▣"},{name:"Diamond",start:122,end:127,color:"#398e9d",icon:"◆"},
 {name:"Bedrock",start:128,end:128,color:"#17191d",icon:"▩"},{name:"The Nether",start:129,end:155,color:"#672c26",icon:"▧"},
 {name:"Nether Fortress",start:156,end:9999,color:"#3b2427",icon:"▥"}
];
const A=(name,tier,points,aliases=[],icon="◆",note="")=>({id:name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),name,tier,points,aliases,icon,note});
const prompts=[
 {id:"light",category:"BLOCKS",wikiCategory:"Light sources",text:"Name a Minecraft block that emits light.",special:"ochre_froglight",answers:[
 A("Torch","Uncommon",9,["torch"],"♨"),A("Glowstone","Rare",13,[],"✦"),A("Sea Lantern","Legendary",18,[],"✧"),A("Shroomlight","Mythic",23,[],"✹"),A("Ochre Froglight","One in a Minellion",30,[],"✦"),A("Jack o'Lantern","Uncommon",10,["jackolantern"],"▣"),A("End Rod","Rare",14,[],"│"),A("Beacon","Legendary",19,[],"◇"),A("Crying Obsidian","Mythic",22,[],"◈"),A("Lantern","Uncommon",11,[],"♨"),A("Magma Block","Rare",12,[],"▦"),A("Froglight","Mythic",24,[],"✦")
 ]},
 {id:"dispenser",category:"REDSTONE",text:"Name something a dispenser can shoot or use.",special:"dragon_s_breath",answers:[
 A("Arrow","Uncommon",9,[],"➤"),A("Fire Charge","Rare",14,[],"✹"),A("Water Bucket","Legendary",18,[],"▤"),A("Dragon's Breath","One in a Minellion",30,["dragons breath"],"✧"),A("Splash Potion","Mythic",22,[],"⚗"),A("Firework Rocket","Rare",13,[],"↑"),A("Snowball","Uncommon",10,[],"●"),A("TNT","Legendary",19,[],"▣"),A("Bone Meal","Mythic",24,[],"✳"),A("Egg","Uncommon",8,[],"●"),A("Flint and Steel","Rare",15,[],"♨"),A("Lava Bucket","Mythic",23,[],"▤")
 ]},
 {id:"nether",category:"BIOMES",wikiCategory:"Nether biomes",text:"Name a biome found in the Nether.",special:"soul_sand_valley",answers:[
 A("Nether Wastes","Uncommon",9,[],"▦"),A("Crimson Forest","Rare",13,[],"♣"),A("Warped Forest","Legendary",18,[],"♣"),A("Soul Sand Valley","One in a Minellion",30,[],"♧"),A("Basalt Deltas","Mythic",23,[],"▧")
 ]},
 {id:"villager",category:"MOBS",wikiCategory:"Villagers",text:"Name a mob that can trade with you.",special:"wandering_trader",answers:[
 A("Villager","Uncommon",9,[],"☺"),A("Wandering Trader","One in a Minellion",30,[],"♙"),A("Piglin","Rare",13,[],"♟"),A("Armorer Villager","Legendary",18,["armorer"],"♙"),A("Librarian","Mythic",23,[],"▤"),A("Toolsmith","Rare",14,[],"⚒"),A("Weaponsmith","Legendary",19,[],"⚔"),A("Cleric","Mythic",22,[],"✚")
 ]},
 {id:"food",category:"FOOD",wikiCategory:"Food",text:"Name a food item that gives a special effect or benefit.",special:"enchanted_golden_apple",answers:[
 A("Golden Apple","Uncommon",10,[],"✦"),A("Enchanted Golden Apple","One in a Minellion",30,["notch apple","enchanted apple"],"✧"),A("Suspicious Stew","Rare",14,[],"◉"),A("Honey Bottle","Legendary",18,[],"▤"),A("Chorus Fruit","Mythic",23,[],"●"),A("Golden Carrot","Rare",13,[],"◆"),A("Pufferfish","Mythic",22,[],"♣"),A("Rabbit Stew","Uncommon",9,[],"◉")
 ]},
 {id:"wood",category:"BLOCKS",wikiCategory:"Wood",text:"Name a type of wood or stem used for building.",special:"pale_oak",answers:[
 A("Oak","Uncommon",9,[],"▦"),A("Spruce","Rare",13,[],"▦"),A("Mangrove","Legendary",18,[],"▦"),A("Pale Oak","One in a Minellion",30,[],"▦"),A("Crimson Stem","Mythic",23,[],"▦"),A("Warped Stem","Mythic",22,[],"▦"),A("Cherry","Rare",14,[],"▦"),A("Bamboo","Uncommon",10,[],"▥"),A("Dark Oak","Rare",12,[],"▦"),A("Acacia","Uncommon",8,[],"▦")
 ]},
 {id:"enchant",category:"ENCHANTMENTS",wikiCategory:"Enchantments",text:"Name an enchantment that can go on a sword.",special:"sweeping_edge",answers:[
 A("Sharpness","Uncommon",9,[],"⚔"),A("Fire Aspect","Rare",13,[],"♨"),A("Looting","Legendary",18,[],"✦"),A("Sweeping Edge","One in a Minellion",30,[],"➶"),A("Knockback","Mythic",23,[],"↗"),A("Smite","Rare",14,[],"✧"),A("Bane of Arthropods","Mythic",22,[],"✹"),A("Unbreaking","Uncommon",10,[],"◇")
 ]},
 {id:"ocean",category:"MOBS",wikiCategory:"Aquatic mobs",text:"Name a mob that lives in or around the ocean.",special:"elder_guardian",answers:[
 A("Dolphin","Uncommon",9,[],"≈"),A("Drowned","Rare",13,[],"♟"),A("Turtle","Legendary",18,[],"▣"),A("Elder Guardian","One in a Minellion",30,[],"◉"),A("Glow Squid","Mythic",23,[],"✦"),A("Pufferfish","Rare",14,[],"●"),A("Axolotl","Mythic",22,[],"◉"),A("Guardian","Uncommon",10,[],"◉")
 ]},
 {id:"redstone",category:"REDSTONE",wikiCategory:"Redstone components",text:"Name a component used in a redstone circuit.",special:"calibrated_sculk_sensor",answers:[
 A("Redstone Dust","Uncommon",9,[],"◆"),A("Repeater","Rare",13,[],"▤"),A("Comparator","Legendary",18,[],"▥"),A("Calibrated Sculk Sensor","One in a Minellion",30,[],"▧"),A("Observer","Mythic",23,[],"◉"),A("Target Block","Rare",14,[],"◎"),A("Daylight Detector","Mythic",22,[],"☼"),A("Tripwire Hook","Uncommon",10,[],"⌁")
 ]},
 {id:"cave",category:"BLOCKS",wikiCategory:"Ores",text:"Name a block or ore found underground.",special:"ancient_debris",answers:[
 A("Coal Ore","Uncommon",9,[],"●"),A("Iron Ore","Rare",13,[],"◆"),A("Lapis Lazuli Ore","Legendary",18,[],"◆"),A("Ancient Debris","One in a Minellion",30,[],"▧"),A("Deepslate Emerald Ore","Mythic",23,[],"◆"),A("Redstone Ore","Rare",14,[],"◆"),A("Amethyst Cluster","Mythic",22,[],"✦"),A("Copper Ore","Uncommon",10,[],"◆")
 ]}
];

prompts.push(
 {id:"blocks_general",category:"BLOCKS",wikiCategory:"Natural blocks",text:"Name any naturally generated Minecraft block.",special:"crying_obsidian",answers:[
  A("Dirt","Uncommon",8,[],"▦"),A("Stone","Uncommon",9,[],"▧"),A("Granite","Rare",12,[],"▧"),A("Diorite","Rare",13,[],"▧"),
  A("Andesite","Uncommon",10,[],"▧"),A("Deepslate","Rare",14,[],"▧"),A("Tuff","Uncommon",8,[],"▧"),A("Calcite","Legendary",18,[],"▧"),
  A("Bedrock","Mythic",22,[],"▣"),A("Sand","Uncommon",9,[],"▦"),A("Gravel","Uncommon",8,[],"▦"),A("Clay","Rare",13,[],"▦"),
  A("Obsidian","Legendary",19,[],"▦"),A("Cobblestone","Uncommon",10,[],"▧"),A("Coal Ore","Uncommon",9,[],"●"),A("Copper Ore","Rare",13,[],"◆"),
  A("Iron Ore","Rare",14,[],"◆"),A("Gold Ore","Legendary",18,[],"◆"),A("Redstone Ore","Rare",15,[],"◆"),A("Diamond Ore","Mythic",24,[],"◆"),
  A("Emerald Ore","Mythic",23,[],"◆"),A("Lapis Lazuli Ore","Rare",14,[],"◆"),A("Amethyst Block","Legendary",19,[],"✦"),
  A("Oak Log","Uncommon",10,[],"▦"),A("Moss Block","Rare",12,[],"▧"),A("Crying Obsidian","One in a Minellion",30,[],"◈")
 ]},
 {id:"hostile_mobs",category:"MOBS",wikiCategory:"Hostile mobs",text:"Name a hostile Minecraft mob.",special:"warden",answers:[
  A("Zombie","Uncommon",8,[],"♟"),A("Skeleton","Uncommon",9,[],"♟"),A("Creeper","Rare",13,[],"♟"),A("Spider","Uncommon",10,[],"♟"),
  A("Enderman","Legendary",18,[],"♟"),A("Witch","Mythic",22,[],"♟"),A("Slime","Rare",12,[],"◉"),A("Phantom","Rare",14,[],"♟"),
  A("Pillager","Legendary",17,[],"♟"),A("Ravager","Mythic",23,[],"♟"),A("Evoker","Mythic",24,[],"♟"),A("Wither Skeleton","Legendary",19,[],"♟"),
  A("Blaze","Rare",15,[],"♟"),A("Ghast","Mythic",21,[],"♟"),A("Drowned","Rare",13,[],"♟"),A("Hoglin","Legendary",18,[],"♟"),
  A("Magma Cube","Rare",14,[],"◉"),A("Silverfish","Uncommon",10,[],"♟"),A("Vindicator","Mythic",22,[],"♟"),A("Warden","One in a Minellion",30,[],"♟")
 ]},
 {id:"passive_mobs",category:"MOBS",wikiCategory:"Passive mobs",text:"Name a passive Minecraft mob.",special:"sniffer",answers:[
  A("Pig","Uncommon",8,[],"♟"),A("Sheep","Uncommon",9,[],"♟"),A("Cow","Uncommon",10,[],"♟"),A("Chicken","Uncommon",8,[],"♟"),
  A("Horse","Rare",13,[],"♞"),A("Cat","Rare",12,[],"♟"),A("Fox","Legendary",18,[],"♟"),A("Axolotl","Mythic",22,[],"♟"),
  A("Villager","Rare",14,[],"♙"),A("Panda","Rare",13,[],"♟"),A("Camel","Legendary",17,[],"♟"),A("Armadillo","Mythic",23,[],"♟"),
  A("Rabbit","Uncommon",10,[],"♟"),A("Mooshroom","Legendary",19,[],"♟"),A("Donkey","Rare",12,[],"♞"),A("Frog","Rare",14,[],"♟"),
  A("Turtle","Uncommon",9,[],"♟"),A("Parrot","Rare",15,[],"♟"),A("Allay","Mythic",21,[],"♟"),A("Sniffer","One in a Minellion",30,[],"♟")
 ]},
 {id:"biomes_general",category:"BIOMES",wikiCategory:"Biomes",text:"Name a biome found in the Overworld.",special:"mushroom_fields",answers:[
  A("Plains","Uncommon",8,[],"▦"),A("Forest","Uncommon",9,[],"♣"),A("Birch Forest","Rare",13,[],"♣"),A("Dark Forest","Legendary",18,[],"♣"),
  A("Taiga","Uncommon",10,[],"♣"),A("Snowy Plains","Rare",12,[],"❄"),A("Desert","Uncommon",9,[],"▦"),A("Savanna","Rare",14,[],"▦"),
  A("Jungle","Rare",15,[],"♣"),A("Bamboo Jungle","Legendary",19,[],"♣"),A("Swamp","Uncommon",10,[],"▦"),A("Mangrove Swamp","Mythic",22,[],"♣"),
  A("Cherry Grove","Mythic",23,[],"♣"),A("Badlands","Legendary",17,[],"▦"),A("Meadow","Rare",13,[],"♣"),A("Grove","Rare",12,[],"♣"),
  A("Lush Caves","Legendary",18,[],"▧"),A("Dripstone Caves","Rare",14,[],"▧"),A("Deep Dark","Mythic",24,[],"◈"),
  A("Mushroom Fields","One in a Minellion",30,[],"♣")
 ]},
 {id:"structures",category:"STRUCTURES",wikiCategory:"Generated structures",text:"Name a structure that generates in a Minecraft world.",special:"trial_chambers",answers:[
  A("Village","Uncommon",9,[],"▥"),A("Stronghold","Rare",14,[],"▥"),A("Mineshaft","Uncommon",10,[],"▥"),A("Desert Pyramid","Rare",13,[],"▥"),
  A("Jungle Temple","Legendary",18,[],"▥"),A("Witch Hut","Rare",12,[],"▥"),A("Ocean Monument","Mythic",22,[],"▥"),A("Woodland Mansion","Mythic",24,[],"▥"),
  A("Pillager Outpost","Rare",15,[],"▥"),A("Shipwreck","Uncommon",8,[],"▥"),A("Buried Treasure","Rare",14,[],"▥"),A("Ruined Portal","Legendary",17,[],"▥"),
  A("Bastion Remnant","Mythic",23,[],"▥"),A("Nether Fortress","Legendary",19,[],"▥"),A("End City","Mythic",21,[],"▥"),A("Ancient City","Legendary",18,[],"▥"),
  A("Trail Ruins","Rare",13,[],"▥"),A("Geode","Rare",12,[],"▥"),A("Trial Chambers","One in a Minellion",30,[],"▥")
 ]},
 {id:"status_effects",category:"EFFECTS",wikiCategory:"Status effects",text:"Name a status effect in Minecraft.",special:"wind_charged",answers:[
  A("Speed","Uncommon",8,[],"✦"),A("Slowness","Uncommon",9,[],"✦"),A("Haste","Rare",13,[],"✦"),A("Mining Fatigue","Rare",14,[],"✦"),
  A("Strength","Uncommon",10,[],"✦"),A("Instant Health","Rare",12,[],"✚"),A("Instant Damage","Legendary",18,[],"✚"),A("Jump Boost","Uncommon",9,[],"↑"),
  A("Regeneration","Rare",15,[],"✚"),A("Resistance","Rare",13,[],"◇"),A("Fire Resistance","Uncommon",10,[],"♨"),A("Water Breathing","Rare",14,[],"≈"),
  A("Invisibility","Legendary",19,[],"◌"),A("Night Vision","Rare",12,[],"☼"),A("Poison","Rare",13,[],"☠"),A("Wither","Mythic",22,[],"☠"),
  A("Weakness","Uncommon",8,[],"✦"),A("Absorption","Legendary",17,[],"◇"),A("Levitation","Mythic",24,[],"↑"),A("Darkness","Mythic",23,[],"◈"),
  A("Bad Omen","Rare",15,[],"☠"),A("Hero of the Village","Legendary",18,[],"♙"),A("Wind Charged","One in a Minellion",30,[],"➶")
 ]},
 {id:"items_general",category:"ITEMS",wikiCategory:"Items",text:"Name an item a player can collect in Minecraft.",special:"elytra",answers:[
  A("Diamond","Uncommon",8,[],"◆"),A("Emerald","Rare",13,[],"◆"),A("Netherite Ingot","Legendary",18,[],"◆"),A("Totem of Undying","Mythic",23,[],"✚"),
  A("Trident","Legendary",19,[],"⚒"),A("Shield","Uncommon",9,[],"▣"),A("Bow","Uncommon",10,[],"➶"),A("Crossbow","Rare",14,[],"➶"),
  A("Fishing Rod","Uncommon",8,[],"╫"),A("Clock","Rare",12,[],"◷"),A("Compass","Uncommon",10,[],"◇"),A("Spyglass","Rare",15,[],"◉"),
  A("Brush","Rare",13,[],"╫"),A("Recovery Compass","Mythic",22,[],"◇"),A("Echo Shard","Legendary",17,[],"◆"),A("Heart of the Sea","Mythic",24,[],"◉"),
  A("Nautilus Shell","Rare",14,[],"◉"),A("Goat Horn","Rare",12,[],"♫"),A("Music Disc","Legendary",18,[],"♫"),A("Name Tag","Uncommon",9,[],"▤"),
  A("Ender Pearl","Rare",14,[],"◉"),A("Eye of Ender","Mythic",21,[],"◉"),A("Shulker Shell","Legendary",19,[],"▣"),A("Elytra","One in a Minellion",30,[],"◈")
 ]}
);

const EXTRA={
 light:[
  A("Soul Torch","Uncommon",8,[],"♨"),A("Redstone Torch","Uncommon",9,[],"♨"),A("Soul Lantern","Rare",14,[],"♨"),
  A("Glow Lichen","Rare",13,[],"✦"),A("Sea Pickle","Rare",15,[],"✦"),A("Candle","Uncommon",8,[],"♨"),
  A("Campfire","Rare",14,[],"♨"),A("Soul Campfire","Legendary",19,[],"♨"),A("Respawn Anchor","Mythic",24,[],"◇"),
  A("Nether Portal","Legendary",18,[],"▥"),A("End Portal","Mythic",22,[],"▥"),A("End Gateway","Mythic",23,[],"◈"),
  A("Lava","Rare",15,[],"♨"),A("Lit Furnace","Uncommon",10,["furnace"],"▦"),A("Lit Blast Furnace","Rare",13,["blast furnace"],"▦"),
  A("Lit Smoker","Rare",12,["smoker"],"▦"),A("Powered Redstone Lamp","Uncommon",11,["redstone lamp"],"✦"),
  A("Ender Chest","Rare",14,[],"▣"),A("Sculk Catalyst","Mythic",22,[],"◈")
 ],
 dispenser:[
  A("Lingering Potion","Legendary",18,[],"⚗"),A("Armor","Uncommon",8,[],"▣"),A("Leather Helmet","Rare",12,[],"▣"),
  A("Boat","Rare",13,[],"▤"),A("Minecart","Legendary",19,[],"▤"),A("Empty Bucket","Uncommon",9,[],"▤"),
  A("Powder Snow Bucket","Mythic",22,[],"▤"),A("Cod Bucket","Mythic",24,[],"▤"),A("Salmon Bucket","Legendary",18,[],"▤"),
  A("Tropical Fish Bucket","Mythic",23,[],"▤"),A("Pufferfish Bucket","Legendary",17,[],"▤"),A("Axolotl Bucket","Mythic",21,[],"▤"),
  A("Saddle","Rare",14,[],"▣"),A("Horse Armor","Legendary",19,[],"▣"),A("Shulker Box","Mythic",24,[],"▣"),
  A("Armor Stand","Rare",13,[],"♙")
 ],
 villager:[
  A("Zombie Villager","Legendary",17,[],"♟"),A("Farmer Villager","Uncommon",8,["farmer"],"♙"),
  A("Fisherman Villager","Rare",13,["fisherman"],"♙"),A("Shepherd Villager","Rare",14,["shepherd"],"♙"),
  A("Fletcher Villager","Legendary",18,["fletcher"],"♙"),A("Librarian Villager","Rare",13,["librarian"],"♙"),
  A("Cartographer Villager","Mythic",22,["cartographer"],"♙"),A("Cleric Villager","Rare",12,["cleric"],"♙"),
  A("Armorer","Uncommon",10,[],"♙"),A("Butcher Villager","Rare",14,["butcher"],"♙"),
  A("Leatherworker Villager","Mythic",21,["leatherworker"],"♙"),A("Mason Villager","Legendary",19,["mason"],"♙"),
  A("Toolsmith Villager","Rare",15,["toolsmith"],"♙"),A("Weaponsmith Villager","Mythic",23,["weaponsmith"],"♙")
 ],
 food:[
  A("Milk Bucket","Rare",13,[],"▤"),A("Cooked Beef","Uncommon",8,["steak"],"◉"),A("Cooked Porkchop","Uncommon",9,[],"◉"),
  A("Baked Potato","Uncommon",10,[],"◉"),A("Glistering Melon Slice","Legendary",19,[],"◉"),
  A("Spider Eye","Rare",12,[],"◉"),A("Fermented Spider Eye","Mythic",22,[],"◉"),
  A("Sweet Berries","Uncommon",8,[],"◉"),A("Glow Berries","Rare",14,[],"✦"),
  A("Dried Kelp","Uncommon",9,[],"◉"),A("Enchanted Golden Apple","One in a Minellion",30,["notch apple","enchanted apple"],"✧")
 ],
 wood:[
  A("Birch","Uncommon",8,[],"▦"),A("Jungle","Rare",13,[],"▦"),A("Crimson","Legendary",18,[],"▦"),
  A("Warped","Mythic",22,[],"▦"),A("Pale Oak Log","Mythic",23,[],"▦"),A("Bamboo Planks","Rare",14,[],"▥"),
  A("Stripped Oak","Uncommon",9,[],"▦"),A("Stripped Spruce","Rare",12,[],"▦"),
  A("Stripped Birch","Legendary",17,[],"▦"),A("Stripped Mangrove","Mythic",21,[],"▦")
 ],
 enchant:[
  A("Mending","Rare",14,[],"✦"),A("Unbreaking III","Uncommon",10,["unbreaking 3"],"◇"),
  A("Curse of Vanishing","Mythic",23,[],"☠"),A("Curse of Binding","Legendary",18,[],"☠"),
  A("Sweeping Edge III","Mythic",24,["sweeping edge 3"],"➶"),
  A("Sharpness V","Legendary",19,["sharpness 5"],"⚔"),A("Looting III","Rare",15,["looting 3"],"✦"),
  A("Fire Aspect II","Mythic",22,["fire aspect 2"],"♨")
 ],
 ocean:[
  A("Squid","Uncommon",9,[],"◉"),A("Cod","Uncommon",8,[],"≈"),A("Salmon","Rare",12,[],"≈"),
  A("Tropical Fish","Rare",14,[],"≈"),A("Guardian","Legendary",18,[],"◉"),
  A("Drowned","Rare",13,[],"♟"),A("Elder Guardian","One in a Minellion",30,[],"◉"),
  A("Nautilus","Mythic",23,[],"◉"),A("Sea Turtle","Legendary",17,["turtle"],"▣")
 ],
 redstone:[
  A("Lever","Uncommon",8,[],"╫"),A("Stone Button","Uncommon",9,[],"▣"),A("Oak Pressure Plate","Uncommon",10,[],"▤"),
  A("Redstone Torch","Rare",13,[],"♨"),A("Piston","Rare",14,[],"▤"),A("Sticky Piston","Legendary",18,[],"▤"),
  A("Hopper","Rare",15,[],"▤"),A("Dropper","Uncommon",10,[],"▣"),A("Dispenser","Rare",13,[],"▣"),
  A("Redstone Lamp","Rare",14,[],"✦"),A("Sculk Sensor","Mythic",23,[],"◈"),
  A("Calibrated Sculk Sensor","One in a Minellion",30,[],"▧"),A("Note Block","Legendary",19,[],"♫"),
  A("Redstone Block","Uncommon",9,[],"◆"),A("Powered Rail","Rare",12,[],"═"),
  A("Detector Rail","Mythic",21,[],"═"),A("Activator Rail","Legendary",17,[],"═"),
  A("Trapped Chest","Mythic",22,[],"▣"),A("Target Block","Rare",15,[],"◎")
 ],
 cave:[
  A("Diamond Ore","Rare",14,[],"◆"),A("Emerald Ore","Legendary",18,[],"◆"),A("Gold Ore","Rare",13,[],"◆"),
  A("Lapis Lazuli Ore","Mythic",22,[],"◆"),A("Deepslate Coal Ore","Uncommon",9,[],"●"),
  A("Deepslate Iron Ore","Rare",14,[],"◆"),A("Deepslate Copper Ore","Uncommon",10,[],"◆"),
  A("Deepslate Gold Ore","Legendary",19,[],"◆"),A("Deepslate Diamond Ore","Mythic",24,[],"◆"),
  A("Deepslate Redstone Ore","Mythic",23,[],"◆"),A("Deepslate Lapis Ore","Legendary",18,[],"◆"),
  A("Deepslate Emerald Ore","Mythic",22,[],"◆"),A("Dripstone Block","Uncommon",8,[],"▥"),
  A("Pointed Dripstone","Rare",13,[],"♢"),A("Calcite","Rare",12,[],"▧"),
  A("Tuff","Uncommon",9,[],"▧"),A("Amethyst Block","Legendary",17,[],"✦"),
  A("Budding Amethyst","Mythic",23,[],"✦"),A("Sculk","Rare",14,[],"◈"),
  A("Sculk Shrieker","Mythic",24,[],"◈"),A("Sculk Catalyst","Legendary",19,[],"◈"),
  A("Spawner","Mythic",21,[],"▣"),A("Moss Block","Uncommon",10,[],"▧"),
  A("Moss Carpet","Uncommon",8,[],"▧"),A("Glow Lichen","Rare",13,[],"✦"),
  A("Ancient Debris","One in a Minellion",30,[],"▧")
 ]
};
for(const prompt of prompts){const more=EXTRA[prompt.id]||[];for(const entry of more){if(!prompt.answers.some(old=>old.id===entry.id))prompt.answers.push(entry)}}
const SPRITE_OVERRIDES={
 "nether_wastes":"netherrack","crimson_forest":"crimson_nylium","warped_forest":"warped_nylium",
 "soul_sand_valley":"soul_sand","basalt_deltas":"basalt","dragon_s_breath":"dragon_breath","pale_oak":"pale_oak_log","armorer_villager":"villager_spawn_egg",
 "farmer_villager":"villager_spawn_egg","fisherman_villager":"villager_spawn_egg","shepherd_villager":"villager_spawn_egg",
 "fletcher_villager":"villager_spawn_egg","librarian_villager":"villager_spawn_egg","cartographer_villager":"villager_spawn_egg",
 "cleric_villager":"villager_spawn_egg","butcher_villager":"villager_spawn_egg","leatherworker_villager":"villager_spawn_egg",
 "mason_villager":"villager_spawn_egg","toolsmith_villager":"villager_spawn_egg","weaponsmith_villager":"villager_spawn_egg",
 "villager":"villager_spawn_egg","wandering_trader":"wandering_trader_spawn_egg","piglin":"piglin_spawn_egg",
 "zombie_villager":"zombie_villager_spawn_egg","dolphin":"dolphin_spawn_egg","drowned":"drowned_spawn_egg",
 "elder_guardian":"elder_guardian_spawn_egg","glow_squid":"glow_squid_spawn_egg","pufferfish":"pufferfish",
 "axolotl":"axolotl_spawn_egg","turtle":"turtle_scute","sea_turtle":"turtle_scute","squid":"squid_spawn_egg",
 "guardian":"guardian_spawn_egg","cod":"cod","salmon":"salmon","tropical_fish":"tropical_fish",
 "armorer":"villager_spawn_egg","sharpness":"enchanted_book","fire_aspect":"enchanted_book","looting":"enchanted_book",
 "sweeping_edge":"enchanted_book","knockback":"enchanted_book","smite":"enchanted_book","bane_of_arthropods":"enchanted_book",
 "unbreaking":"enchanted_book","mending":"enchanted_book","unbreaking_iii":"enchanted_book",
 "curse_of_vanishing":"enchanted_book","curse_of_binding":"enchanted_book","sharpness_v":"enchanted_book",
 "looting_iii":"enchanted_book","fire_aspect_ii":"enchanted_book","sweeping_edge_iii":"enchanted_book",
 "lit_furnace":"furnace","lit_blast_furnace":"blast_furnace","lit_smoker":"smoker",
 "powered_redstone_lamp":"redstone_lamp","froglight":"ochre_froglight","soul_torch":"soul_torch",
 "redstone_torch":"redstone_torch","soul_lantern":"soul_lantern","jack_o_lantern":"jack_o_lantern",
 "powered_rail":"powered_rail","detector_rail":"detector_rail","activator_rail":"activator_rail",
 "empty_bucket":"bucket","armor":"leather_chestplate","horse_armor":"iron_horse_armor",
 "turtle":"turtle_spawn_egg","sea_turtle":"turtle_spawn_egg","lava":"lava_bucket",
 "nether_portal":"obsidian","end_portal":"end_portal_frame","end_gateway":"ender_eye",
 "crimson":"crimson_stem","warped":"warped_stem","birch":"birch_log","jungle":"jungle_log",
 "pale_oak_log":"pale_oak_log","glow_lichen":"glow_lichen","moss_carpet":"moss_carpet",
 "lit_furnace":"furnace","lit_blast_furnace":"blast_furnace","lit_smoker":"smoker",
 "oak_pressure_plate":"oak_pressure_plate","stone_button":"stone_button","redstone_dust":"redstone"
};
function spriteId(entry){return SPRITE_OVERRIDES[entry.id]||entry.id}
const TEXTURE_CDN="https://project-crafting.github.io/minecraft-auto-updated-textures-api/items/";
function spriteUrl(entry){return TEXTURE_CDN+encodeURIComponent(spriteId(entry))+".png"}
function spriteMarkup(entry,className=""){
 const iconClass=className? " "+className:"";
 return '<span class="mc-sprite-frame'+iconClass+'" role="img" aria-label="'+escapeAttr(entry.name)+'"><img class="mc-sprite" src="'+spriteUrl(entry)+'" alt="" loading="lazy" decoding="async" data-fallback="'+escapeAttr(entry.icon||"▧")+'"></span>';
}
function barrierMarkup(className=""){
 const iconClass=className? " "+className:"";
 return '<span class="mc-sprite-frame'+iconClass+'" role="img" aria-label="No answer"><img class="mc-sprite" src="'+TEXTURE_CDN+'barrier.png" alt="" loading="lazy" decoding="async" data-fallback="⊘"></span>';
}
document.addEventListener("error",event=>{
 const image=event.target;
 if(!image||image.tagName!=="IMG"||!image.classList.contains("mc-sprite"))return;
 const fallback=document.createElement("span");
 fallback.className="sprite-fallback "+[...image.classList].filter(x=>x!=="mc-sprite").join(" ");
 fallback.textContent=image.dataset.fallback||"▧";
 image.replaceWith(fallback);
},true);
function validatePromptCatalog(){
 const ranges={"Uncommon":[8,11],"Rare":[12,15],"Legendary":[16,19],"Mythic":[20,25],"One in a Minellion":[30,30]};
 for(const prompt of prompts){
  if(prompt.answers.length<100||prompt.answers.length>500)throw new Error("Every question must have 100-500 answers: "+prompt.id);
  const specials=prompt.answers.filter(a=>a.tier==="One in a Minellion");
  if(specials.length!==1||normalize(specials[0].name)!==normalize(prompt.special))throw new Error("Each question needs one matching special answer: "+prompt.id);
  const ids=prompt.answers.map(a=>a.id),names=prompt.answers.map(a=>normalize(a.name));
  if(new Set(ids).size!==ids.length||new Set(names).size!==names.length)throw new Error("Duplicate answer name or ID: "+prompt.id);
  for(const answer of prompt.answers){const range=ranges[answer.tier];if(!range||answer.points<range[0]||answer.points>range[1])throw new Error("Invalid rarity score for "+answer.name+" in "+prompt.id);}
 }
 for(let i=0;i<prompts.length;i++)for(let j=i+1;j<prompts.length;j++){
  const a=new Set(prompts[i].answers.map(x=>normalize(x.name))),b=new Set(prompts[j].answers.map(x=>normalize(x.name)));let shared=0;for(const x of a)if(b.has(x))shared++;
  if(shared/(a.size+b.size-shared)>0.4)throw new Error("Question pools overlap by over 40%: "+prompts[i].id+" / "+prompts[j].id);
 }
}

const tierColors={"Uncommon":"#4ade80","Rare":"#38bdf8","Legendary":"#f59e0b","Mythic":"#e879f9","One in a Minellion":"#facc15"};
let state=load(),wikiCatalog=loadWikiCatalog(),mode="daily",questions=[],answers=[],index=0,blocksDug=0,seconds=20,timer=null,startedAt=0,countdownStartedAt=0,countdownValue=3,timerStartedAt=0,lastTimerDisplay=20,cameraOffsetY=0,targetCameraOffsetY=0,currentY=64,cameraShake=0,previousAnimatedDepth=0,particles=[],audio=null,expanded=-1,filter="All",search="",minedInventory={},minedOrder=[],soundOn=state.sound!==false,dayKey="",phase="home",referenceCatalog=null,referenceCatalogPromise=null,structuredRemotePromises=new Map(),countdownTimer=null,descentTimer=null,cameraAnimation=null,pendingReveal=null,pendingAutocorrect=null,dailyButtonDate="";
const today=()=>new Date().toISOString().slice(0,10);
function load(){
 const defaults={best:0,bestStreak:0,streak:0,lastDay:"",days:0,history:{},dailyAttempts:{},questionHistory:[],knowledge:{},sound:true};
 try{return {...defaults,...JSON.parse(localStorage.getItem(STORE)||"{}")}}catch{return defaults}
}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state))}catch{}}
function hasUsedDaily(date=today()){
 const latest=load();
 return state.history?.[date]!==undefined||latest.history?.[date]!==undefined||
  !!state.dailyAttempts?.[date]||!!latest.dailyAttempts?.[date];
}
function refreshDailyButton(){
 const button=$("#start");if(!button)return;
 const date=today(),used=hasUsedDaily(date);
 const complete=state.history?.[date]!==undefined||load().history?.[date]!==undefined;
 dailyButtonDate=date;button.disabled=used;
 button.textContent=used?(complete?"TODAY'S DIG COMPLETE":"DAILY ATTEMPT USED"):"START TODAY'S DIG";
 button.title=used?"Your daily attempt has already been used. A new one is available at 00:00 UTC.":"One daily attempt per UTC date.";
}
window.addEventListener("storage",event=>{if(event.key===STORE){state=load();refreshDailyButton()}});

let questionBank=null,questionBankPromise=null;
function candidateRarityScore(candidate){
 const id=slugifyAnswer(candidate?.id||candidate?.name||"");
 const name=String(candidate?.name||"");
 let score=Math.max(0,id.split("_").length-2)*.62+id.length*.022;
 const niche=["waxed","exposed","weathered","oxidized","chiseled","cracked","infested","suspicious","budding","calibrated","reinforced","ominous","heavy","trial","ancient","sniffer","vault","resin","cinnabar","sulfur","echo","recovery","creaking","piglin","sculk","pale_moss","copper_bulb","soulshale","brittle","icicle","poplar","shelf_mushroom","red_shrub","leaf_litter"];
 for(const term of niche)if(id.includes(term))score+=["waxed","oxidized","reinforced","ominous","calibrated","budding"].includes(term)?2.8:1.5;
 if(/^(stone|dirt|grass_block|cobblestone|oak_planks|oak_log|sand|gravel|glass|crafting_table|furnace|chest|torch|white_wool|coal_ore|iron_ore|diamond_ore|oak_leaves|deepslate|granite|oak_door|oak_stairs|oak_slab|redstone|diamond|emerald|bread|apple)$/.test(id))score-=8;
 if(/^(oak|spruce|birch|jungle|acacia|dark_oak|mangrove|cherry|pale_oak|bamboo)_/.test(id))score-=.55;
 if(name.length>28)score+=.35;
 return score;
}
function buildQuestionAnswers(prompt,candidates,sourceVersion){
 const byName=new Map(),byId=new Set();
 for(const c of candidates||[]){const name=String(c?.name||"").trim(),id=String(c?.id||"").trim(),key=normalize(name);if(!id||!name||!key||byName.has(key)||byId.has(id))throw Error("Duplicate or invalid answer in "+prompt.id+": "+name);byName.set(key,c);byId.add(id);}
 const unique=[...byName.values()],specials=unique.filter(c=>Number(c.points)===30);
 if(unique.length<50||unique.length>500||specials.length!==1||normalize(specials[0].name)!==normalize(prompt.special))throw Error("Question must contain 100-500 unique answers and one matching special: "+prompt.id);
 const answers=unique.map(c=>{
  const points=Number(c.points),tier=points===30?"One in a Minellion":points>=8&&points<=11?"Uncommon":points>=12&&points<=15?"Rare":points>=16&&points<=19?"Legendary":points>=20&&points<=25?"Mythic":null;
  if(!tier)throw Error("Invalid rarity score for "+c.name+" in "+prompt.id);
  const aliases=Array.isArray(c.aliases)?c.aliases.slice(0,20).map(String):[],spaced=String(c.id).replace(/_/g," ");if(normalize(spaced)!==normalize(c.name))aliases.push(spaced);
  const ed=Array.isArray(c.editions)?c.editions:[],edNote=ed.length?"Edition: "+ed.join(", ")+".":"",verNote=c.versionNote?"Version: "+c.versionNote+".":"";
  return {id:c.id,name:c.name,tier,points,aliases:[...new Set(aliases)],icon:c.icon||"▧",note:[String(c.rarityReason||"Prompt-specific recall estimate."),edNote,verNote].filter(Boolean).join(" "),editions:ed,versionNote:String(c.versionNote||""),source:"Version-aware vanilla bank. See question-bank.json for references."};
 });
 const names=new Set(answers.map(a=>normalize(a.name))),owners=new Map();
 for(const a of answers)for(const alias of a.aliases){const key=normalize(alias);if(!key||names.has(key))continue;if(!owners.has(key))owners.set(key,new Set());owners.get(key).add(a.id);}
 for(const a of answers)a.aliases=[...new Set(a.aliases)].filter(alias=>{const key=normalize(alias),set=owners.get(key);return !!key&&!names.has(key)&&set?.size===1&&set.has(a.id);});
 return answers;
}
async function loadQuestionBank(){
 if(questionBank)return questionBank;
 if(!questionBankPromise){
  questionBankPromise=(async()=>{
   const response=await fetch("assets/question-bank.json?v=20261216-version-aware-min100-v10",{cache:"no-store"});
   if(!response.ok)throw new Error("Question bank returned HTTP "+response.status);
   const data=await response.json();
   if(data?.schemaVersion!==1||!Array.isArray(data.prompts)||data.prompts.length<7||!data.pools||data.minimumAnswersPerQuestion!==100||data.maximumAnswersPerQuestion!==500)throw new Error("Question bank incomplete or invalid answer limits.");
   const ids=new Set(),texts=new Set();
   const loaded=data.prompts.map(prompt=>{
    const id=String(prompt.id||""),qText=String(prompt.text||"").trim();
    if(!id||!qText||ids.has(id)||texts.has(normalize(qText)))throw new Error("Duplicate or invalid question: "+id);
    ids.add(id);texts.add(normalize(qText));
    const pool=data.pools[prompt.pool];
    if(!Array.isArray(pool)||pool.length<100||pool.length>500||prompt.answerCount!==pool.length)throw new Error("Question must have 100-500 answers: "+id);
    return {...prompt,answers:buildQuestionAnswers(prompt,pool,data.bankVersion)};
   });
   prompts.splice(0,prompts.length,...loaded);validatePromptCatalog();questionBank=data;return data;
  })().catch(error=>{questionBankPromise=null;throw error});
 }
 return questionBankPromise;
}
function loadWikiCatalog(){
 try{const saved=JSON.parse(localStorage.getItem(WIKI_STORE)||"null");return saved&&typeof saved==="object"&&saved.entries?saved:{syncedAt:null,entries:{}}}
 catch{return {syncedAt:null,entries:{}}}
}
function saveWikiCatalog(){
 try{localStorage.setItem(WIKI_STORE,JSON.stringify(wikiCatalog))}
 catch(error){console.warn("Wiki cache could not be saved",error)}
}
function getPlayablePrompts(){
 return prompts.map(p=>({...p,answers:p.answers.map(a=>({...a,aliases:[...a.aliases]}))}));
}
function chooseUnseenQuestions(seed){
 state=load();
 const all=getPlayablePrompts(),valid=new Set(all.map(p=>p.id));
 let seen=new Set((Array.isArray(state.questionHistory)?state.questionHistory:[]).filter(id=>valid.has(id)));
 let available=all.filter(p=>!seen.has(p.id)),didReset=false;
 if(!available.length){seen.clear();available=all;didReset=true}
 const selected=shuffle(available,rng(seed)).slice(0,Math.min(7,available.length));
 state.questionHistory=[...seen,...selected.map(p=>p.id)];save();
 return {selected,didReset,remaining:Math.max(0,all.length-state.questionHistory.length)};
}
function structuredCandidatesFor(promptId,catalog=referenceCatalog){
 const prompt=prompts.find(item=>item.id===promptId);
 if(questionBank&&prompt&&Array.isArray(questionBank.pools[prompt.pool]))return questionBank.pools[prompt.pool];
 if(!catalog)return [];
 const swordEnchantments=new Set(["sharpness","smite","bane_of_arthropods","knockback","fire_aspect","looting","sweeping_edge","unbreaking","mending","vanishing_curse"]);
 const lists={
  light:catalog.lightBlocks,
  nether:(catalog.biomes||[]).filter(x=>x.dimension==="nether"),
  food:catalog.foods,
  wood:catalog.woodBlocks,
  enchant:(catalog.enchantments||[]).filter(x=>swordEnchantments.has(x.id)),
  ocean:catalog.aquaticMobs,
  redstone:catalog.redstoneComponents,
  cave:catalog.ores,
  blocks_general:catalog.naturalBlockCandidates,
  hostile_mobs:catalog.hostileMobs,
  passive_mobs:catalog.passiveMobs,
  biomes_general:(catalog.biomes||[]).filter(x=>x.dimension==="overworld"),
  status_effects:catalog.effects,
  items_general:catalog.items
 };
 return Array.isArray(lists[promptId])?lists[promptId]:[];
}
function mergeCandidateList(promptId,candidates,sourceLabel,verifiedSources=[]){
 const prompt=prompts.find(p=>p.id===promptId);if(!prompt||!Array.isArray(candidates))return 0;
 const existing=Array.isArray(wikiCatalog.entries[promptId])?[...wikiCatalog.entries[promptId]]:[];
 const maxCandidates=1800;
 const known=prompt.answers.concat(existing);
 const seen=new Set(known.map(a=>a.id));
 const seenNames=new Set(known.map(a=>normalize(a.name)));
 const restrictedId=/(?:^|_)(?:sword|axe|bow|crossbow|trident|mace|spear|arrow|tnt|fire_charge|wind_charge|firework_rocket|projectile)(?:_|$)|firework|gunpowder|explosive/i;
 let added=0;
 for(const candidate of candidates){
  if(prompt.answers.length+existing.length>=maxCandidates)break;
  const name=String(candidate?.name||candidate?.displayName||"").trim();
  const id=slugifyAnswer(candidate?.id||name),nameKey=normalize(name);
  if(!name||!id||!nameKey||seen.has(id)||seenNames.has(nameKey)||restrictedId.test(id)||name.length>90)continue;
  const {tier,points}=classifyWikiAnswer(name);
  const aliases=Array.isArray(candidate.aliases)?candidate.aliases.slice(0,8):[];
  const spaced=id.replace(/_/g," ");
  if(normalize(spaced)!==nameKey)aliases.push(spaced);
  const candidateSources=Array.isArray(candidate.verifiedSources)&&candidate.verifiedSources.length
   ?candidate.verifiedSources:verifiedSources;
  const source=candidateSources.length
   ?sourceLabel+"; cross-checked with "+candidateSources.join(" + ")
   :sourceLabel;
  existing.push({
   id,name,tier,points,aliases:[...new Set(aliases)],
   icon:"▧",
   note:"Reference candidate from "+source+". Rarity is fixed for this answer.",
   source:sourceLabel,verifiedSources:[...candidateSources]
  });
  seen.add(id);seenNames.add(nameKey);added++;
 }
 wikiCatalog.entries[promptId]=existing;
 return added;
}
async function loadStructuredCatalog(){
 try{await loadQuestionBank()}catch(error){console.warn("The new question bank could not be loaded. Using the built-in fallback questions.",error)}
 if(referenceCatalog)return referenceCatalog;
 if(!referenceCatalogPromise){
  referenceCatalogPromise=(async()=>{
   try{
    const response=await fetch("assets/minecraft-catalog.json",{cache:"force-cache"});
    if(!response.ok)throw new Error("Bundled Minecraft reference catalog returned "+response.status);
    const data=await response.json();
    if(data?.schemaVersion!==1||!data?.naturalBlockCandidates||!data?.items)throw new Error("Invalid bundled Minecraft catalog");
    referenceCatalog=data;
    if(wikiCatalog.structuredVersion!==data.source.version){
     let count=0;
     if(!questionBank){
      for(const prompt of prompts){
       const candidates=structuredCandidatesFor(prompt.id,data);
       count+=mergeCandidateList(prompt.id,candidates,"PrismarineJS Minecraft data "+data.source.version);
      }
     }
     wikiCatalog.structuredVersion=data.source.version;
     wikiCatalog.structuredSyncedAt=new Date().toISOString();
     wikiCatalog.structuredCounts=data.counts;
     wikiCatalog.structuredAdded=count;
     saveWikiCatalog();
    }
    return referenceCatalog;
   }catch(error){
    console.warn("Bundled Minecraft reference catalog unavailable",error);
    referenceCatalog=null;referenceCatalogPromise=null;return null;
   }
  })();
 }
 return referenceCatalogPromise;
}
async function fetchStructuredRemoteFile(fileName){
 if(structuredRemotePromises.has(fileName))return structuredRemotePromises.get(fileName);
 const promise=(async()=>{
  const url="https://raw.githubusercontent.com/PrismarineJS/minecraft-data/master/data/pc/26.1/"+fileName+".json";
  try{
   const response=await fetch(url,{mode:"cors",credentials:"omit"});
   if(!response.ok)throw new Error("Structured reference returned "+response.status);
   const data=await response.json();
   return Array.isArray(data)?data:null;
  }catch(error){return null}
 })();
 structuredRemotePromises.set(fileName,promise);return promise;
}
function slugifyAnswer(value){
 return String(value||"").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");
}
function classifyWikiAnswer(title){
 const score=candidateRarityScore({id:slugifyAnswer(title),name:title});
 const tier=score<1.5?"Uncommon":score<3.5?"Rare":score<6.5?"Legendary":"Mythic";
 const ranges={"Uncommon":[8,11],"Rare":[12,15],"Legendary":[16,19],"Mythic":[20,25]};
 const [min,max]=ranges[tier],points=min+(hash(slugifyAnswer(title)+"-rarity")%(max-min+1));
 return {tier,points};
}
const WIKI_ENDPOINTS=[
 {name:"Minecraft Wiki",url:"https://minecraft.wiki/api.php"},
 {name:"Minecraft Fandom",url:"https://minecraft.fandom.com/api.php"}
];
async function fetchWikiCategory(endpoint,category){
 let continuation=null;const titles=[];let rounds=0;
 do{
  const url=new URL(endpoint.url);
  url.searchParams.set("action","query");url.searchParams.set("list","categorymembers");
  url.searchParams.set("cmtitle","Category:"+category);url.searchParams.set("cmtype","page");
  url.searchParams.set("cmlimit","500");url.searchParams.set("format","json");
  url.searchParams.set("formatversion","2");url.searchParams.set("origin","*");
  if(continuation)url.searchParams.set("cmcontinue",continuation);
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),7000);
  let response,data;
  try{
   response=await fetch(url.toString(),{method:"GET",mode:"cors",credentials:"omit",signal:controller.signal});
   if(!response.ok)throw new Error(endpoint.name+" returned HTTP "+response.status);
   data=await response.json();
  }finally{clearTimeout(timeout)}
  if(data?.error)throw new Error(data.error.info||"Wiki API returned an error");
  for(const page of data?.query?.categorymembers||[]){
   if(page.ns!==0)continue;
   const title=String(page.title||"").replace(/_/g," ").trim();
   if(!title||title.includes(":")||/^list of /i.test(title)||title.length>72)continue;
   titles.push(title);
  }
  continuation=data?.continue?.cmcontinue||null;rounds++;
 }while(continuation&&rounds<3);
 const unique=[...new Set(titles)];
 return unique.slice(0,1200);
}
const STRUCTURED_REMOTE_FILE={
 base_outer_wall:"blocks",
 natural_generation:"blocks",
 base_utility:"blocks",
 redstone_circuit:"blocks",
 item_registry:"items"
};
async function syncWikiDatabase(){
 const button=document.querySelector('[data-action="wiki-sync"]'),status=$("#wiki-status");
 if(button)button.disabled=true;
 if(status)status.textContent="LOADING BUNDLED MINECRAFT DATA...";
 let added=0,verifiedWiki=0,structuredChecks=0,success=0;
 const errors=[];
 try{
  const catalog=await loadStructuredCatalog();
  if(!catalog)throw new Error("Bundled Minecraft reference data could not be loaded.");
  const targets=prompts.filter(p=>p.wikiCategory);
  if(status)status.textContent="CHECKING "+targets.length+" CATEGORIES AGAINST TWO WIKIS AND STRUCTURED DATA...";
  const results=[];
  let cursor=0;
  const worker=async()=>{
   while(cursor<targets.length){
    const prompt=targets[cursor++];
    const fileName=STRUCTURED_REMOTE_FILE[prompt.id]||null;
    const localCandidates=structuredCandidatesFor(prompt.id,catalog);
    const [wikiOne,wikiTwo,remoteData]=await Promise.all([
     fetchWikiCategory(WIKI_ENDPOINTS[0],prompt.wikiCategory).catch(error=>{errors.push(WIKI_ENDPOINTS[0].name+" / "+prompt.id+": "+error.message);return null}),
     fetchWikiCategory(WIKI_ENDPOINTS[1],prompt.wikiCategory).catch(error=>{errors.push(WIKI_ENDPOINTS[1].name+" / "+prompt.id+": "+error.message);return null}),
     fileName?fetchStructuredRemoteFile(fileName):Promise.resolve(null)
    ]);
    const titleKey=title=>slugifyAnswer(title);
    const oneSet=new Set((wikiOne||[]).map(titleKey));
    const twoSet=new Set((wikiTwo||[]).map(titleKey));
    const localSet=new Set(localCandidates.map(x=>slugifyAnswer(x.id||x.name)));
    const remoteSet=new Set((remoteData||[]).map(x=>slugifyAnswer(x.name||x.displayName||"")));
    const overlap=[...oneSet].filter(id=>twoSet.has(id));
    const crossChecked=[...oneSet].filter(id=>twoSet.has(id)||localSet.has(id));
    const remoteMatches=localCandidates.filter(x=>remoteSet.has(slugifyAnswer(x.id||x.name))).length;
    const wikiNames=overlap.map(id=>{
     const fromOne=(wikiOne||[]).find(name=>titleKey(name)===id);
     return {id,name:fromOne||id.replace(/_/g," "),aliases:[],verifiedSources:[WIKI_ENDPOINTS[0].name,WIKI_ENDPOINTS[1].name]};
    });
    const singleWikiStructured=[...(wikiOne||[]),...(wikiTwo||[])]
     .filter(name=>localSet.has(titleKey(name)))
     .map(name=>({id:titleKey(name),name,aliases:[],verifiedSources:["PrismarineJS structured data",oneSet.has(titleKey(name))?WIKI_ENDPOINTS[0].name:WIKI_ENDPOINTS[1].name]}));
    results.push({
     prompt,localCandidates,wikiNames,singleWikiStructured,
     wikiOneCount:(wikiOne||[]).length,wikiTwoCount:(wikiTwo||[]).length,
     overlapCount:overlap.length,remoteMatches,
     sourceAvailable:!!wikiOne||!!wikiTwo||!!remoteData
    });
   }
  };
  await Promise.all(Array.from({length:Math.min(3,targets.length)},worker));
  for(const result of results){
   const prompt=result.prompt;
   if(result.sourceAvailable)success++;
   structuredChecks+=result.remoteMatches;
   verifiedWiki+=result.overlapCount;
   const prior=wikiCatalog.entries[prompt.id]||[];
   const before=prior.length;
   if(result.localCandidates.length){
    mergeCandidateList(prompt.id,result.localCandidates,"PrismarineJS Minecraft data "+catalog.source.version);
   }
   if(result.wikiNames.length){
    mergeCandidateList(prompt.id,result.wikiNames,"Minecraft Wiki and Fandom cross-check",[WIKI_ENDPOINTS[0].name,WIKI_ENDPOINTS[1].name]);
   }
   if(result.singleWikiStructured.length){
    mergeCandidateList(prompt.id,result.singleWikiStructured,"Structured dataset and Wiki cross-check",["PrismarineJS Minecraft data "+catalog.source.version]);
   }
   added+=Math.max(0,(wikiCatalog.entries[prompt.id]||[]).length-before);
  }
  wikiCatalog.syncedAt=new Date().toISOString();
  wikiCatalog.lastVerification={
   timestamp:wikiCatalog.syncedAt,
   structuredSource:"PrismarineJS/minecraft-data "+catalog.source.version,
   wikiSources:WIKI_ENDPOINTS.map(x=>x.name),
   categories:targets.length,
   categoriesResponded:success,
   crossWikiTitles:verifiedWiki,
   remoteStructuredMatches:structuredChecks
  };
  wikiCatalog.lastError=errors.slice(0,12);
  saveWikiCatalog();
  const resultText="SYNC COMPLETE. "+added+" new answer candidates saved. "+verifiedWiki+
   " titles appeared on both Wikis. "+structuredChecks+" matched the live structured dataset.";
  if(status)status.textContent=resultText;
  toast("DATABASE SYNCED: "+added+" NEW CANDIDATES");
  return {success,added,verifiedWiki,structuredChecks,errors};
 }catch(error){
  if(status)status.textContent="WIKI REFRESH FAILED. SAVED REFERENCE DATA AND CURATED ANSWERS ARE STILL AVAILABLE. "+error.message;
  toast("USING SAVED MINECRAFT DATABASE");
  return {success,added,verifiedWiki,structuredChecks,errors:[...errors,error.message]};
 }finally{
  if(button)button.disabled=false;
 }
}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let x=seed>>>0;return()=>{x+=0x6D2B79F5;let t=x;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,r){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function layerAt(depth){return layers.find(l=>depth>=l.start&&depth<=l.end)||layers[layers.length-1]}
function yAt(b){return 64-b}
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.add("hidden"));$("#"+id).classList.remove("hidden");document.body.dataset.screen=id}
async function start(which="daily"){
 if(phase!=="home"&&phase!=="results")return;
 clearPendingAutocorrect();
 if(which==="daily"){
  const requestedDay=today();state=load();
  if(hasUsedDaily(requestedDay)){
   refreshDailyButton();toast("TODAY'S DAILY ATTEMPT HAS ALREADY BEEN USED");return;
  }
  dayKey=requestedDay;state.dailyAttempts??={};
  state.dailyAttempts[dayKey]={status:"started",startedAt:new Date().toISOString()};
  save();refreshDailyButton();
 }else dayKey=today();
 mode=which;phase="loading";
 clearInterval(timer);clearInterval(countdownTimer);clearTimeout(descentTimer);
 timer=null;countdownTimer=null;descentTimer=null;cameraAnimation=null;pendingReveal=null;
 try{await loadQuestionBank()}catch(error){console.error("Question bank validation failed",error);phase="home";toast("QUESTION BANK FAILED TO LOAD. PLEASE RELOAD.");return;}
 await loadStructuredCatalog();
 const seed=which==="daily"?hash(dayKey):Math.floor(Math.random()*1e9);
 const selection=chooseUnseenQuestions(seed);questions=selection.selected;if(selection.didReset)toast("YOU HAVE PLAYED ALL QUESTIONS. A NEW QUESTION CYCLE HAS STARTED.");
 answers=[];index=0;blocksDug=0;currentY=64;
 cameraOffsetY=0;targetCameraOffsetY=0;previousAnimatedDepth=0;cameraShake=0;
 cameraAnimation=null;descentTimer=null;particles=[];minedInventory={};minedOrder=[];
 MOB_ENTITIES.length=0;MOB_SPAWNED.clear();mobMoveAccumulator=0;mobStep=0;resetSurfaceMobs();
 layerQueue.length=0;layerToastActive=false;$("#layer-toast").classList.remove("show");
 $("#descent-callout").classList.add("hidden");$("#descent-callout").classList.remove("active");
 $("#countdown-overlay").classList.add("hidden");
 phase="countdown";show("game");$("#reveal").classList.add("hidden");$("#reveal").dataset.open="0";
 $("#game-bottom").classList.remove("hidden");$("#prompt-wrap").classList.remove("hidden");
 renderHotbar();renderQuestion();startQuestionCountdown();audioUnlock();
}
function renderQuestion(){
 clearPendingAutocorrect();
 const q=questions[index];$("#prompt-count").textContent="PROMPT "+(index+1)+" OF "+questions.length;
 $("#prompt-category").textContent=q.category;$("#prompt").textContent=q.text;
 $("#answer").value="";$("#answer").disabled=true;$("#answer-form button").disabled=true;
 $("#answer-form button").textContent="MINE";$("#timer-fill").style.width="100%";$("#timer-text").textContent="20";
 $("#depth").textContent="Y: "+currentY;$("#dug").textContent=blocksDug;
 $("#countdown-label").textContent="PROMPT "+(index+1)+" OF "+questions.length;
}
function startQuestionCountdown(){
 clearInterval(countdownTimer);phase="countdown";countdownTimer=true;
 countdownStartedAt=performance.now();countdownValue=3;
 $("#countdown-label").textContent="PROMPT "+(index+1)+" OF "+questions.length;
 $("#countdown-number").textContent="3";$("#countdown-overlay").classList.remove("hidden");
 $("#answer").disabled=true;$("#answer-form button").disabled=true;
 $("#prompt-wrap").classList.add("hidden");$("#game-bottom").classList.add("hidden");
}
function startTimer(now=performance.now()){
 clearInterval(timer);phase="answering";timer=true;
 timerStartedAt=now;startedAt=now;seconds=20;lastTimerDisplay=20;
 $("#timer-fill").style.width="100%";$("#timer-text").textContent="20";
}
function updateCountdown(now){
 if(phase!=="countdown"||countdownTimer===null)return;
 const elapsed=Math.max(0,now-countdownStartedAt);
 const value=Math.max(0,3-Math.floor(elapsed/1000));
 if(value>0&&value!==countdownValue){
  countdownValue=value;$("#countdown-number").textContent=String(value);
  $("#countdown-number").classList.remove("countdown-pop");void $("#countdown-number").offsetWidth;
  $("#countdown-number").classList.add("countdown-pop");
 }
 if(elapsed>=3000){
  countdownTimer=null;$("#countdown-overlay").classList.add("hidden");
  $("#prompt-wrap").classList.remove("hidden");$("#game-bottom").classList.remove("hidden");
  $("#answer").disabled=false;$("#answer-form button").disabled=false;
  startTimer(now);$("#answer").focus();
 }
}
function updateQuestionTimer(now){
 if(phase!=="answering"||timer===null)return;
 const elapsed=Math.max(0,now-timerStartedAt);
 seconds=Math.max(0,20-elapsed/1000);
 const display=Math.ceil(seconds);
 $("#timer-fill").style.width=(seconds/20*100)+"%";
 if(display!==lastTimerDisplay){lastTimerDisplay=display;$("#timer-text").textContent=String(display)}
 if(seconds<=0){timer=null;finishAnswer(null,"",true)}
}
function normalize(s){return String(s||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g,"")}
function matchAnswer(raw,q){const n=normalize(raw);return q.answers.find(a=>[a.name,...a.aliases].some(v=>normalize(v)===n))||null}
function editDistanceWithin(a,b,limit){
 if(Math.abs(a.length-b.length)>limit)return limit+1;
 let previous=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
  const current=new Array(b.length+1);current[0]=i;let rowMinimum=current[0];
  for(let j=1;j<=b.length;j++){
   current[j]=Math.min(current[j-1]+1,previous[j]+1,previous[j-1]+(a[i-1]===b[j-1]?0:1));
   if(current[j]<rowMinimum)rowMinimum=current[j];
  }
  if(rowMinimum>limit)return limit+1;
  previous=current;
 }
 return previous[b.length];
}
function fuzzyVariantScore(query,variant){
 const target=normalize(variant);if(!target||query===target)return -1;
 if(query.length>=4&&target.startsWith(query))return .82+.16*(query.length/target.length);
 if(query.length>=5&&target.includes(query)&&target.length-query.length<=7)return .77+.11*(query.length/target.length);
 const maxEdits=query.length<=5?1:query.length<=9?2:query.length<=14?3:Math.min(4,Math.ceil(query.length*.18));
 const distance=editDistanceWithin(query,target,maxEdits);
 if(distance<=maxEdits){
  const similarity=1-distance/Math.max(query.length,target.length);
  if(similarity>=.76)return similarity;
 }
 if(query.length>=4){
  const tokens=String(variant).toLowerCase().normalize("NFKD").match(/[a-z0-9]+/g)||[];
  let tokenScore=-1;
  for(const token of tokens){
   if(Math.abs(query.length-token.length)>1)continue;
   const tokenDistance=editDistanceWithin(query,token,1);
   if(tokenDistance<=1){
    const similarity=1-tokenDistance/Math.max(query.length,token.length);
    const extraWordsLength=Math.max(0,target.length-token.length);
    tokenScore=Math.max(tokenScore,.76+.14*similarity-Math.min(.095,extraWordsLength*.015));
   }
  }
  if(tokenScore>0)return tokenScore;
 }
 return -1;
}
function findClosestAnswer(raw,q){
 const query=normalize(raw);if(query.length<4)return null;
 const ranked=[];
 for(const answer of q.answers){
  let score=-1;
  for(const variant of [answer.name,...(answer.aliases||[])])score=Math.max(score,fuzzyVariantScore(query,variant));
  if(score>=.78)ranked.push({answer,score});
 }
 ranked.sort((a,b)=>b.score-a.score||(a.answer.points||30)-(b.answer.points||30));
 const best=ranked[0],second=ranked[1];
 if(!best||second&&best.score-second.score<.018)return null;
 return best.answer;
}
function clearPendingAutocorrect(){
 pendingAutocorrect=null;const tip=$("#autocorrect-tip");if(tip)tip.hidden=true;
}
function showPendingAutocorrect(original,answer){
 pendingAutocorrect={originalInput:original,suggestedAnswer:answer.name,answerId:answer.id};
 $("#autocorrect-original").textContent='"'+original+'"';
 $("#autocorrect-suggested").textContent=answer.name;
 $("#autocorrect-tip").hidden=false;
 const input=$("#answer");input.value=answer.name;input.focus();
 input.setSelectionRange(input.value.length,input.value.length);
}
function finishAnswer(entry,raw="",timeout=false){
 if(phase!=="answering")return;
 clearPendingAutocorrect();
 clearInterval(timer);timer=null;
 const q=questions[index],record={prompt:q.text,category:q.category,entry,raw,answer:entry?entry.name:(timeout?"No answer":raw),
 score:entry?entry.points:0,tier:entry?entry.tier:"No answer",timedOut:timeout};
 answers.push(record);pendingReveal=record;
 const before=blocksDug;collectMinedBlocks(before,before+record.score);blocksDug+=record.score;targetCameraOffsetY=blocksDug*TILE_SIZE;
 if(entry){
  state.knowledge[entry.name]??={name:entry.name,tier:entry.tier};
  save();
 }
 updateHud(before);
 $("#answer").disabled=true;$("#answer-form button").disabled=true;$("#game-bottom").classList.add("hidden");$("#prompt-wrap").classList.add("hidden");
 if(record.score>0){
  phase="descent";startCameraDescent(record.score);
  $("#descent-points").textContent="+"+record.score+" BLOCKS";
  $("#descent-callout").style.animationDuration=Math.min(2.4,.65+record.score*.032)+"s";
  $("#descent-name").textContent=entry.name.toUpperCase();
  $("#descent-callout").classList.remove("hidden");$("#descent-callout").classList.add("active");
  playSound("break");spawnParticles(Math.min(60,18+Math.round(record.score*1.5)));
 }else{
  phase="reveal";showReveal(record);
 }
}
function updateHud(before){
 const reward=blocksDug-before;cameraShake=Math.min(12,3+reward*.25);
 targetCameraOffsetY=blocksDug*TILE_SIZE;$("#dug").textContent=blocksDug;renderHotbar();
}
function showReveal(r){
 phase="reveal";pendingReveal=r;
 $("#descent-callout").classList.add("hidden");$("#descent-callout").classList.remove("active");
 $("#reveal").dataset.open="1";$("#reveal").classList.remove("hidden");
 $("#game-bottom").classList.add("hidden");$("#prompt-wrap").classList.add("hidden");$("#reveal-prompt").textContent=r.prompt;
 const image=r.entry?spriteMarkup(r.entry,"reveal-sprite"):barrierMarkup("reveal-sprite");
 $("#reveal-icon").innerHTML=image;
 $("#reveal-tier").textContent=r.entry?r.tier.toUpperCase():(r.timedOut?"TIME'S UP":"NO ANSWER");
 $("#reveal-tier").style.color=r.entry?tierColors[r.entry.tier]:"#f87171";
 $("#reveal-answer").textContent=r.entry?r.entry.name:(r.timedOut?"No answer, no digging.":"No valid answer.");
 const alias=r.entry&&normalize(r.raw)!==normalize(r.entry.name);
 $("#reveal-note").textContent=r.entry?(alias?'"'+r.raw+'" counted as '+r.entry.name+'. ': "Accepted as "+r.entry.name+". ")+(r.entry.note||"Good dig."):(r.timedOut?"Time ran out. No answer, no blocks gained.":"No answer was recorded.");
 $("#reveal-reward").textContent="+"+r.score+" BLOCKS";
 $("#reveal-rate").textContent=r.entry?"Estimated pick rate: about "+pickRate(r.entry)+"%":"No pick-rate available";
 $("#next").textContent=index===questions.length-1?"SEE RESULTS":"NEXT PROMPT";
}
function pickRate(a){return Math.max(.01,Math.round((31-a.points)*10)/10)}
function next(){
 if(phase!=="reveal"||$("#reveal").dataset.open!=="1")return;
 $("#reveal").dataset.open="0";$("#reveal").classList.add("hidden");index++;
 if(index>=questions.length){finish();return}
 $("#game-bottom").classList.remove("hidden");$("#prompt-wrap").classList.remove("hidden");renderQuestion();startQuestionCountdown();
}
function drawHotbarPreview(targetCtx,base,ore=null){
 if(!targetCtx)return;
 const size=targetCtx.canvas?.width||8;
 targetCtx.imageSmoothingEnabled=false;targetCtx.clearRect(0,0,size,size);
 const source=pixelTexture(base,0);
 if(source)targetCtx.drawImage(source,0,0,8,8,0,0,size,size);
 else{targetCtx.fillStyle="#4b5158";targetCtx.fillRect(0,0,size,size)}
 if(ore)drawOreOverlayTo(targetCtx,ore,0);
}
function collectMinedBlocks(startDepth,endDepth){
 for(let depth=startDepth;depth<endDepth;depth++){
  const worldRow=terrainHeight(0)+depth;
  if(isCaveTile(0,worldRow))continue;
  const tile=textureForDepth(depth,0);
  if(!tile||tile.base==="bedrock")continue;
  const id=tile.ore||tile.base;
  if(!minedInventory[id]){
   minedInventory[id]={base:tile.base,ore:tile.ore||null,count:0};
   minedOrder.push(id);
  }
  minedInventory[id].count++;
 }
}
function renderHotbar(){
 const visible=minedOrder.filter(id=>minedInventory[id]?.count>0).slice(0,9);
 const slots=Array.from({length:9},(_,index)=>{
  const id=visible[index],item=id?minedInventory[id]:null;
  return '<div class="slot '+(index===0?"selected":"")+'">'+
   (item?'<canvas class="hotbar-sprite" width="8" height="8" data-base="'+escapeAttr(item.base)+'" data-ore="'+escapeAttr(item.ore||"")+'"></canvas><small>'+item.count+'</small>':"")+
   '</div>';
 });
 $("#hotbar").innerHTML=slots.join("");
 document.querySelectorAll(".hotbar-sprite").forEach(sprite=>drawHotbarPreview(sprite.getContext("2d"),sprite.dataset.base,sprite.dataset.ore||null));
}
function spawnParticles(n){const base=Math.floor(ch*.62/TILE_SIZE)*TILE_SIZE;const lag=Math.min(TILE_SIZE*3,Math.max(0,targetCameraOffsetY-cameraOffsetY)*.12);const cx=Math.floor(cw/(2*TILE_SIZE))*TILE_SIZE+TILE_SIZE/2;const cy=base-TILE_SIZE+lag+TILE_SIZE/2;for(let i=0;i<n;i++)particles.push({x:cx+(Math.random()-.5)*TILE_SIZE,y:cy+(Math.random()-.5)*TILE_SIZE,vx:(Math.random()-.5)*5,vy:-Math.random()*4-1,life:30+Math.random()*25,color:["#a3a3a3","#facc15","#38bdf8","#f8fafc"][i%4]})}
function finish(){
 clearInterval(timer);clearInterval(countdownTimer);timer=null;countdownTimer=null;phase="results";
 clearPendingAutocorrect();
 $("#countdown-overlay").classList.add("hidden");$("#descent-callout").classList.add("hidden");
 targetCameraOffsetY=blocksDug*TILE_SIZE;
 const total=blocksDug,depth=yAt(total),layer=layerAt(total);
 const date=mode==="daily"?(dayKey||today()):today();
 const dayNumber=Math.max(1,Math.floor((Date.parse(date+"T00:00:00Z")-Date.UTC(2026,10,7))/DAY)+1);
 $("#day-label").textContent=mode==="daily"?"DAY "+dayNumber+" COMPLETE":"UNLIMITED DIG COMPLETE";
 $("#total").textContent=total;$("#final-depth").textContent="Y "+depth+" · "+layer.name.toUpperCase();
 if(mode==="daily"){
  state.history??={};state.dailyAttempts??={};
  if(state.history[date]===undefined){
   const yesterday=new Date(Date.parse(date+"T00:00:00Z")-DAY).toISOString().slice(0,10);
   state.streak=state.lastDay===yesterday?state.streak+1:1;
   state.lastDay=date;state.days++;
   state.bestStreak=Math.max(state.bestStreak,state.streak);
   state.history[date]={total,answers:answers.map(a=>({answer:a.answer,score:a.score,tier:a.tier}))};
  }
  state.dailyAttempts[date]={...(state.dailyAttempts[date]||{}),status:"complete",completedAt:new Date().toISOString()};
 }
 state.best=Math.max(state.best,total);save();refreshDailyButton();
 $("#streak").textContent=state.streak;$("#book-count").textContent=Object.keys(state.knowledge).length;
 renderHistogram(total);renderShafts();renderLayers(total);renderBreakdown();renderStats(total,depth);show("results");
}
function renderHistogram(total){
 const heights=[10,18,32,48,72,88,68,42,24,13],active=Math.min(9,Math.floor(total/30));
 $("#histogram").innerHTML=heights.map((h,i)=>'<div class="bar '+(i===active?"player":"")+'" style="height:'+h+'%">'+(i===active?'<canvas class="histogram-steve" width="8" height="8"></canvas>':"")+'<span>'+["0","15","30","45","60","75","90","110","130","150+"][i]+'</span></div>').join("");
 const marker=$("#histogram .histogram-steve");if(marker)drawSteveHead(marker.getContext("2d"),0,0,8);
 $("#percentile").textContent="Estimated deeper than "+Math.min(94,Math.max(8,Math.round(active*8+12)))+"% of players. Simulated distribution, not live data.";
}
function renderShafts(){
 $("#dig-shafts").innerHTML=answers.map((a,i)=>{
  const icon=a.entry?spriteMarkup(a.entry,"mini-answer-sprite"):barrierMarkup("mini-answer-sprite");
  return '<div class="dig-column">'+(i+1)+'<div class="mini-shaft" style="height:'+(48+Math.max(0,a.score)*2)+'px">'+icon+'<canvas class="mini-steve" width="8" height="8"></canvas></div><b style="color:'+(a.entry?tierColors[a.tier]:"#f87171")+'">'+a.score+'</b></div>';
 }).join("");
 document.querySelectorAll(".mini-steve").forEach(c=>drawSteveHead(c.getContext("2d"),0,0,8));
}
function renderLayers(depth){$("#layers-table").innerHTML=layers.map(l=>'<div class="layer-row '+(depth>=l.start&&depth<=l.end?"current":"")+'"><span class="layer-icon" style="background:'+l.color+'"></span><span>'+l.start+'-'+(l.end===9999?"+":l.end)+" "+l.name+'</span><b>'+(depth>=l.start&&depth<=l.end?"YOU":"")+'</b></div>').join("")}
function renderBreakdown(){
 $("#answer-breakdown").innerHTML=answers.map((a,i)=>{
  const icon=a.entry?spriteMarkup(a.entry,"answer-list-sprite"):barrierMarkup("answer-list-sprite");
  return '<div class="answer-row-result"><button class="answer-summary" data-expand="'+i+'">'+icon+'<span><strong>'+escapeAttr(a.prompt)+'</strong><small>'+escapeAttr(a.answer)+'</small></span><b>+'+a.score+'</b></button><div class="answer-drawer '+(expanded===i?"":"hidden")+'" id="drawer-'+i+'">'+drawerHtml(i)+'</div></div>';
 }).join("");
}
function drawerHtml(i){
 const q=questions[i],a=answers[i];
 const filters=["All","One in a Minellion","Mythic","Legendary","Rare","Uncommon"];
 const counts=Object.fromEntries(filters.map(f=>[f,f==="All"?q.answers.length:q.answers.filter(x=>x.tier===f).length]));
 const query=search.trim().toLowerCase();
 const rank={"One in a Minellion":5,"Mythic":4,"Legendary":3,"Rare":2,"Uncommon":1};
 const filtered=q.answers
  .filter(x=>(filter==="All"||x.tier===filter)&&
   ( !query || (x.name+" "+(x.aliases||[]).join(" ")).toLowerCase().includes(query)))
  .sort((left,right)=>right.points-left.points||
   (rank[right.tier]||0)-(rank[left.tier]||0)||
   left.name.localeCompare(right.name));
 const displayLimit=240;
 const visible=filtered.slice(0,displayLimit);
 const summary=a.entry?"Estimated pick rate about "+pickRate(a.entry)+"%. Actual player statistics are not connected.":"No valid answer recorded.";
 const resultNote=filtered.length>displayLimit
  ?"<p class=\"answer-count-note\">Showing the top "+displayLimit+" of "+filtered.length+" matches. Search to narrow the list.</p>"
  :"<p class=\"answer-count-note\">"+filtered.length+" matching answers, sorted from highest reward to lowest.</p>";
 return '<p>'+summary+'</p><div class="rarity-filters">'+filters.map(f=>'<button data-filter="'+f+'" class="'+(filter===f?"active":"")+'">'+f+' <small>'+counts[f]+'</small></button>').join("")+'</div><input class="answer-search" data-search="'+i+'" placeholder="Search answers and aliases..." value="'+escapeAttr(search)+'">'+resultNote+'<div class="answer-grid">'+visible.map(x=>'<div class="answer-option">'+spriteMarkup(x,"answer-grid-sprite")+'<span><b style="color:'+tierColors[x.tier]+'">'+escapeAttr(x.name)+'</b><small>'+x.tier+'</small></span><strong>+'+x.points+'</strong></div>').join("")+'</div>';
}
function renderStats(total,depth){const vals=[["STREAK",state.streak],["BEST STREAK",state.bestStreak||state.streak],["DAYS PLAYED",state.days],["AVERAGE",Object.values(state.history).length?Math.round(Object.values(state.history).reduce((s,h)=>s+h.total,0)/Object.values(state.history).length):total],["DEEPEST",depth]];$("#personal-stats").innerHTML=vals.map(v=>'<div><small>'+v[0]+'</small><b>'+v[1]+'</b></div>').join("")}
function escapeAttr(s){return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}
function toast(s){$("#toast").textContent=s;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2200)}
function modal(title,body){$("#modal-content").innerHTML="<h2>"+title+"</h2>"+body;$("#modal").classList.remove("hidden")}
function audioUnlock(){if(!soundOn)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==="suspended")audio.resume()}catch{}}
function tone(freq,dur,type="square",vol=.045,delay=0){if(!soundOn||!audio)return;const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(freq,audio.currentTime+delay);g.gain.setValueAtTime(vol,audio.currentTime+delay);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+delay+dur);o.connect(g);g.connect(audio.destination);o.start(audio.currentTime+delay);o.stop(audio.currentTime+delay+dur)}
function playSound(k){if(k==="break"){tone(115,.07,"square",.07);tone(75,.08,"triangle",.04,.04);tone(180,.05,"square",.025,.1)}else if(k==="xp"){tone(660,.12,"sine",.04);tone(880,.18,"sine",.035,.1)}else if(k==="layer"){tone(440,.16,"square",.04);tone(554,.16,"square",.04,.12);tone(659,.25,"square",.04,.24)}else if(k==="xp"){tone(660,.12,"sine",.04);tone(880,.18,"sine",.035,.1)}else tone(100,.12,"triangle",.025)}
function handleAnswerSubmission(){
 if(timer===null||phase!=="answering")return;
 if(performance.now()-timerStartedAt>=20000){timer=null;finishAnswer(null,"",true);return}
 const input=$("#answer"),raw=input.value.trim();
 if(!raw)return;
 const question=questions[index],exact=matchAnswer(raw,question);
 if(pendingAutocorrect&&normalize(raw)===normalize(pendingAutocorrect.suggestedAnswer)){
  const confirmed=exact||question.answers.find(answer=>answer.id===pendingAutocorrect.answerId);
  if(confirmed){
   clearPendingAutocorrect();clearInterval(timer);timer=null;
   finishAnswer(confirmed,confirmed.name,false);playSound("xp");return;
  }
 }
 clearPendingAutocorrect();
 if(exact){
  clearInterval(timer);timer=null;finishAnswer(exact,raw,false);playSound("xp");return;
 }
 const suggestion=findClosestAnswer(raw,question);
 if(suggestion){showPendingAutocorrect(raw,suggestion);return}
 toast("THAT ANSWER IS NOT IN THIS PROMPT'S CURATED LIST");
}
$("#start").addEventListener("click",()=>start("daily"));
$("#unlimited").addEventListener("click",()=>start("unlimited"));
$("#mode-unlimited").addEventListener("click",()=>start("unlimited"));
$("#play-again").addEventListener("click",()=>start("unlimited"));
$("#next").addEventListener("click",next);
$("#answer").addEventListener("input",()=>{if(pendingAutocorrect)clearPendingAutocorrect()});
$("#answer-form").addEventListener("submit",event=>{event.preventDefault();handleAnswerSubmission()});
$("#sound").addEventListener("click",()=>{soundOn=!soundOn;state.sound=soundOn;save();$("#sound").textContent=soundOn?"♫":"♪";audioUnlock();toast(soundOn?"SOUND ON":"SOUND OFF")});
$("#menu").addEventListener("click",()=>modal("MINELLION MENU",'<p>Seven prompts. Twenty seconds each. Every accepted answer has a fixed score.</p><button class="pixel-button" data-modal-action="how">HOW TO PLAY</button> <button class="pixel-button" data-modal-action="home">HOME</button><hr><p>Refresh the reusable answer candidate cache from Minecraft Wiki categories.</p><button class="pixel-button" data-action="wiki-sync">REFRESH / SYNC FROM WIKI</button><p id="wiki-status" class="wiki-status">'+(wikiCatalog.syncedAt?"Last sync: "+new Date(wikiCatalog.syncedAt).toLocaleString():"No wiki sync saved yet.")+'</p>'));
document.addEventListener("click",event=>{const button=event.target.closest('[data-action="wiki-sync"]');if(button)syncWikiDatabase()});
document.addEventListener("click",e=>{const m=e.target.closest("[data-modal]");if(m){const t=m.dataset.modal;const bodies={how:"<p>Answer up to seven Minecraft prompts. You have 20 seconds per prompt. Each answer has a fixed rarity and block reward. Daily prompts shuffle from the full prompt pool using the date as a seed.</p><p>Uncommon: 8-11 blocks. Rare: 12-15. Legendary: 16-19. Mythic: 20-25. One in a Minellion: 30.</p><p>Pick rates and distribution visuals are estimates, not real player statistics.</p>",modes:"<p>Daily and Unlimited draw up to seven shuffled prompts without repeating a question until all 100 have been played. Potato Party, friends, and account sync need an online backend and are not active.</p>",friends:"<p>Friends and shared scores are not connected in this local build.</p>",account:"<p>Your progress saves in this browser. Cross-device accounts are not connected.</p>"};modal(t.toUpperCase(),bodies[t]||"")}});$("#modal-close").addEventListener("click",()=>$("#modal").classList.add("hidden"));$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").classList.add("hidden")});document.addEventListener("click",e=>{if(e.target.dataset.modalAction==="home"){returnHome();$("#modal").classList.add("hidden")}if(e.target.dataset.modalAction==="how")modal("HOW TO PLAY","<p>Answer seven prompts. You have 20 seconds per prompt. Every answer has a fixed rarity.</p>")});
$("#answer-breakdown").addEventListener("click",e=>{const b=e.target.closest("[data-expand]");if(b){const i=Number(b.dataset.expand);expanded=expanded===i?-1:i;filter="All";search="";renderBreakdown();return}const f=e.target.closest("[data-filter]");if(f){filter=f.dataset.filter;renderBreakdown();return}});
$("#answer-breakdown").addEventListener("input",e=>{if(e.target.matches("[data-search]")){search=e.target.value;const i=Number(e.target.dataset.search),pos=e.target.selectionStart,drawer=$("#drawer-"+i);const y=drawer.scrollTop;drawer.innerHTML=drawerHtml(i);drawer.scrollTop=y;const input=drawer.querySelector("[data-search]");input.focus();input.setSelectionRange(pos,pos)}});
$("#copy").addEventListener("click",async()=>{const text="My Minellion dig: "+blocksDug+" blocks, Y "+yAt(blocksDug)+"\n"+answers.map((a,i)=>(i+1)+". "+a.answer+" (+"+a.score+")").join("\n");try{await navigator.clipboard.writeText(text);toast("RESULT COPIED")}catch{toast("COPY NOT AVAILABLE")}});
$("#share").addEventListener("click",async()=>{const data={title:"My Minellion dig",text:"I dug "+blocksDug+" blocks in Minellion. Can you dig deeper?",url:location.href};try{if(navigator.share)await navigator.share(data);else await navigator.clipboard.writeText(data.text+" "+data.url)}catch{}});
$("#challenge").addEventListener("click",()=>$("#share").click());$("#remind").addEventListener("click",()=>toast("DAILY RESET IS AT 00:00 UTC"));function returnHome(){
 clearInterval(timer);clearInterval(countdownTimer);clearTimeout(descentTimer);
 timer=null;countdownTimer=null;descentTimer=null;cameraAnimation=null;pendingReveal=null;phase="home";
 clearPendingAutocorrect();refreshDailyButton();
 blocksDug=0;currentY=64;cameraOffsetY=0;targetCameraOffsetY=0;previousAnimatedDepth=0;
 resetSurfaceMobs();
 layerQueue.length=0;layerToastActive=false;$("#layer-toast").classList.remove("show");
 $("#descent-callout").classList.add("hidden");$("#descent-callout").classList.remove("active");
 $("#countdown-overlay").classList.add("hidden");$("#reveal").dataset.open="0";show("home");
}
$("#return-home").addEventListener("click",returnHome);$("#idea-form").addEventListener("submit",e=>{e.preventDefault();const v=$("#idea").value.trim();if(!v)return;toast("THANKS FOR THE PROMPT IDEA");$("#idea").value=""});
$("#past").addEventListener("click",()=>toast("PAST DIG ARCHIVE IS NOT CONNECTED"));$("#party").addEventListener("click",()=>toast("MULTIPLAYER IS NOT CONNECTED"));
const canvas=$("#world"),ctx=canvas.getContext("2d",{alpha:false});
const TILE_SIZE=48,PIXEL_UNIT=TILE_SIZE/8;
const PLAYER_HEAD=[
 "HHHhhHHH",
 "HhHHHhHh",
 "HSSSSSSH",
 "SSsSSsSS",
 "WBSSSSBW",
 "SsSNNsSS",
 "sSnnnnSs",
 "snnnnnns"
];
const HEAD_COLORS={
 H:"#382414",h:"#26170c",S:"#d49a74",s:"#b57a56",
 W:"#ffffff",B:"#3b39b8",N:"#7a492b",n:"#4a2c18"
};
let cw=0,ch=0,dpr=1,lastFrame=0,snow=[];
function resize(){
 dpr=Math.max(1,Math.min(2,window.devicePixelRatio||1));
 cw=window.innerWidth;ch=window.innerHeight;
 canvas.width=Math.round(cw*dpr);canvas.height=Math.round(ch*dpr);
 canvas.style.width=cw+"px";canvas.style.height=ch+"px";
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=false;
 snow=Array.from({length:110},()=>({x:Math.random()*cw,y:Math.random()*ch,size:2,speed:.25+Math.random()*.8}));
}
window.addEventListener("resize",resize);resize();
function rand(x,y){let n=Math.sin(x*127.1+y*311.7+17.31)*43758.5453;return n-Math.floor(n)}
const PIXEL_TEX={
 deepslate:{rows:["PqPpPqPP","pPqPppPq","PPqpPqPp","qPppPqPP","PqPpPqpp","pPPqPppP","PqPpqpPP","ppPqPPqP"],colors:{P:"#2b2b30",p:"#1b1b1f",q:"#3e3e47"}},
 bedrock:{rows:["BbbBBBbB","bBBbBbBB","BBbBbbBb","bBbBBBbB","BBbBbbBB","bBBbBBbB","BbBBbBbB","BBBbbBBB"],colors:{B:"#141417",b:"#2a2a30",C:"#4a4a52"}},
 netherrack:{rows:["RHrRRrHR","rRHHRRrH","RrHrRHRr","HrRrHRrR","rHrRrHHR","RrHHRRrH","HrRrHrRr","rRrHRrHR"],colors:{R:"#692020",r:"#421212",H:"#8c2f2a"}},
 nether_brick:{rows:["BBBBBBBB","BbbBBBBB","BbbBBBBB","BBBBBBBB","BBBBbbBB","BBBBbbBB","BBBBBBBB","BBBBBBBB"],colors:{B:"#3d181c",b:"#170709"}},
 basalt:{rows:["BBbBBBbb","BBbBBBBB","bbBBBBBb","BBBBbBBB","BBBbBBBB","bBBBBbBB","BBBBBBbb","bbBBBBBB"],colors:{B:"#3b3c42",b:"#25262c"}},
 oak_log:{rows:["bBLBbBLb","bLBbbLBb","bBbBbBLb","bLBBbbBb","bBLBbLBb","bBbbbBbb","bLBLbBLb","bBbBbbBb"],colors:{B:"#7a542e",b:"#4f341a",L:"#966b3e"}},
 oak_planks:{rows:["LLLLLLLL","LLbLLLLL","LLLLLLLL","bbbbbbbb","LLLLLLLL","LLbLLLLL","LLLLLLLL","bbbbbbbb"],colors:{L:"#b89458",b:"#7d6032"}},
 leaves:{rows:["dGGGgGGd","GGGGGGGG","GgGGGGdG","GGGGGGGG","GGdGGgGG","GGGGGGGG","GgGGGGGG","dGGGGGdG"],colors:{G:"#315d43",g:"#477a50",d:"#244a38"}},
 stone:{rows:["ShSssShS","sSSShsSS","SSshSSsS","hssSSShS","SShssSsh","sSSShSSs","SSshssSS","hsSSShSS"],colors:{S:"#7a7a7a",s:"#636363",h:"#8e8e8e"}},
 dirt:{rows:["DLDKDDLD","KDDLDKDD","DDKLDLDD","LDKDDKLD","DDLDKDLD","KDDLDDKL","DLDKLDLD","KDDLDKDD"],colors:{D:"#8b5a2b",L:"#a6703c",K:"#6b421e"}},
 snow_grass:{rows:["WWWWWWWW","WIWWIWIW","DLDKKDDK","KDDLDDLD","DKLDDKLD","LDDKDDKL","DLKDDLKL","KDDLDKDD"],colors:{W:"#f7fbff",I:"#b9d9f0",D:"#8b5a2b",L:"#a6703c",K:"#6b421e"}},
 cobble:{rows:["ssSSssSS","sSSSsSSS","SSssSSss","hSSssSSh","ssSSssSS","SSssSSss","sSSSsSSS","ssSSssSS"],colors:{S:"#737373",s:"#474747",h:"#969696"}}
};
const PIXEL_TEX_CACHE=new Map();
const TERRAIN_TILE_CACHE=new Map();
const CAVE_TILE_CACHE=new Map();
const SURFACE_HEIGHT_CACHE=new Map();
const WORM_PATHS=new Map();
const MOB_ENTITIES=[];
const MOB_SPAWNED=new Set();
const SURFACE_MOBS=[];
const SURFACE_MOB_KINDS=["pig","sheep","cow"];
let mobMoveAccumulator=0,mobStep=0,surfaceMobAccumulator=0;
function resetSurfaceMobs(){
 const kinds=[...SURFACE_MOB_KINDS];
 for(let i=kinds.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[kinds[i],kinds[j]]=[kinds[j],kinds[i]];
 }
 const radius=Math.max(5,Math.ceil(cw/(2*TILE_SIZE))+1);
 const collectSpawnColumns=maxCol=>{
  const columns=[];
  for(let col=-maxCol;col<=maxCol;col++){
   if(Math.abs(col)<=2||isTreeColumn(col))continue;
   const floorRow=surfaceFloorRowAt(col);
   if(floorRow===null||!mobHasFloorAt(col,floorRow))continue;
   if(mobSolidColumnsAt(col,floorRow-1,1).length)continue;
   columns.push(col);
  }
  return columns;
 };
 let candidates=collectSpawnColumns(radius);
 if(candidates.length<SURFACE_MOB_KINDS.length)candidates=collectSpawnColumns(radius+4);
 for(let i=candidates.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];
 }
 const spawnCols=[];
 for(const minGap of [3,2,1]){
  for(const col of candidates){
   if(spawnCols.length>=SURFACE_MOB_KINDS.length)break;
   if(spawnCols.every(existing=>Math.abs(existing-col)>=minGap))spawnCols.push(col);
  }
  if(spawnCols.length>=SURFACE_MOB_KINDS.length)break;
 }
 for(const col of candidates){
  if(spawnCols.length>=SURFACE_MOB_KINDS.length)break;
  if(!spawnCols.includes(col))spawnCols.push(col);
 }
 SURFACE_MOBS.length=0;
 for(let i=0;i<SURFACE_MOB_KINDS.length;i++){
  const startCol=spawnCols[i]??(i===0?-6:i===1?6:9);
  const mob={
   kind:kinds[i],startCol,xCol:startCol,lastSafeX:startCol,
   direction:Math.random()<.5?-1:1,groundRow:terrainHeight(startCol),y:0,
   speed:.34+Math.random()*.22,step:0
  };
  snapMobToGround(mob);
  SURFACE_MOBS.push(mob);
 }
 surfaceMobAccumulator=0;
}
function isTreeColumn(col){
 const region=Math.floor(col/9),candidates=[region-1,region,region+1];
 return candidates.some(r=>{
  const treeCol=r*9+4;
  return Math.abs(col-treeCol)<=1&&rand(r,71)>.23;
 });
}
function updateSurfaceMobs(dt){
 const seconds=Math.min(100,Math.max(0,dt))/1000;
 for(const mob of SURFACE_MOBS){
  if(!snapMobToGround(mob)){
   mob.xCol=mob.lastSafeX??mob.startCol;
   snapMobToGround(mob);
   mob.direction*=-1;
   continue;
  }
  const nextX=mob.xCol+mob.direction*mob.speed*seconds;
  const nextFloorRow=surfaceFloorRowAt(nextX);
  if(nextFloorRow===null){
   mob.direction*=-1;continue;
  }
  const bodyRow=nextFloorRow-1;
  const candidateCols=mobColumnsAt(nextX);
  const hitsWall=mobSolidColumnsAt(nextX,bodyRow,1).length>0;
  const hitsTree=candidateCols.some(isTreeColumn);
  const losesFloor=!mobHasFloorAt(nextX,nextFloorRow);
  const overlapsMob=SURFACE_MOBS.some(other=>other!==mob&&
   nextX<other.xCol+1-MOB_COLLISION_EPSILON&&nextX+1>other.xCol+MOB_COLLISION_EPSILON);
  if(hitsWall||hitsTree||losesFloor||overlapsMob){
   mob.direction*=-1;continue;
  }
  mob.xCol=nextX;mob.lastSafeX=nextX;
  snapMobToGround(mob);
  mob.step+=seconds;
 }
}
function pixelTexture(key,variant=0){
 const cacheKey=key+":"+variant;
 if(PIXEL_TEX_CACHE.has(cacheKey))return PIXEL_TEX_CACHE.get(cacheKey);
 const def=PIXEL_TEX[key];if(!def)return null;
 const tile=document.createElement("canvas");tile.width=8;tile.height=8;
 const tctx=tile.getContext("2d");tctx.imageSmoothingEnabled=false;
 const rows=def.rows;
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){
  let cell=rows[y][x],color=def.colors[cell]||"#777";
  const v=rand(hash(key)+variant*29+x*13,y*17+variant);
  if(key==="deepslate"&&cell==="P"&&v>.84)color=def.colors.q;
  if(key==="deepslate"&&cell==="P"&&v<.07)color=def.colors.p;
  if(key==="netherrack"&&cell==="R"&&v>.84)color=def.colors.H;
  if(key==="netherrack"&&cell==="R"&&v<.08)color=def.colors.r;
  tctx.fillStyle=color;tctx.fillRect(x,y,1,1);
 }
 PIXEL_TEX_CACHE.set(cacheKey,tile);return tile;
}
function drawPixelTile(key,x,y,variant=0){
 const tile=pixelTexture(key,variant);
 ctx.imageSmoothingEnabled=false;
 if(tile)ctx.drawImage(tile,0,0,8,8,Math.round(x/PIXEL_UNIT)*PIXEL_UNIT,Math.round(y/PIXEL_UNIT)*PIXEL_UNIT,TILE_SIZE,TILE_SIZE);
 else{ctx.fillStyle="#444";ctx.fillRect(x,y,TILE_SIZE,TILE_SIZE)}
}
const ORE_PALETTES={
 coal:{edge:"#1c1c1e",main:"#2e2e32",light:"#41434a"},
 copper:{edge:"#8b3e2a",main:"#d46a3e",light:"#e58b5c",patina:"#489c82",shine:"#70b89e"},
 iron:{edge:"#8c644c",main:"#b88968",light:"#d9ab89"},
 gold:{edge:"#c48e12",main:"#f7cf28",light:"#fff078"},
 lapis:{edge:"#112b78",main:"#1d4fd6",light:"#3e78ff"},
 redstone:{edge:"#870b07",main:"#e01b14",light:"#ff5247"},
 diamond:{edge:"#15848c",main:"#36e6f0",light:"#99faff"},
 emerald:{edge:"#0b6627",main:"#17b848",light:"#5ef289"},
 quartz:{edge:"#816653",main:"#e0d1ba",light:"#fff0d9"},
 nether_gold:{edge:"#8c4e16",main:"#e7a82f",light:"#ffe06a"},
 glowstone:{edge:"#b86a2b",main:"#f4c15a",light:"#fff0a3"}
};
const ORE_PIXEL_CLUSTERS=[
 [
  [[1,1,"edge"],[2,1,"main"],[2,2,"light"]],
  [[5,3,"edge"],[6,3,"main"]],
  [[3,6,"main"],[4,6,"light"]]
 ],
 [
  [[4,1,"edge"],[5,1,"main"],[4,2,"light"]],
  [[1,4,"edge"],[2,4,"main"],[1,5,"light"]],
  [[6,6,"edge"],[6,7,"main"]]
 ],
 [
  [[1,2,"edge"],[1,3,"main"],[2,3,"light"]],
  [[5,2,"edge"],[6,2,"main"]],
  [[4,5,"edge"],[5,5,"main"],[5,6,"light"]]
 ]
];
function drawOreOverlayTo(targetCtx,ore,variant=0){
 const mineral=ore.startsWith("deepslate_")?ore.slice(10):ore;
 const palette=ORE_PALETTES[mineral];if(!palette)return;
 const size=targetCtx.canvas?.width||TILE_SIZE,pixelSize=size/8;
 const clusters=ORE_PIXEL_CLUSTERS[variant%ORE_PIXEL_CLUSTERS.length];
 targetCtx.imageSmoothingEnabled=false;
 for(let clusterIndex=0;clusterIndex<clusters.length;clusterIndex++){
  for(const [x,y,tone] of clusters[clusterIndex]){
   let color=palette[tone]||palette.main;
   if(mineral==="copper"&&tone==="main"&&(x+y+variant)%2===0)color=palette.patina;
   if(mineral==="copper"&&tone==="light"&&clusterIndex===1)color=palette.shine;
   targetCtx.fillStyle=color;
   targetCtx.fillRect(x*pixelSize,y*pixelSize,pixelSize,pixelSize);
  }
 }
}
function makeGrid8(rows,colors){
 if(!Array.isArray(rows)||rows.length!==8||rows.some(row=>typeof row!=="string"||row.length!==8)){
  throw new Error("Every mob head must be an exact 8x8 grid");
 }
 return {rows,colors};
}
const GRID_SPRITES={
 pig:makeGrid8([
  "PPPPPPPP","PPPPPPPP","PPPPPPPP","PPPPPPPP",
  "WEPPPPEW","PPNNNNPP","ppNnnNpp","pppppppp"
 ],{P:"#f29e9e",p:"#d67c7c",W:"#ffffff",E:"#1f1414",N:"#db8282",n:"#8c4343"}),
 cow:makeGrid8([
  "CC....CC","WCCccCCW","CCCCCCCC","CCCCCCCC",
  "WECCCCEW","cCMMMMCc","ccMMmmcc","ccMMmmcc"
 ],{C:"#4a2f1d",c:"#2e1c10",W:"#f2f2f2",E:"#141010",M:"#d9b3a9",m:"#b38d84"}),
 sheep:makeGrid8([
  "FfFFFFfF","FfFFFFfF","fTTTTTTf","tTTTTTTt",
  "tETTTTEt","ttTttTtt","ttTttTtt","ttTttTtt"
 ],{F:"#f0f0f0",f:"#cccccc",T:"#e3b596",t:"#ba8b6c",E:"#1c1818"}),
 zombie:makeGrid8([
  "ggGGGGgg","GLGggGLG","GGGGGGGG","GGGGGGGG",
  "GEEGGEEG","GGGggGGG","gGggggGg","gGggggGg"
 ],{G:"#588c3e",g:"#3b6128",L:"#72a854",E:"#181c14"}),
 skeleton:makeGrid8([
  "BBBBBBBB","BBBBBBBB","BbBBBBbB","BbBBBBbB",
  "BEEBBEEB","BBBddBBB","bbdbbdbb","bdbdbdbb"
 ],{B:"#dcdcdc",b:"#b3b3b3",d:"#8a8a8a",E:"#1c1c1c"}),
 spider:makeGrid8([
  "sSSssSSs","sSSssSSs","sSSssSSs","SsSSSSsS",
  "sRrSSrRs","ssSssSss","ssSssSss","ssSssSss"
 ],{S:"#3d2e26",s:"#241a15",R:"#e6281e",r:"#8f140e"})
};
function drawGridSprite(kind,x,y,size=TILE_SIZE){
 const def=GRID_SPRITES[kind];if(!def)return;
 const pixelSize=size/8;
 ctx.imageSmoothingEnabled=false;
 const drawX=Math.round(x/pixelSize)*pixelSize,drawY=Math.round(y/pixelSize)*pixelSize;
 for(let row=0;row<8;row++)for(let col=0;col<8;col++){
  const symbol=def.rows[row][col];
  if(symbol==="."||!def.colors[symbol])continue;
  ctx.fillStyle=def.colors[symbol];
  ctx.fillRect(drawX+col*pixelSize,drawY+row*pixelSize,pixelSize,pixelSize);
 }
}
function drawSteveHead(targetCtx,x,y,size=TILE_SIZE){
 if(!targetCtx)return;
 const pixelSize=size/8;
 const drawX=Math.round(x/pixelSize)*pixelSize,drawY=Math.round(y/pixelSize)*pixelSize;
 targetCtx.save();targetCtx.imageSmoothingEnabled=false;
 for(let row=0;row<8;row++)for(let col=0;col<8;col++){
  targetCtx.fillStyle=HEAD_COLORS[PLAYER_HEAD[row][col]];
  targetCtx.fillRect(drawX+col*pixelSize,drawY+row*pixelSize,pixelSize,pixelSize);
 }
 targetCtx.restore();
}

function terrainHeight(col){
 if(SURFACE_HEIGHT_CACHE.has(col))return SURFACE_HEIGHT_CACHE.get(col);
 const segment=Math.floor(col/3),part=((col%3)+3)%3/3;
 const coarse=n=>Math.round(Math.sin(n*.55)*1.35+Math.sin(n*.17)*2.2+(rand(n,43)-.5)*1.25);
 const offset=coarse(0);
 const value=Math.round((coarse(segment)+(coarse(segment+1)-coarse(segment))*part)-offset);
 const height=Math.max(-3,Math.min(3,value));
 SURFACE_HEIGHT_CACHE.set(col,height);
 return height;
}
function getHorizontalCaveCenter(col,band){
 const segment=Math.floor(col/4),fraction=((col%4)+4)%4/4;
 const start=(rand(segment+band*67,band+101)-.5)*2.8;
 const end=(rand(segment+1+band*67,band+101)-.5)*2.8;
 const eased=fraction*fraction*(3-2*fraction);
 return 16+band*18+Math.round((start+(end-start)*eased)*1.15);
}
function isCaveTile(col,worldRow){
 const cacheKey=col+":"+worldRow;
 if(CAVE_TILE_CACHE.has(cacheKey))return CAVE_TILE_CACHE.get(cacheKey);
 const depth=worldRow-terrainHeight(col);
 if(depth<12||layerAt(depth).name==="Bedrock"){
  CAVE_TILE_CACHE.set(cacheKey,false);return false;
 }
 const band=Math.max(0,Math.floor((depth-16)/18));
 for(let b=Math.max(0,band-1);b<=band+1;b++){
  const center=getHorizontalCaveCenter(col,b);
  const width=rand(Math.floor(col/3)+b*31,depth+17)>.86?2:1;
  if(Math.abs(depth-center)<=width){
   if(CAVE_TILE_CACHE.size>9000)CAVE_TILE_CACHE.clear();
   CAVE_TILE_CACHE.set(cacheKey,true);return true;
  }
 }
 const chamberChunk=Math.floor(col/32);
 for(let chunk=chamberChunk-1;chunk<=chamberChunk+1;chunk++){
  const centerCol=chunk*32+16;
  for(let b=Math.max(0,band-1);b<=band+1;b++){
   const centerDepth=getHorizontalCaveCenter(centerCol,b);
   const dx=Math.abs(col-centerCol),dy=Math.abs(depth-centerDepth);
   const radiusX=7+(rand(chunk,b+211)>.6?2:0);
   const radiusY=3+(rand(chunk+11,b+223)>.6?1:0);
   if(dx<=radiusX&&dy<=radiusY&&dx/radiusX+dy/radiusY<1.18){
    if(CAVE_TILE_CACHE.size>9000)CAVE_TILE_CACHE.clear();
    CAVE_TILE_CACHE.set(cacheKey,true);return true;
   }
  }
 }
 const connector=Math.floor(col/40)*40+Math.floor(rand(Math.floor(col/40),313)*40);
 if(Math.abs(col-connector)<=1&&depth>=16&&depth<150&&depth%18<4){
  if(CAVE_TILE_CACHE.size>9000)CAVE_TILE_CACHE.clear();
  CAVE_TILE_CACHE.set(cacheKey,true);return true;
 }
 if(CAVE_TILE_CACHE.size>9000)CAVE_TILE_CACHE.clear();
 CAVE_TILE_CACHE.set(cacheKey,false);return false;
}
function caveNeighbors(col,depth){
 return {
  left:isCaveTile(col-1,depth),
  right:isCaveTile(col+1,depth),
  up:isCaveTile(col,depth-1),
  down:isCaveTile(col,depth+1)
 };
}
const MOB_COLLISION_EPSILON=1e-7;
function mobColumnsAt(x){
 const first=Math.floor(x+MOB_COLLISION_EPSILON);
 const last=Math.floor(x+1-MOB_COLLISION_EPSILON);
 const columns=[];
 for(let col=first;col<=last;col++)columns.push(col);
 return columns;
}
function isSolid(col,worldRow){
 const depth=worldRow-terrainHeight(col);
 if(depth<0)return false;
 const shaftDepth=phase==="results"?Math.max(blocksDug,80):blocksDug;
 if(col===0&&depth<shaftDepth)return false;
 return !isCaveTile(col,worldRow);
}
function mobSolidColumnsAt(x,topRow,height=1){
 const columns=mobColumnsAt(x),solid=[];
 const firstRow=Math.floor(topRow+MOB_COLLISION_EPSILON);
 const lastRow=Math.floor(topRow+height-MOB_COLLISION_EPSILON);
 for(const col of columns){
  for(let row=firstRow;row<=lastRow;row++){
   if(isSolid(col,row)){solid.push(col);break;}
  }
 }
 return solid;
}
function mobHasFloorAt(x,floorRow){
 return mobColumnsAt(x).every(col=>isSolid(col,floorRow));
}
function surfaceFloorRowAt(x){
 const columns=mobColumnsAt(x);
 if(!columns.length)return null;
 const floorRow=terrainHeight(columns[0]);
 return columns.every(col=>terrainHeight(col)===floorRow)?floorRow:null;
}
function snapMobToGround(mob,floorRow=null){
 if(SURFACE_MOBS.includes(mob)){
  const centerCol=Math.floor(mob.xCol+0.5);
  const surfaceRow=terrainHeight(centerCol);
  mob.groundRow=surfaceRow;
  mob.y=surfaceRow*TILE_SIZE-TILE_SIZE;
  return true;
 }
 const resolvedFloorRow=Number.isFinite(floorRow)?floorRow:surfaceFloorRowAt(mob.xCol);
 if(resolvedFloorRow===null||!mobHasFloorAt(mob.xCol,resolvedFloorRow))return false;
 if(mobSolidColumnsAt(mob.xCol,resolvedFloorRow-1,1).length)return false;
 mob.groundRow=resolvedFloorRow;
 mob.y=resolvedFloorRow*TILE_SIZE-TILE_SIZE;
 return true;
}
function canMobOccupy(col,worldRow){
 const depth=worldRow-terrainHeight(col);
 if(depth<12||layerAt(depth).name==="Bedrock"||isSolid(col,worldRow)||!isSolid(col,worldRow+1))return false;
 const n=caveNeighbors(col,worldRow);
 return n.left||n.right;
}
function deepslateBlendChance(depth){
 if(depth<=58)return 0;
 if(depth>=68)return 1;
 const t=(depth-58)/10;
 return t*t*(3-2*t);
}
function pickDepthOre(depth,roll){
 const bands=[
  {min:6,max:22,ores:[["coal",.022],["copper",.016],["iron",.023],["gold",.003],["lapis",.0015],["redstone",.001],["diamond",.0006],["emerald",.0002]]},
  {min:23,max:47,ores:[["coal",.018],["copper",.012],["iron",.022],["gold",.004],["lapis",.002],["redstone",.002],["diamond",.001],["emerald",.0002]]},
  {min:48,max:63,ores:[["coal",.008],["copper",.009],["iron",.030],["gold",.010],["lapis",.006],["redstone",.009],["diamond",.005],["emerald",.0004]]},
  {min:64,max:93,ores:[["coal",.007],["copper",.006],["iron",.013],["gold",.009],["lapis",.013],["redstone",.019],["diamond",.015],["emerald",.0008]]},
  {min:94,max:114,ores:[["coal",.003],["copper",.004],["iron",.009],["gold",.008],["lapis",.017],["redstone",.030],["diamond",.019],["emerald",.0008]]},
  {min:115,max:121,ores:[["coal",.002],["copper",.003],["iron",.006],["gold",.007],["lapis",.014],["redstone",.021],["diamond",.020],["emerald",.001]]},
  {min:122,max:127,ores:[["coal",.001],["iron",.005],["gold",.006],["lapis",.013],["redstone",.025],["diamond",.040],["emerald",.0008]]}
 ];
 const band=bands.find(x=>depth>=x.min&&depth<=x.max);
 if(!band)return null;
 let cumulative=0;
 for(const [ore,chance] of band.ores){
  cumulative+=chance;
  if(roll<cumulative)return ore;
 }
 return null;
}
function textureForDepth(depth,col){
 const layer=layerAt(depth);
 if(depth===0)return {base:"snow_grass"};
 if(depth<=5)return {base:"dirt"};
 if(layer.name==="Bedrock")return {base:"bedrock"};
 if(layer.name==="The Nether"){
  const roll=rand(col+103,depth*19+71);
  if(roll<.012)return {base:"netherrack",ore:"nether_gold"};
  if(roll<.040)return {base:"netherrack",ore:"quartz"};
  if(roll<.046)return {base:"netherrack",ore:"glowstone"};
  return {base:"netherrack"};
 }
 if(layer.name==="Nether Fortress"){
  const roll=rand(col+103,depth*19+71);
  return {base:"nether_brick",ore:roll<.012?"quartz":null};
 }
 const blend=deepslateBlendChance(depth);
 const chooseDeep=depth>=68||(depth>58&&rand(col+401,depth*17+11)<blend);
 const ore=pickDepthOre(depth,rand(col+103,depth*19+71));
 if(chooseDeep){
  if(layer.name==="Ancient City"&&rand(col+509,depth+73)<.012)return {base:"deepslate",sculk:true};
  return {base:"deepslate",ore:ore?"deepslate_"+ore:null};
 }
 return {base:"stone",ore:ore||null};
}
function drawBaseToContext(targetCtx,key,variant=0){
 targetCtx.imageSmoothingEnabled=false;
 const fallback=({snow_grass:"snow_grass",dirt:"dirt",stone:"stone",cobble:"cobble"})[key]||key;
 const source=pixelTexture(fallback,variant);
 if(source)targetCtx.drawImage(source,0,0,8,8,0,0,TILE_SIZE,TILE_SIZE);
 else{
  targetCtx.fillStyle=key==="deepslate"?"#2b2b30":key==="netherrack"?"#692020":"#777";
  targetCtx.fillRect(0,0,TILE_SIZE,TILE_SIZE);
 }
}
function makeTerrainTileCanvas(tex,variant,caveEdges){
 const canvas=document.createElement("canvas");canvas.width=TILE_SIZE;canvas.height=TILE_SIZE;
 const target=canvas.getContext("2d");target.imageSmoothingEnabled=false;
 drawBaseToContext(target,tex.base,variant);
 if(tex.ore)drawOreOverlayTo(target,tex.ore,variant);
 if(tex.sculk){
  target.fillStyle="#10171d";target.fillRect(2*PIXEL_UNIT,2*PIXEL_UNIT,4*PIXEL_UNIT,4*PIXEL_UNIT);
  target.fillStyle="#327d83";target.fillRect(3*PIXEL_UNIT,3*PIXEL_UNIT,2*PIXEL_UNIT,2*PIXEL_UNIT);
 }
 if(caveEdges){
  target.fillStyle="rgba(5,7,12,.78)";target.fillRect(0,0,TILE_SIZE,TILE_SIZE);
  target.fillStyle="#17191f";
  if(caveEdges.top)for(let i=0;i<8;i++)if(rand(i,variant+3)>.2)target.fillRect(i*PIXEL_UNIT,0,PIXEL_UNIT,PIXEL_UNIT*(1+(i%3===0?1:0)));
  if(caveEdges.bottom)for(let i=0;i<8;i++)if(rand(i+17,variant+3)>.2)target.fillRect(i*PIXEL_UNIT,TILE_SIZE-PIXEL_UNIT*(1+(i%3===1?1:0)),PIXEL_UNIT,PIXEL_UNIT*(1+(i%3===1?1:0)));
  if(caveEdges.left)for(let i=0;i<8;i++)if(rand(i+31,variant+3)>.2)target.fillRect(0,i*PIXEL_UNIT,PIXEL_UNIT*(1+(i%3===2?1:0)),PIXEL_UNIT);
  if(caveEdges.right)for(let i=0;i<8;i++)if(rand(i+47,variant+3)>.2)target.fillRect(TILE_SIZE-PIXEL_UNIT*(1+(i%3===0?1:0)),i*PIXEL_UNIT,PIXEL_UNIT*(1+(i%3===0?1:0)),PIXEL_UNIT);
 }
 return canvas;
}
function getTerrainTile(tex,variant,caveEdges){
 const edgeKey=caveEdges?Object.entries(caveEdges).filter(([,v])=>v).map(([k])=>k).join("")||"open":"solid";
 const key=[tex.base,tex.ore||"",variant,tex.sculk?"sculk":"",edgeKey].join("|");
 if(TERRAIN_TILE_CACHE.has(key))return TERRAIN_TILE_CACHE.get(key);
 const tile=makeTerrainTileCanvas(tex,variant,caveEdges);
 TERRAIN_TILE_CACHE.set(key,tile);
 if(TERRAIN_TILE_CACHE.size>1800)TERRAIN_TILE_CACHE.delete(TERRAIN_TILE_CACHE.keys().next().value);
 return tile;
}
function ensureCaveMob(col,worldRow){
 const id=col+":"+worldRow;
 if(MOB_SPAWNED.has(id)||MOB_ENTITIES.length>=18||rand(col+501,worldRow+911)<.986)return;
 if(!canMobOccupy(col,worldRow))return;
 if(MOB_ENTITIES.some(m=>m.col===col&&m.depth===worldRow))return;
 const kinds=["zombie","skeleton","spider"];
 const kind=kinds[Math.floor(rand(col+17,worldRow+31)*kinds.length)];
 MOB_SPAWNED.add(id);
 MOB_ENTITIES.push({
  col,xCol:col,depth:worldRow,y:worldRow*TILE_SIZE,kind,
  direction:rand(col+31,worldRow+47)>.5?1:-1,
  speed:.28+rand(col+73,worldRow+11)*.18,step:0
 });
 snapMobToGround(MOB_ENTITIES[MOB_ENTITIES.length-1],worldRow+1);
}
function updateMobs(dt){
 const seconds=Math.min(100,Math.max(0,dt))/1000;
 for(const mob of MOB_ENTITIES){
  const direction=mob.direction>=0?1:-1;
  const nextX=mob.xCol+direction*mob.speed*seconds;
  const candidateCols=mobColumnsAt(nextX);
  const leadingCol=direction>0?candidateCols[candidateCols.length-1]:candidateCols[0];
  const solidCols=mobSolidColumnsAt(nextX,mob.depth,1);
  if(solidCols.length){
   const wallCol=direction>0?Math.min(...solidCols):Math.max(...solidCols);
   mob.xCol=direction>0?wallCol-1:wallCol+1;
   mob.col=Math.floor(mob.xCol+.5);
   snapMobToGround(mob,mob.depth+1);
   mob.direction=-direction;
   continue;
  }
  const floorRow=mob.depth+1;
  if(!isSolid(leadingCol,floorRow)||!mobHasFloorAt(nextX,floorRow)){
   mob.direction=-direction;continue;
  }
  const overlapsMob=MOB_ENTITIES.some(other=>other!==mob&&other.depth===mob.depth&&
   nextX<other.xCol+1-MOB_COLLISION_EPSILON&&nextX+1>other.xCol+MOB_COLLISION_EPSILON);
  if(overlapsMob){mob.direction=-direction;continue;}
  mob.xCol=nextX;
  mob.col=Math.floor(nextX+.5);
  snapMobToGround(mob,floorRow);
  mob.step+=seconds;
 }
}
function drawTile(col,worldRow,x,y,centerCol){
 const surface=terrainHeight(col),depth=worldRow-surface;
 if(depth<0)return;
 const shaftDepth=phase==="results"?Math.max(blocksDug,80):blocksDug;
 if(col===centerCol&&depth<shaftDepth){
  ctx.fillStyle="#09090d";ctx.fillRect(x,y,TILE_SIZE,TILE_SIZE);
  ctx.fillStyle="#171820";ctx.fillRect(x,y,PIXEL_UNIT,TILE_SIZE);
  ctx.fillStyle="#30313b";ctx.fillRect(x+PIXEL_UNIT,y,PIXEL_UNIT,TILE_SIZE);
  ctx.fillStyle="#14151b";ctx.fillRect(x+TILE_SIZE-PIXEL_UNIT,y,PIXEL_UNIT,TILE_SIZE);
  return;
 }
 const tex=textureForDepth(depth,col),variant=Math.floor(rand(col+9,depth+31)*4);
 let edges=null;
 if(isCaveTile(col,worldRow)){
  const neighbors=caveNeighbors(col,worldRow);
  edges={top:!neighbors.up,bottom:!neighbors.down,left:!neighbors.left,right:!neighbors.right};
  ensureCaveMob(col,worldRow);
 }
 const tile=getTerrainTile(tex,variant,edges);
 ctx.imageSmoothingEnabled=false;
 ctx.drawImage(tile,Math.round(x/PIXEL_UNIT)*PIXEL_UNIT,Math.round(y/PIXEL_UNIT)*PIXEL_UNIT,TILE_SIZE,TILE_SIZE);
}
function drawTree(centerX,surfaceY,variant=0){
 const left=Math.round((centerX-TILE_SIZE/2)/PIXEL_UNIT)*PIXEL_UNIT;
 const ground=Math.round(surfaceY/PIXEL_UNIT)*PIXEL_UNIT;
 const height=2+(variant%2);
 for(let row=1;row<=height;row++)drawPixelTile("oak_log",left,ground-row*TILE_SIZE,row+variant);
 const canopyTop=ground-(height+2)*TILE_SIZE;
 for(const row of [0,1])for(const col of [-1,0,1]){
  const x=left+col*TILE_SIZE,y=canopyTop+row*TILE_SIZE;
  drawPixelTile("leaves",x,y,variant+row+col+3);
  ctx.fillStyle="#f5f9ff";ctx.fillRect(x,y,TILE_SIZE,PIXEL_UNIT);
  ctx.fillStyle="#b9d9f0";ctx.fillRect(x,y+PIXEL_UNIT,TILE_SIZE,PIXEL_UNIT);
 }
}
function drawAnimal(kind,x,y){
 drawGridSprite(kind,Math.round(x/PIXEL_UNIT)*PIXEL_UNIT,Math.round(y/PIXEL_UNIT)*PIXEL_UNIT,TILE_SIZE);
}
function drawSurface(originX,firstCol,lastCol,dt=16){
 for(let col=firstCol;col<=lastCol;col++){
  if(col===0)continue;
  const region=Math.floor(col/9),treeCol=region*9+4;
  if(col===treeCol&&rand(region,71)>.23){
   drawTree(originX+col*TILE_SIZE+TILE_SIZE/2,terrainHeight(col)*TILE_SIZE,Math.abs(region)%2);
  }
 }
 updateSurfaceMobs(dt);
 for(const mob of SURFACE_MOBS){
  const groundColumn=Math.floor(mob.xCol+0.5);
  const surfaceTopY=terrainHeight(groundColumn)*TILE_SIZE;
  const mobHeight=TILE_SIZE;
  const drawY=surfaceTopY-mobHeight;
  mob.groundRow=terrainHeight(groundColumn);
  mob.y=drawY;
  drawAnimal(mob.kind,originX+mob.xCol*TILE_SIZE,drawY);
 }
 ctx.fillStyle="#101722d9";ctx.fillRect(originX+TILE_SIZE+6,-29,126,22);
 ctx.strokeStyle="#d9e3f5";ctx.lineWidth=2;ctx.strokeRect(originX+TILE_SIZE+6,-29,126,22);
 ctx.fillStyle="#f4f7ff";ctx.font='7px "Press Start 2P", monospace';ctx.textBaseline="middle";
 ctx.fillText("Y 63 SEA LEVEL",originX+TILE_SIZE+12,-18);
}
const layerQueue=[];
let layerToastActive=false;
const DEPTH_MARKERS=[
 {depth:8,label:"UNCOMMON 8+ · COAL"},{depth:12,label:"RARE 12+ · ORE VEINS"},
 {depth:23,label:"CAVE SYSTEMS"},{depth:30,label:"AMETHYST GEODES"},
 {depth:48,label:"IRON ORE PEAK"},{depth:64,label:"DEEPSLATE"},
 {depth:94,label:"REDSTONE"},{depth:115,label:"ANCIENT CITY"},
 {depth:122,label:"DIAMOND LEVEL"},{depth:128,label:"BEDROCK"}
];
function drawDepthMarkers(firstWorldRow,lastWorldRow){
 ctx.save();ctx.font='7px "Press Start 2P", monospace';ctx.textBaseline="middle";
 for(const marker of DEPTH_MARKERS){
  const worldY=marker.depth*TILE_SIZE;
  if(marker.depth<firstWorldRow||marker.depth>lastWorldRow)continue;
  ctx.strokeStyle="#dce8ff26";ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(-cw,worldY);ctx.lineTo(cw*2,worldY);ctx.stroke();
  const width=Math.min(cw-20,marker.label.length*5.3+16);
  ctx.fillStyle="#111722c9";ctx.fillRect(8,worldY-10,width,20);
  ctx.fillStyle="#d5dfedb8";ctx.fillText(marker.label,14,worldY+1);
 }
 ctx.restore();
}

function showNextLayerToast(){
 if(layerToastActive||!layerQueue.length)return;
 layerToastActive=true;const label=layerQueue.shift();
 $("#layer-toast").textContent="▣ YOU REACHED "+label.toUpperCase();
 $("#layer-toast").classList.add("show");playSound("layer");
 setTimeout(()=>{$("#layer-toast").classList.remove("show");layerToastActive=false;setTimeout(showNextLayerToast,180)},1900);
}
function checkLayerTransitions(oldDepth,newDepth){
 if(newDepth<=oldDepth)return;
 for(let i=1;i<layers.length;i++)if(layers[i].start>oldDepth&&layers[i].start<=newDepth)layerQueue.push(layers[i].name);
 showNextLayerToast();
}
function updateAnimatedDepth(){
 const animatedDepth=Math.min(blocksDug,Math.floor(cameraOffsetY/TILE_SIZE+1e-5));
 if(animatedDepth>previousAnimatedDepth){checkLayerTransitions(previousAnimatedDepth,animatedDepth);previousAnimatedDepth=animatedDepth}
 currentY=64-animatedDepth;
 const depthEl=$("#depth");if(depthEl)depthEl.textContent="Y: "+currentY;
}
function drawWorld(timestamp,dt=16){
 ctx.imageSmoothingEnabled=false;
 ctx.fillStyle="#b8c9ff";ctx.fillRect(0,0,cw,ch);
 const base=Math.floor(ch*.62/TILE_SIZE)*TILE_SIZE;
 const originX=Math.round((cw/2-TILE_SIZE/2)/PIXEL_UNIT)*PIXEL_UNIT;
 const cameraSource=phase==="results"?Math.max(cameraOffsetY,80*TILE_SIZE):cameraOffsetY;
 const camera=Math.round(cameraSource/PIXEL_UNIT)*PIXEL_UNIT;
 const shake=Math.round(Math.sin(timestamp/36)*cameraShake/PIXEL_UNIT)*PIXEL_UNIT;
 const firstWorldRow=Math.floor((camera-base)/TILE_SIZE)-2;
 const lastWorldRow=Math.ceil((camera-base+ch)/TILE_SIZE)+2;
 const firstCol=Math.floor(-originX/TILE_SIZE)-1;
 const lastCol=Math.ceil((cw-originX)/TILE_SIZE)+1;
 ctx.save();
 ctx.translate(0,Math.round((base-camera+shake)/PIXEL_UNIT)*PIXEL_UNIT);
 for(let worldRow=firstWorldRow;worldRow<=lastWorldRow;worldRow++){
  const y=worldRow*TILE_SIZE;
  for(let col=firstCol;col<=lastCol;col++){
   const x=originX+col*TILE_SIZE;
   if(worldRow>=terrainHeight(col))drawTile(col,worldRow,x,y,0);
  }
 }
 drawSurface(originX,firstCol,lastCol,dt);
 updateMobs(dt);
 drawDepthMarkers(firstWorldRow,lastWorldRow);
 const mobMin=firstWorldRow-2,mobMax=lastWorldRow+2;
 for(const mob of MOB_ENTITIES){
  if(mob.depth<mobMin||mob.depth>mobMax||!canMobOccupy(Math.floor(mob.xCol+.5),mob.depth))continue;
  const x=originX+mob.xCol*TILE_SIZE,y=mob.y??mob.depth*TILE_SIZE;
  drawGridSprite(mob.kind,x,y,TILE_SIZE);
 }
 const playerY=cameraSource-TILE_SIZE;
 drawSteveHead(ctx,originX,playerY,TILE_SIZE);
 ctx.restore();
 if(cameraOffsetY<TILE_SIZE*8){
  const visibleSky=Math.max(0,Math.min(ch,base-cameraOffsetY));
  for(const flake of snow){
   if(flake.y<visibleSky){
    flake.y+=flake.speed*16/16;flake.x+=Math.sin(timestamp/700+flake.y)*.12;
    if(flake.y>visibleSky)flake.y=0;
    ctx.fillStyle="#ffffffbd";
    const x=Math.round(flake.x/PIXEL_UNIT)*PIXEL_UNIT,y=Math.round(flake.y/PIXEL_UNIT)*PIXEL_UNIT;
    ctx.fillRect(x,y,PIXEL_UNIT,PIXEL_UNIT);
   }
  }
 }
}
function startCameraDescent(score){
 cameraAnimation={from:cameraOffsetY,to:targetCameraOffsetY,duration:Math.min(2400,650+score*32),elapsed:0};
 cameraShake=Math.min(12,3+score*.25);
}
function updateCamera(dt){
 if(cameraAnimation){
  cameraAnimation.elapsed=Math.min(cameraAnimation.duration,cameraAnimation.elapsed+dt);
  const progress=cameraAnimation.elapsed/cameraAnimation.duration;
  const eased=1-Math.pow(1-progress,3);
  const raw=cameraAnimation.from+(cameraAnimation.to-cameraAnimation.from)*eased;
  cameraOffsetY=Math.round(raw/PIXEL_UNIT)*PIXEL_UNIT;
  if(progress>=1){
   cameraOffsetY=cameraAnimation.to;cameraAnimation=null;currentY=64-blocksDug;
   if(phase==="descent"&&pendingReveal&&!descentTimer){
    descentTimer=setTimeout(()=>{descentTimer=null;if(phase==="descent"&&pendingReveal)showReveal(pendingReveal)},320);
   }
  }
 }else{
  const ease=1-Math.exp(-7.5*dt/1000);
  cameraOffsetY+=(targetCameraOffsetY-cameraOffsetY)*ease;
  cameraOffsetY=Math.round(cameraOffsetY/PIXEL_UNIT)*PIXEL_UNIT;
  if(Math.abs(targetCameraOffsetY-cameraOffsetY)<PIXEL_UNIT)cameraOffsetY=targetCameraOffsetY;
 }
 cameraShake*=Math.exp(-14*dt/1000);updateAnimatedDepth();
 if(cameraOffsetY===targetCameraOffsetY){currentY=64-blocksDug;const depthEl=$("#depth");if(depthEl)depthEl.textContent="Y: "+currentY}
}
function loop(timestamp){
 if(dailyButtonDate!==today())refreshDailyButton();
 const now=performance.now();
 const dt=lastFrame?Math.min(100,Math.max(0,timestamp-lastFrame)):16;lastFrame=timestamp;
 updateCountdown(now);updateQuestionTimer(now);updateCamera(dt);drawWorld(timestamp,dt);
 if(particles.length){
  ctx.save();
  for(const p of particles){
   p.x+=p.vx*dt/16;p.y+=p.vy*dt/16;p.vy+=.12*dt/16;p.life-=dt/16;
   ctx.globalAlpha=Math.max(0,p.life/50);ctx.fillStyle=p.color;
   const x=Math.round(p.x/PIXEL_UNIT)*PIXEL_UNIT,y=Math.round(p.y/PIXEL_UNIT)*PIXEL_UNIT;
   ctx.fillRect(x,y,PIXEL_UNIT,PIXEL_UNIT);
  }
  ctx.restore();particles=particles.filter(p=>p.life>0);
 }
 requestAnimationFrame(loop);
}
window.getDigState=()=>({blocksDug,currentY,cameraOffsetY,targetCameraOffsetY,tileSize:TILE_SIZE,phase});
refreshDailyButton();
resetSurfaceMobs();
window.addEventListener("resize",()=>{
 if(phase==="home")resetSurfaceMobs();
 else for(const mob of SURFACE_MOBS)snapMobToGround(mob);
});
loadQuestionBank().catch(error=>console.warn("Question bank preload failed. The fallback questions remain available.",error));
requestAnimationFrame(loop);
renderHotbar();
