const $ = (s) => document.querySelector(s);
const DAY_MS = 86400000;
const STORAGE_KEY = "minellion-local-v1";

const entries = [
  ["Stone","block","1.0",0,["java","bedrock"],"Stone",42],["Dirt","block","1.0",0,["java","bedrock"],"Dirt",39],["Cobblestone","block","1.0",0,["java","bedrock"],"Cobblestone",36],["Oak Planks","block","1.0",0,["java","bedrock"],"Oak_Planks",33],["Obsidian","block","1.0",0,["java","bedrock"],"Obsidian",23],["Glowstone","block","1.0",0,["java","bedrock"],"Glowstone",20],["Sea Lantern","block","1.8",0,["java","bedrock"],"Sea_Lantern",17],["Magma Block","block","1.10",0,["java","bedrock"],"Magma_Block",19],["Observer","block","1.11",0,["java","bedrock"],"Observer",14],["Blue Ice","block","1.13",0,["java","bedrock"],"Blue_Ice",13],["Scaffolding","block","1.14",0,["java","bedrock"],"Scaffolding",18],["Honey Block","block","1.15",0,["java","bedrock"],"Honey_Block",15],["Target","block","1.16",0,["java","bedrock"],"Target",16],["Respawn Anchor","block","1.16",0,["java","bedrock"],"Respawn_Anchor",12],["Amethyst Block","block","1.17",0,["java","bedrock"],"Amethyst_Block",16],["Sculk Sensor","block","1.19",0,["java","bedrock"],"Sculk_Sensor",13],["Frogspawn","block","1.19",0,["java","bedrock"],"Frogspawn",12],["Mud Bricks","block","1.19",0,["java","bedrock"],"Mud_Bricks",15],["Cherry Log","block","1.20",0,["java","bedrock"],"Cherry_Log",17],["Decorated Pot","block","1.20",0,["java","bedrock"],"Decorated_Pot",12],["Suspicious Sand","block","1.20",0,["java","bedrock"],"Suspicious_Sand",14],["Calibrated Sculk Sensor","block","1.20",0,["java","bedrock"],"Calibrated_Sculk_Sensor",10],["Crafter","block","1.21",0,["java","bedrock"],"Crafter",9],["Trial Spawner","block","1.21",0,["java","bedrock"],"Trial_Spawner",8],["Vault","block","1.21",0,["java","bedrock"],"Vault",7],["Copper Bulb","block","1.21",0,["java","bedrock"],"Copper_Bulb",10],["Tuff Bricks","block","1.21",0,["java","bedrock"],"Tuff_Bricks",11],["Pale Oak Planks","block","1.21.4",0,["java","bedrock"],"Pale_Oak_Planks",7],["Eyeblossom","block","1.21.4",0,["java","bedrock"],"Eyeblossom",6],
  ["Pig","mob","1.0",0,["java","bedrock"],"Pig",40],["Zombie","mob","1.0",0,["java","bedrock"],"Zombie",40],["Creeper","mob","1.0",0,["java","bedrock"],"Creeper",38],["Enderman","mob","1.8",0,["java","bedrock"],"Enderman",31],["Witch","mob","1.4",0,["java","bedrock"],"Witch",26],["Shulker","mob","1.9",0,["java","bedrock"],"Shulker",19],["Phantom","mob","1.13",0,["java","bedrock"],"Phantom",22],["Drowned","mob","1.13",0,["java","bedrock"],"Drowned",22],["Panda","mob","1.14",0,["java","bedrock"],"Panda",17],["Piglin","mob","1.16",0,["java","bedrock"],"Piglin",25],["Hoglin","mob","1.16",0,["java","bedrock"],"Hoglin",15],["Axolotl","mob","1.17",0,["java","bedrock"],"Axolotl",22],["Glow Squid","mob","1.17",0,["java","bedrock"],"Glow_Squid",13],["Goat","mob","1.17",0,["java","bedrock"],"Goat",20],["Allay","mob","1.19",0,["java","bedrock"],"Allay",15],["Warden","mob","1.19",0,["java","bedrock"],"Warden",21],["Frog","mob","1.19",0,["java","bedrock"],"Frog",18],["Sniffer","mob","1.20",0,["java","bedrock"],"Sniffer",11],["Camel","mob","1.20",0,["java","bedrock"],"Camel",15],["Breeze","mob","1.21",0,["java","bedrock"],"Breeze",10],["Bogged","mob","1.21",0,["java","bedrock"],"Bogged",8],["Armadillo","mob","1.20",0,["java","bedrock"],"Armadillo",14],["Creaking","mob","1.21.4",0,["java","bedrock"],"Creaking",7],
  ["Trident","item","1.13",0,["java","bedrock"],"Trident",21],["Elytra","item","1.9",0,["java","bedrock"],"Elytra",27],["Totem of Undying","item","1.11",0,["java","bedrock"],"Totem_of_Undying",19],["Heart of the Sea","item","1.13",0,["java","bedrock"],"Heart_of_the_Sea",14],["Phantom Membrane","item","1.13",0,["java","bedrock"],"Phantom_Membrane",17],["Honeycomb","item","1.15",0,["java","bedrock"],"Honeycomb",19],["Netherite Ingot","item","1.16",0,["java","bedrock"],"Netherite_Ingot",20],["Pigstep","item","1.16",0,["java","bedrock"],"Music_Disc",10],["Goat Horn","item","1.19",0,["java","bedrock"],"Goat_Horn",13],["Echo Shard","item","1.19",0,["java","bedrock"],"Echo_Shard",9],["Recovery Compass","item","1.19",0,["java","bedrock"],"Recovery_Compass",12],["Disc Fragment","item","1.19",0,["java","bedrock"],"Disc_Fragment_5",8],["Brush","item","1.20",0,["java","bedrock"],"Brush",12],["Sniffer Egg","item","1.20",0,["java","bedrock"],"Sniffer_Egg",10],["Smithing Template","item","1.20",0,["java","bedrock"],"Smithing_Template",14],["Mace","item","1.21",0,["java","bedrock"],"Mace",8],["Wind Charge","item","1.21",0,["java","bedrock"],"Wind_Charge",9],["Ominous Bottle","item","1.21",0,["java","bedrock"],"Ominous_Bottle",7],["Resin Clump","item","1.21.4",0,["java","bedrock"],"Resin_Clump",6],["Heavy Core","item","1.21",0,["java","bedrock"],"Heavy_Core",7],
  ["Cherry Grove","biome","1.20",0,["java","bedrock"],"Cherry_Grove",18],["Mangrove Swamp","biome","1.19",0,["java","bedrock"],"Mangrove_Swamp",21],["Deep Dark","biome","1.19",0,["java","bedrock"],"Deep_Dark",23],["Meadow","biome","1.18",0,["java","bedrock"],"Meadow",20],["Lush Caves","biome","1.18",0,["java","bedrock"],"Lush_Caves",19],["Dripstone Caves","biome","1.18",0,["java","bedrock"],"Dripstone_Caves",16],["Basalt Deltas","biome","1.16",0,["java","bedrock"],"Basalt_Deltas",14],["Soul Sand Valley","biome","1.16",0,["java","bedrock"],"Soul_Sand_Valley",15],["Warped Forest","biome","1.16",0,["java","bedrock"],"Warped_Forest",18],["Bamboo Jungle","biome","1.14",0,["java","bedrock"],"Bamboo_Jungle",17],
  ["Mending","enchantment","1.9",0,["java","bedrock"],"Mending",20],["Frost Walker","enchantment","1.9",0,["java","bedrock"],"Frost_Walker",16],["Soul Speed","enchantment","1.16",0,["java","bedrock"],"Soul_Speed",13],["Swift Sneak","enchantment","1.19",0,["java","bedrock"],"Swift_Sneak",11],["Breach","enchantment","1.21",0,["java","bedrock"],"Breach",8],["Density","enchantment","1.21",0,["java","bedrock"],"Density",8],["Wind Burst","enchantment","1.21",0,["java","bedrock"],"Wind_Burst",7]
].map(([name,category,intro,removed,editions,slug,rarity],i)=>({id:i,name,category,intro,removed,editions,slug,rarity,aliases:[],wiki:"https://minecraft.wiki/w/"+slug}));

const questionBank = [
  {text:"Name a block introduced in Minecraft Java Edition 1.20.",category:"block",edition:"java",version:"1.20",exactIntro:true,hint:"Think about the Trails & Tales update."},
  {text:"Name a mob introduced in Minecraft 1.21 or later.",category:"mob",edition:"java",version:"1.21",introducedAfter:true,hint:"Think about the Tricky Trials and later updates."},
  {text:"Name an item introduced in Minecraft 1.19.",category:"item",edition:"java",version:"1.19",exactIntro:true,hint:"Think about the Wild Update."},
  {text:"Name a biome introduced in Minecraft 1.18 or later.",category:"biome",edition:"java",version:"1.18",introducedAfter:true,hint:"Think about the Caves & Cliffs world generation changes."},
  {text:"Name an enchantment introduced in Minecraft 1.9 or later.",category:"enchantment",edition:"java",version:"1.9",introducedAfter:true,hint:"Some enchantments are tied to special movement or combat."},
  {text:"Name a block from Minecraft Java Edition.",category:"block",edition:"java",version:"1.21.4",hint:"It does not have to be a full light level."},
  {text:"Name a mob from Minecraft Java Edition.",category:"mob",edition:"java",version:"1.21.4",hint:"There are more than the classic monsters."},
  {text:"Name an item from Minecraft Java Edition.",category:"item",edition:"java",version:"1.21.4",hint:"Think beyond boats and minecarts."},
  {text:"Name a block introduced in Minecraft 1.19 or later.",category:"block",edition:"java",version:"1.19",introducedAfter:true,hint:"The ancient city has several unique discoveries."},
  {text:"Name a mob introduced in Minecraft 1.17 or later.",category:"mob",edition:"java",version:"1.17",introducedAfter:true,hint:"Consider updates from Caves & Cliffs onward."},
  {text:"Name a biome from Minecraft Java Edition.",category:"biome",edition:"java",version:"1.21.4",hint:"Minecraft has many distinct environments."},
  {text:"Name an enchantment from Minecraft Java Edition.",category:"enchantment",edition:"java",version:"1.21.4",hint:"Think about special sources rather than an enchanting table."},
  {text:"Name an item introduced in Minecraft 1.21.",category:"item",edition:"java",version:"1.21",exactIntro:true,hint:"Trial chambers introduced several new items."},
  {text:"Name a block available in Minecraft Java Edition 1.19.",category:"block",edition:"java",version:"1.19",hint:"The Wild Update and later updates count."},
  {text:"Name a mob introduced in Minecraft 1.20 or later.",category:"mob",edition:"java",version:"1.20",introducedAfter:true,hint:"Neutral and passive mobs both count."}
];

let state = loadState();
let currentQuestions = [];
let currentIndex = 0;
let currentAnswers = [];
let timerId = null;
let secondsLeft = 20;
let gameMode = "daily";
let gameStarted = false;

function loadState(){
  try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||defaultState()}catch{return defaultState()}
}
function defaultState(){return {knowledge:{},streak:0,lastDaily:null,best:0,history:{},username:"",sound:false}}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
function todayUTC(){return new Date().toISOString().slice(0,10)}
function hashString(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function seeded(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function shuffle(items,rng){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function versionText(v,q){return "JAVA · "+v+(q&&q.introducedAfter?"+":"")}
function compareVersions(a,b){const aa=String(a).split(".").map(Number),bb=String(b).split(".").map(Number);for(let i=0;i<Math.max(aa.length,bb.length);i++){const x=aa[i]||0,y=bb[i]||0;if(x!==y)return x-y}return 0}
function isEligible(entry,q){if(entry.category!==q.category||!entry.editions.includes(q.edition))return false;if(q.exactIntro&&compareVersions(entry.intro,q.version)!==0)return false;if(q.introducedAfter&&compareVersions(entry.intro,q.version)<0)return false;if(!q.exactIntro&&!q.introducedAfter&&compareVersions(entry.intro,q.version)>0)return false;return !entry.removed||compareVersions(entry.removed,q.version)>=0}
function makeQuestions(mode="daily",offset=0){
  const day=new Date(Date.now()+offset*DAY_MS).toISOString().slice(0,10);
  const seedMode=mode==="past"?"daily":mode;
  const rng=seeded(hashString(day+"|minellion|"+seedMode));
  const bank=shuffle(questionBank,rng);
  const chosen=[];
  for(const q of bank){if(chosen.length===7)break;if(entries.filter(e=>isEligible(e,q)).length>=(q.introducedAfter?3:4))chosen.push(q)}
  return chosen.map((q,i)=>({...q,id:i,answers:shuffle(entries.filter(e=>isEligible(e,q)),rng)}));
}
function rarityFor(entry,q){
  let score=Math.round(34-entry.rarity*0.65);
  if(entry.rarity<=6)score=30;
  return Math.max(5,Math.min(30,score));
}
function tierFor(score){if(score>=30)return"ONE IN A MINELLION";if(score>=23)return"MYTHIC";if(score>=18)return"LEGENDARY";if(score>=14)return"RARE";if(score>=10)return"UNCOMMON";return"BASIC"}
function layerAt(y){if(y<=-92)return"Nether Fortress";if(y<=-65)return"Nether";if(y<=-64)return"Bedrock";if(y<=-58)return"Diamond level";if(y<=-51)return"Ancient City";if(y<=-30)return"Redstone";if(y<=0)return"Deepslate";if(y<=16)return"Iron level";if(y<=41)return"Cave";if(y<=58)return"Stone";return"Grass"}
function yFromBlocks(blocks){return 64-blocks}
function showScreen(id){["home-screen","game-screen","results-screen"].forEach(x=>$("#"+x).classList.toggle("hidden",x!==id));window.scrollTo({top:0,behavior:"smooth"})}
function openModal(title,html){$("#modal-title").textContent=title;$("#modal-content").innerHTML=html;$("#modal-backdrop").classList.remove("hidden")}
function closeModal(){$("#modal-backdrop").classList.add("hidden")}
function startGame(mode="daily",offset=0){
  if(mode==="daily"&&state.history[todayUTC()]){alert("You have already completed today’s dig. Try Unlimited or Past Digs.");return}
  gameMode=mode;currentQuestions=makeQuestions(mode,offset);currentIndex=0;currentAnswers=[];gameStarted=true;
  $("#mode-chip").textContent=mode==="daily"?"TODAY'S DIG":mode==="past"?"PAST DIG":"UNLIMITED";
  showScreen("game-screen");renderQuestion();startTimer();$("#answer-input").focus();
}
function renderQuestion(){
  const q=currentQuestions[currentIndex];if(!q){finishGame();return}
  $("#question-counter").textContent="QUESTION "+(currentIndex+1)+" / 7";
  $("#question-number").textContent="PROMPT "+String(currentIndex+1).padStart(2,"0");
  $("#prompt-text").textContent=q.text;$("#prompt-hint").textContent=q.hint;
  $("#version-pill").textContent=versionText(q.version,q);
  $("#question-progress-fill").style.width=((currentIndex+1)/7*100)+"%";
  $("#answer-input").value="";$("#answer-input").disabled=false;$("#answer-feedback").textContent="Enter an answer that matches the prompt.";$("#answer-feedback").className="answer-feedback";
  $("#answer-form button").disabled=false;
}
function startTimer(){
  clearInterval(timerId);secondsLeft=20;updateTimer();
  timerId=setInterval(()=>{secondsLeft--;updateTimer();if(secondsLeft<=0){clearInterval(timerId);submitAnswer(true)}},1000);
}
function updateTimer(){
  $("#timer-number").textContent=secondsLeft;
  $("#timer-fill").style.width=(secondsLeft/20*100)+"%";
  $("#timer-fill").style.background=secondsLeft<=5?"#df7869":"var(--green)";
}
function normalize(s){return s.toLowerCase().trim().replace(/[_-]/g," ").replace(/[^a-z0-9 ]/g,"").replace(/\s+/g," ")}
function findAnswer(value,q){
  const n=normalize(value);if(!n)return null;
  const exact=q.answers.find(e=>normalize(e.name)===n||e.aliases.some(a=>normalize(a)===n));
  if(exact)return exact;
  // Conservative typo tolerance: only a single edit away for longer names.
  const near=q.answers.filter(e=>{const target=normalize(e.name);return target.length>=6&&levenshtein(n,target)<=1});
  return near.length===1?near[0]:null;
}
function levenshtein(a,b){if(Math.abs(a.length-b.length)>1)return 9;let prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let cur=[i];for(let j=1;j<=b.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur}return prev[b.length]}
function submitAnswer(timeout=false){
  if(!gameStarted)return;
  const input=$("#answer-input");const raw=input.value.trim();const q=currentQuestions[currentIndex];
  const entry=findAnswer(raw,q);
  if(!entry&&!timeout){$("#answer-feedback").textContent=raw?"That answer doesn't match this prompt and version. Try another.":"Type an answer first.";$("#answer-feedback").className="answer-feedback error";input.focus();return}
  clearInterval(timerId);
  const score=entry?rarityFor(entry,q):0;
  const record={prompt:q.text,answer:entry?entry.name:(raw||"No answer"),entry,score,tier:entry?tierFor(score):"NOT FOUND",timedOut:timeout&&!raw,version:q.version};
  currentAnswers.push(record);
  renderDepth(currentAnswers.reduce((sum,a)=>sum+a.score,0));
  if(entry){state.knowledge[entry.id]??={name:entry.name,category:entry.category,wiki:entry.wiki,firstSeen:todayUTC()};saveState()}
  $("#answer-feedback").textContent=entry?entry.name+" accepted · "+score+" blocks · "+record.tier:"No valid answer · 0 blocks";
  $("#answer-feedback").className="answer-feedback "+(entry?"success":"error");
  input.disabled=true;$("#answer-form button").disabled=true;
  const btn=$("#answer-form button");btn.textContent="NEXT PROMPT →";
  btn.type="button";btn.onclick=()=>advanceQuestion();
  if(timeout)setTimeout(advanceQuestion,850);
}
function advanceQuestion(){
  const btn=$("#answer-form button");btn.textContent="MINE ↗";btn.type="submit";btn.onclick=null;btn.disabled=false;
  currentIndex++;if(currentIndex>=7){finishGame();return}
  renderQuestion();startTimer();$("#answer-input").focus();
}
function finishGame(){
  clearInterval(timerId);gameStarted=false;
  const total=currentAnswers.reduce((s,a)=>s+a.score,0);const y=yFromBlocks(total);const layer=layerAt(y);
  $("#result-depth").textContent="Y: "+y;$("#result-subtitle").textContent="You dug "+total+" blocks below the surface.";
  $("#result-total").textContent=total;$("#result-layer").textContent=layer;$("#result-answers").textContent=currentAnswers.filter(a=>a.entry).length+"/7";
  $("#answer-results").innerHTML=currentAnswers.map((a,i)=>'<div class="answer-result"><span class="answer-index">'+String(i+1).padStart(2,"0")+'</span><div><strong>'+escapeHtml(a.answer)+'</strong><small>'+escapeHtml(a.prompt)+'</small>'+(a.entry?'<small><a class="wiki-link" href="'+a.entry.wiki+'" target="_blank" rel="noreferrer">Minecraft Wiki source ↗</a></small>':'')+'</div><span class="rarity">'+a.tier+'</span><span class="answer-score">+'+a.score+'</span></div>').join("");
  const date=todayUTC();
  if(gameMode==="daily")state.history[date]={total,answers:currentAnswers.map(a=>({answer:a.answer,score:a.score,tier:a.tier}))};
  state.best=Math.max(state.best,total);
  if(gameMode==="daily"&&state.lastDaily!==date){const yesterday=new Date(Date.now()-DAY_MS).toISOString().slice(0,10);state.streak=state.lastDaily===yesterday?state.streak+1:1;state.lastDaily=date}
  saveState();showScreen("results-screen");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderDepth(blocks){
  const y=yFromBlocks(blocks);$("#depth-number").textContent="Y: "+y;$("#blocks-count").textContent=blocks;$("#layer-name").textContent=layerAt(y);$("#depth-world").textContent=y<=-65?"THE NETHER":"THE OVERWORLD";
  $("#inventory-count").textContent=blocks+" BLOCKS COLLECTED";
  const counts=[Math.min(64,Math.max(0,blocks)),Math.max(0,blocks-64),Math.max(0,blocks-128),Math.max(0,blocks-192),Math.max(0,blocks-256)];
  const slots=[...$("#hotbar").children];slots.slice(0,5).forEach((s,i)=>{const small=s.querySelector("small");if(small)small.textContent=counts[i]||0});
}
function modalContent(type){
  if(type==="how")return '<h3>Seven prompts. One daily dig.</h3><p>Everyone receives the same seven Minecraft prompts each day. You have 20 seconds to enter a valid answer for each one.</p><p>The fewer players who name the same thing, the deeper that answer should dig. Think niche, but make sure your answer is real and fits the prompt.</p><h3>How digging works</h3><p>You start at Y 64. Every block earned moves you one level down. Bedrock is at Y -64, and the Nether lies below.</p><h3>Versions matter</h3><p>Each prompt specifies its edition and version scope. The answer list is checked against the local Minecraft reference dataset. Open the wiki source attached to an accepted answer to verify it.</p><p class="wiki-note">This recreation currently uses a curated Minecraft Wiki-linked dataset. It does not yet have Minellion\'s live player population or server-side rarity statistics.</p>';
  if(type==="scoring")return '<h3>Rarity-based scoring</h3><p>In the original concept, answers score more when fewer players submit them. This local build uses transparent rarity estimates attached to its reference entries, not live community submission percentages.</p><ul><li>Basic: 5–9 blocks</li><li>Uncommon: 10–13 blocks</li><li>Rare: 14–17 blocks</li><li>Legendary: 18–22 blocks</li><li>Mythic: 23–29 blocks</li><li>One in a Minellion: 30 blocks</li></ul><p>Scores are capped at 30 blocks per answer. Your final Y coordinate is 64 minus the total blocks dug.</p>';
  if(type==="modes")return '<div class="mode-list"><button class="mode-option" data-mode="daily"><span class="mode-icon">⛏</span><span><b>Today\'s Dig</b><small>Seven daily prompts. Your official daily attempt.</small></span></button><button class="mode-option" data-mode="unlimited"><span class="mode-icon">∞</span><span><b>Unlimited</b><small>Play another seven-prompt challenge.</small></span></button><button class="mode-option" data-mode="past"><span class="mode-icon">◷</span><span><b>Past Dig</b><small>Replay a previous date with a deterministic challenge.</small></span></button></div><p class="wiki-note">Unlimited and Past Dig are local practice modes in this build. The original shared archives are not connected.</p>';
  if(type==="book"){const vals=Object.values(state.knowledge);if(!vals.length)return '<div class="empty-state">Your Knowledge Book is empty.<br>Valid answers you discover will appear here.</div>';return '<div class="book-list">'+vals.map(e=>'<div class="book-entry"><b>'+escapeHtml(e.name)+'</b><small>'+escapeHtml(e.category)+' · <a class="wiki-link" href="'+e.wiki+'" target="_blank" rel="noreferrer">Wiki ↗</a></small><small>First found: '+e.firstSeen+'</small></div>').join("")+'</div>'}
  if(type==="settings")return '<div class="setting-row"><label for="sound-setting">Sound effects</label><input id="sound-setting" type="checkbox" '+(state.sound?"checked":"")+'></div><div class="setting-row"><label>Daily reset</label><strong>00:00 UTC</strong></div><div class="setting-row"><label>Saved best score</label><strong>'+state.best+' blocks</strong></div><button class="secondary-button modal-action" id="clear-progress">Reset local progress</button><p class="wiki-note">Progress is saved in this browser only. Clearing site data will also clear it.</p>';
  if(type==="account")return '<h3>Local player profile</h3><p>This first website build saves your streak, best score, and Knowledge Book in this browser.</p><label for="player-name">Player name</label><input class="text-field" id="player-name" maxlength="16" placeholder="3–16 letters, numbers or underscores" value="'+escapeHtml(state.username||"")+'"><button class="primary-button" id="save-name">Save name</button><p class="wiki-note">Google sign-in, cloud sync, Minecraft skin lookup, and cross-device accounts require backend configuration and are not active in this static build.</p>';
  if(type==="friends")return '<div class="empty-state">Friends and shared leaderboards need an online account backend.<br>This local version does not invent other players or fake live rankings.</div>';
  if(type==="league")return '<h3>Your weekly progress</h3><p>Best local dig: <b>'+state.best+' blocks</b></p><p>Current streak: <b>'+state.streak+' day(s)</b></p><div class="empty-state">Shared Wood-to-Netherite leagues require server-side player data and are not connected yet.</div>';
  if(type==="about")return '<p>Minellion is a Minecraft trivia digging game concept. This is an independent fan-made recreation for learning and play.</p><p>It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.</p><p>For factual Minecraft references, this build links accepted answers to the <a href="https://minecraft.wiki/" target="_blank" rel="noreferrer">Minecraft Wiki</a>.</p>';
  return '<p>More information coming soon.</p>';
}
function bindModalActions(type){
  if(type==="modes")document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{closeModal();startGame(b.dataset.mode,b.dataset.mode==="past"?-1:0)}));
  if(type==="settings"){const el=$("#sound-setting");if(el)el.addEventListener("change",e=>{state.sound=e.target.checked;saveState()});const clear=$("#clear-progress");if(clear)clear.addEventListener("click",()=>{if(confirm("Reset this browser's Minellion progress?")){state=defaultState();saveState();closeModal()}})}
  if(type==="account"){const save=$("#save-name");if(save)save.addEventListener("click",()=>{const name=$("#player-name").value.trim();if(!/^[A-Za-z0-9_]{3,16}$/.test(name)){alert("Use 3 to 16 letters, numbers or underscores.");return}state.username=name;saveState();closeModal();document.querySelector(".account-button span:last-child").textContent=name})}
}
document.addEventListener("click",e=>{const trigger=e.target.closest("[data-open]");if(trigger){const type=trigger.dataset.open;const titles={how:"How to play",scoring:"Scoring",modes:"Game modes",book:"Knowledge book",settings:"Settings",account:"Account",friends:"Friends",league:"Weekly league",about:"About Minellion"};openModal(titles[type]||"Minellion",modalContent(type));bindModalActions(type)}});
$("#close-modal").addEventListener("click",closeModal);
$("#modal-backdrop").addEventListener("click",e=>{if(e.target.id==="modal-backdrop")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
$("#start-daily").addEventListener("click",()=>startGame("daily"));
$("#leave-game").addEventListener("click",()=>{if(confirm("Leave this dig? Your current answers will not be saved.")){clearInterval(timerId);gameStarted=false;showScreen("home-screen")}});
$("#answer-form").addEventListener("submit",e=>{e.preventDefault();submitAnswer(false)});
$("#play-again").addEventListener("click",()=>startGame("unlimited"));
$("#copy-result").addEventListener("click",async()=>{const total=currentAnswers.reduce((s,a)=>s+a.score,0);const text="My Minellion dig: "+total+" blocks, Y "+yFromBlocks(total)+". "+currentAnswers.map((a,i)=>(i+1)+". "+a.answer+" (+"+a.score+")").join("\n");try{await navigator.clipboard.writeText(text);$("#copy-result").textContent="Copied!"}catch{$("#copy-result").textContent="Copy unavailable"}});
$("#share-result").addEventListener("click",async()=>{const total=currentAnswers.reduce((s,a)=>s+a.score,0);const data={title:"My Minellion dig",text:"I dug "+total+" blocks in Minellion! Can you dig deeper?",url:location.href};if(navigator.share){try{await navigator.share(data)}catch{}}else{await navigator.clipboard.writeText(data.text+" "+data.url);$("#share-result").textContent="Copied!"}});
$("#today-label").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}).toUpperCase();
renderDepth(0);
if(state.username)document.querySelector(".account-button span:last-child").textContent=state.username;
