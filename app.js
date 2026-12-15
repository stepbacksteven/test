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
  {text:"Name any block in Minecraft.",category:"block",edition:"all",version:"ALL",hint:"Any block from any official Minecraft version counts."},
  {text:"Name a mob in Minecraft.",category:"mob",edition:"all",version:"ALL",hint:"Think of passive, neutral, and hostile mobs."},
  {text:"Name an item in Minecraft.",category:"item",edition:"all",version:"ALL",hint:"Tools, food, equipment, and other items count."},
  {text:"Name a Minecraft biome.",category:"biome",edition:"all",version:"ALL",hint:"Overworld, Nether, and End biomes count."},
  {text:"Name an enchantment in Minecraft.",category:"enchantment",edition:"all",version:"ALL",hint:"Any official enchantment counts."},
  {text:"Name a block found in the Overworld.",category:"block",edition:"all",version:"ALL",hint:"Think about caves, oceans, villages, and the surface."},
  {text:"Name a hostile or neutral mob.",category:"mob",edition:"all",version:"ALL",hint:"Any official hostile or neutral mob counts."},
  {text:"Name a placeable or usable Minecraft item.",category:"item",edition:"all",version:"ALL",hint:"Think beyond the basic tools."},
  {text:"Name a biome found outside the Overworld.",category:"biome",edition:"all",version:"ALL",hint:"The Nether and End each have their own biomes."},
  {text:"Name an enchantment that can go on equipment.",category:"enchantment",edition:"all",version:"ALL",hint:"Consider armor, tools, weapons, and books."},
  {text:"Name a block added in any Minecraft update.",category:"block",edition:"all",version:"ALL",hint:"Older and newer official versions count."},
  {text:"Name a passive or neutral mob.",category:"mob",edition:"all",version:"ALL",hint:"Farm animals are only the beginning."},
  {text:"Name a food or utility item.",category:"item",edition:"all",version:"ALL",hint:"Any official item in the game counts."},
  {text:"Name an Overworld biome.",category:"biome",edition:"all",version:"ALL",hint:"Consider caves, mountains, oceans, and forests."},
  {text:"Name a combat or movement enchantment.",category:"enchantment",edition:"all",version:"ALL",hint:"There are enchantments for more than swords."}
];

let state = loadState();
let currentQuestions = [];
let currentIndex = 0;
let currentAnswers = [];
let timerId = null;
let secondsLeft = 20;
let gameMode = "daily";
let gameStarted = false;
let answerResolving = false;
let answerLocked = false;
let timeExpired = false;
let advanceTimer = null;
let lookupController = null;
let turnToken = 0;

function loadState(){
  try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||defaultState()}catch{return defaultState()}
}
function defaultState(){return {knowledge:{},streak:0,lastDaily:null,best:0,history:{},username:"",sound:false}}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
function todayUTC(){return new Date().toISOString().slice(0,10)}
function hashString(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function seeded(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function shuffle(items,rng){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function versionText(v,q){return v==="ALL"?"ALL EDITIONS · ALL VERSIONS":"JAVA · "+v+(q&&q.introducedAfter?"+":"")}
function compareVersions(a,b){const aa=String(a).split(".").map(Number),bb=String(b).split(".").map(Number);for(let i=0;i<Math.max(aa.length,bb.length);i++){const x=aa[i]||0,y=bb[i]||0;if(x!==y)return x-y}return 0}
function isEligible(entry,q){if(entry.category!==q.category)return false;if(q.edition!=="all"&&!entry.editions.includes(q.edition))return false;if(q.version==="ALL")return true;if(q.exactIntro&&compareVersions(entry.intro,q.version)!==0)return false;if(q.introducedAfter&&compareVersions(entry.intro,q.version)<0)return false;if(!q.exactIntro&&!q.introducedAfter&&compareVersions(entry.intro,q.version)>0)return false;return !entry.removed||compareVersions(entry.removed,q.version)>=0}
function makeQuestions(mode="daily",offset=0){
  const day=new Date(Date.now()+offset*DAY_MS).toISOString().slice(0,10);
  const seedMode=mode==="past"?"daily":mode;
  const rng=seeded(hashString(day+"|minellion|"+seedMode));
  const bank=shuffle(questionBank,rng);
  const chosen=[];
  for(const q of bank){if(chosen.length===7)break;if(entries.filter(e=>isEligible(e,q)).length>=(q.introducedAfter?3:4))chosen.push(q)}
  return chosen.map((q,i)=>{const answers=shuffle(entries.filter(e=>isEligible(e,q)),rng);const rarest=answers.reduce((best,e)=>!best||e.rarity<best.rarity?e:best,null);return {...q,id:i,answers,oneInMinellionId:rarest?rarest.id:null}});
}
function rarityFor(entry,q){
  if(q.oneInMinellionId===entry.id)return 30;
  return Math.max(5,Math.min(25,Math.round(27-entry.rarity*0.5)));
}
function tierFor(score){if(score===30)return"ONE IN A MINELLION";if(score>=20)return"MYTHIC";if(score>=16)return"LEGENDARY";if(score>=12)return"RARE";if(score>=8)return"UNCOMMON";if(score>=5)return"BASIC";return"NOT FOUND"}
function layerAt(y){if(y<=-92)return"Nether Fortress";if(y<=-65)return"Nether";if(y<=-64)return"Bedrock";if(y<=-58)return"Diamond level";if(y<=-51)return"Ancient City";if(y<=-30)return"Redstone";if(y<=0)return"Deepslate";if(y<=16)return"Iron level";if(y<=41)return"Cave";if(y<=58)return"Stone";return"Grass"}
function yFromBlocks(blocks){return 64-blocks}
function showScreen(id){
  document.body.dataset.screen=id;
  ["home-screen","game-screen","results-screen"].forEach(x=>$("#"+x).classList.toggle("hidden",x!==id));
  const footer=$(".site-footer");
  if(footer)footer.classList.toggle("hidden",id!=="home-screen");
  const cookie=$("#cookie-banner");
  if(cookie){
    let showCookie=id==="home-screen";
    try{showCookie=showCookie&&localStorage.getItem("minellion-cookie-dismissed")!=="1"}catch{}
    cookie.classList.toggle("hidden",!showCookie);
  }
  window.scrollTo({top:0,behavior:"smooth"});
}
function openModal(title,html){$("#modal-title").textContent=title;$("#modal-content").innerHTML=html;$("#modal-backdrop").classList.remove("hidden")}
function closeModal(){$("#modal-backdrop").classList.add("hidden")}
function startGame(mode="daily",offset=0){
  clearInterval(timerId);clearTimeout(advanceTimer);turnToken++;
  if(lookupController)lookupController.abort();
  answerResolving=false;answerLocked=false;timeExpired=false;
  if(mode==="daily"&&state.history[todayUTC()]){alert("You have already completed today’s dig. Try Unlimited or Past Digs.");return}
  gameMode=mode;currentQuestions=makeQuestions(mode,offset);currentIndex=0;currentAnswers=[];gameStarted=true;
  $("#mode-chip").textContent=mode==="daily"?"TODAY'S DIG":mode==="past"?"PAST DIG":"UNLIMITED";
  renderDepth(0);showScreen("game-screen");renderQuestion();startTimer();$("#answer-input").focus();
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
  clearInterval(timerId);clearTimeout(advanceTimer);
  secondsLeft=20;timeExpired=false;answerResolving=false;answerLocked=false;updateTimer();
  timerId=setInterval(()=>{
    if(!gameStarted||answerLocked)return;
    secondsLeft=Math.max(0,secondsLeft-1);updateTimer();
    if(secondsLeft===0){clearInterval(timerId);timeExpired=true;submitAnswer(true)}
  },1000);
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
const wikiAnswerCache = new Map();

function wikiCategoryMatches(categories,category){
  const names=categories.map(c=>String(c.title||"").replace(/^Category:/,"").toLowerCase());
  if(category==="block")return names.some(n=>n==="blocks"||n.includes("block variants")||n.includes("block types"));
  if(category==="mob")return names.some(n=>n==="mobs"||n.includes("mob variants")||n.includes("hostile mobs")||n.includes("passive mobs")||n.includes("neutral mobs"));
  if(category==="item")return names.some(n=>n==="items"||n.includes("item variants")||n.includes("tools")||n.includes("weapons")||n.includes("food")||n.includes("armor")||n.includes("potions"));
  if(category==="biome")return names.some(n=>n==="biomes"||n.includes("biome variants"));
  if(category==="enchantment")return names.some(n=>n==="enchantments"||n.includes("enchantment"));
  return false;
}

async function wikiPageForTitle(title,signal){
  const params=new URLSearchParams({action:"query",format:"json",origin:"*",redirects:"1",prop:"categories",cllimit:"max",titles:title});
  const response=await fetch("https://minecraft.wiki/api.php?"+params.toString(),{signal,headers:{"Accept":"application/json"}});
  if(!response.ok)throw new Error("Wiki request failed");
  const data=await response.json();
  const pages=Object.values(data.query?.pages||{});
  const page=pages.find(p=>!p.missing);
  return page||null;
}

async function lookupWikiAnswer(raw,q){
  const key=q.category+"|"+normalize(raw);
  if(wikiAnswerCache.has(key))return wikiAnswerCache.get(key);
  const controller=new AbortController();lookupController=controller;
  const timeout=setTimeout(()=>controller.abort(),4500);
  try{
    let page=await wikiPageForTitle(raw,controller.signal);
    if(!page){
      const searchParams=new URLSearchParams({action:"query",format:"json",origin:"*",list:"search",srsearch:raw,srwhat:"title",srlimit:"5"});
      const searchResponse=await fetch("https://minecraft.wiki/api.php?"+searchParams.toString(),{signal:controller.signal,headers:{"Accept":"application/json"}});
      if(searchResponse.ok){
        const searchData=await searchResponse.json();
        const matches=searchData.query?.search||[];
        for(const match of matches){
          const candidate=await wikiPageForTitle(match.title,controller.signal);
          if(candidate&&wikiCategoryMatches(candidate.categories||[],q.category)){page=candidate;break}
        }
      }
    }
    if(!page||!wikiCategoryMatches(page.categories||[],q.category))return null;
    const name=String(page.title||raw).replace(/_/g," ");
    const result={id:"wiki-"+hashString(name.toLowerCase()),name,category:q.category,intro:"unknown",removed:0,editions:["java","bedrock"],slug:name.replace(/ /g,"_"),rarity:36,aliases:[raw],wiki:"https://minecraft.wiki/w/"+encodeURIComponent(name.replace(/ /g,"_"))};
    wikiAnswerCache.set(key,result);
    return result;
  }catch(error){
    return null;
  }finally{
    clearTimeout(timeout);
    if(lookupController===controller)lookupController=null;
  }
}

function completeAnswer(entry,raw,timeout){
  if(answerLocked||!gameStarted)return;
  answerResolving=false;answerLocked=true;clearInterval(timerId);
  const q=currentQuestions[currentIndex];
  const score=entry?rarityFor(entry,q):0;
  const record={prompt:q.text,answer:entry?entry.name:(raw||"No answer"),entry,score,tier:entry?tierFor(score):"NOT FOUND",timedOut:timeout&&!raw,version:q.version};
  currentAnswers.push(record);
  renderDepth(currentAnswers.reduce((sum,a)=>sum+a.score,0));
  if(entry){state.knowledge[entry.id]??={name:entry.name,category:entry.category,wiki:entry.wiki,firstSeen:todayUTC()};saveState()}
  $("#answer-feedback").textContent=entry?entry.name+" accepted · "+score+" blocks · "+record.tier:"No valid answer · 0 blocks";
  $("#answer-feedback").className="answer-feedback "+(entry?"success":"error");
  const input=$("#answer-input");input.disabled=true;
  const btn=$("#answer-form button");btn.disabled=false;btn.textContent="NEXT PROMPT →";btn.type="button";btn.onclick=()=>advanceQuestion();
  if(timeout)advanceTimer=setTimeout(advanceQuestion,900);
}

async function submitAnswer(timeout=false){
  if(!gameStarted||answerLocked||answerResolving)return;
  const requestToken=turnToken;
  const input=$("#answer-input");const raw=input.value.trim();const q=currentQuestions[currentIndex];
  if(!raw&&!timeout){$("#answer-feedback").textContent="Type an answer first.";$("#answer-feedback").className="answer-feedback error";input.focus();return}
  answerResolving=true;
  let entry=findAnswer(raw,q);
  if(!entry&&raw){
    $("#answer-feedback").textContent="Checking the Minecraft Wiki...";
    $("#answer-feedback").className="answer-feedback";
    input.disabled=true;$("#answer-form button").disabled=true;
    entry=await lookupWikiAnswer(raw,q);
  }
  if(requestToken!==turnToken||!gameStarted||answerLocked)return;
  if(!entry&&!timeout&&!timeExpired){
    answerResolving=false;input.disabled=false;$("#answer-form button").disabled=false;
    $("#answer-feedback").textContent="That name was not found in this prompt category. Try another answer.";
    $("#answer-feedback").className="answer-feedback error";input.focus();return;
  }
  completeAnswer(entry,raw,timeout||timeExpired);
}

function advanceQuestion(){
  if(!answerLocked||!gameStarted)return;
  clearTimeout(advanceTimer);turnToken++;answerLocked=false;answerResolving=false;timeExpired=false;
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
  const y=yFromBlocks(blocks);
  $("#depth-number").textContent="Y: "+y;
  $("#blocks-count").textContent=blocks;
  $("#layer-name").textContent=layerAt(y);
  $("#depth-world").textContent=y<=-65?"THE NETHER":"THE OVERWORLD";
  $("#inventory-count").textContent=blocks+" BLOCKS COLLECTED";
  const depthProgress=Math.min(1,Math.max(0,blocks/128));
  const playerTop=8+depthProgress*78;
  const player=$(".shaft-player"),line=$(".shaft-depth-line"),marker=$(".shaft-marker");
  if(player)player.style.top=playerTop+"%";
  if(line)line.style.top=(playerTop+5)+"%";
  if(marker){marker.style.top=(playerTop+8)+"%";marker.textContent="YOU ARE HERE · Y "+y;}
  const counts=Array.from({length:5},(_,i)=>Math.min(64,Math.max(0,blocks-i*64)));
  const slots=[...$("#hotbar").children];
  slots.slice(0,5).forEach((slot,i)=>{const small=slot.querySelector("small");if(small)small.textContent=counts[i]||0});
}
function modalContent(type){
  if(type==="menu")return '<div class="menu-grid"><button data-open="modes"><strong>Game modes</strong><small>Daily, Unlimited and Past digs</small></button><button data-open="how"><strong>How to play</strong><small>Learn the rules of the daily dig</small></button><button data-open="book"><strong>Knowledge Book</strong><small>Review answers you have found</small></button><button data-open="account"><strong>Account</strong><small>Your local player profile</small></button><button data-open="friends"><strong>Friends</strong><small>Friend features are not connected</small></button><button data-open="league"><strong>Weekly league</strong><small>View local progress</small></button><button data-open="settings"><strong>Settings</strong><small>Sound preference and saved progress</small></button><button data-open="about"><strong>About</strong><small>Project details and privacy</small></button></div>';
  if(type==="history")return '<h3>About the original game</h3><p>The original Minellion was made by Hydro and launched on 7 November 2026. This is an independent fan-made recreation. It does not share the original game history, player records, answer statistics, accounts, or multiplayer rooms.</p><p>Your local daily history is saved only in this browser.</p>';
  if(type==="how")return '<h3>Seven prompts. One daily dig.</h3><p>Everyone receives the same seven Minecraft prompts each day. You have 20 seconds to enter a valid answer for each one.</p><p>The fewer players who name the same thing, the deeper that answer should dig. Think niche, but make sure your answer is real and fits the prompt.</p><h3>How digging works</h3><p>You start at Y 64. Every block earned moves you one level down. Bedrock is at Y -64, and the Nether lies below.</p><h3>What counts?</h3><p>Official Minecraft blocks, mobs, items, biomes, and enchantments count across Java, Bedrock, Education, China, snapshots, and older versions. Material and colour variants can be entered by their full names.</p><p>The game checks its built-in reference list first. If it cannot find your answer, it checks the Minecraft Wiki for a page in the right category. Wiki checks need an internet connection.</p><p class="wiki-note">The original uses shared player answer data to calculate rarity. This recreation uses a local estimate and cannot reproduce the original live percentages.</p>';
  if(type==="scoring")return '<h3>How many blocks an answer digs</h3><p>The original sets answer values from how often players name each answer. This version estimates values from its reference list. Each prompt has one special rarest built-in answer worth 30 blocks. Wiki-only answers are accepted with a basic estimated value.</p><ul><li>Basic: 5–7 blocks</li><li>Uncommon: 8–11 blocks</li><li>Rare: 12–15 blocks</li><li>Legendary: 16–19 blocks</li><li>Mythic: 20–25 blocks</li><li>One in a Minellion: 30 blocks</li></ul><p>Every block dug moves you down one Y level. You start at Y 64. Bedrock is at Y -64.</p>';
  if(type==="modes")return '<div class="mode-list"><button class="mode-option" data-mode="daily"><span class="mode-icon pickaxe-symbol" aria-hidden="true"></span><span><b>Today\'s Dig</b><small>Seven daily prompts. Your daily attempt.</small></span></button><button class="mode-option" type="button" disabled><span class="mode-icon party-symbol" aria-hidden="true">2</span><span><b>Potato Party</b><small>Multiplayer rooms are not connected in this version.</small></span></button><button class="mode-option" data-mode="unlimited"><span class="mode-icon">∞</span><span><b>Unlimited</b><small>Play another seven-prompt challenge.</small></span></button><button class="mode-option" data-mode="past"><span class="mode-icon">◷</span><span><b>Past Digs</b><small>Replay an earlier daily challenge.</small></span></button></div><p class="wiki-note">Unlimited and Past Digs are local practice modes. Shared player scores and the original archive are not connected.</p>';
  if(type==="book"){const vals=Object.values(state.knowledge);if(!vals.length)return '<div class="empty-state">Your Knowledge Book is empty.<br>Valid answers you discover will appear here.</div>';return '<div class="book-list">'+vals.map(e=>'<div class="book-entry"><b>'+escapeHtml(e.name)+'</b><small>'+escapeHtml(e.category)+' · <a class="wiki-link" href="'+e.wiki+'" target="_blank" rel="noreferrer">Wiki ↗</a></small><small>First found: '+e.firstSeen+'</small></div>').join("")+'</div>'}
  if(type==="settings")return '<div class="setting-row"><label for="sound-setting">Sound effects</label><input id="sound-setting" type="checkbox" '+(state.sound?"checked":"")+'></div><div class="setting-row"><label>Daily reset</label><strong>00:00 UTC</strong></div><div class="setting-row"><label>Saved best score</label><strong>'+state.best+' blocks</strong></div><button class="secondary-button modal-action" id="clear-progress">Reset local progress</button><p class="wiki-note">Progress is saved in this browser only. Clearing site data will also clear it.</p>';
  if(type==="account")return '<div class="account-overview"><div class="account-profile-head"><div class="account-skin-preview"><span>?</span></div><div><b>YOUR MINER</b><small>Local player profile</small><small>Progress saved in this browser</small></div></div><div class="account-section"><label for="player-name">YOUR NAME</label><input class="text-field" id="player-name" maxlength="16" placeholder="3–16 letters, numbers or underscores" value="'+escapeHtml(state.username||"")+'"><button class="primary-button" id="save-name">Save name</button></div><div class="account-menu-list"><div class="account-menu-row"><div><b>Knowledge Book</b><small>Every valid block, item, mob, biome, or enchantment you discover.</small></div><button type="button" data-open="book">Open</button></div><div class="account-menu-row"><div><b>Your helmet</b><small>Daily streak helmets stay saved on this device.</small></div><span class="account-chip">LOCAL</span></div><div class="account-menu-row"><div><b>Sign in and sync</b><small>Google sign-in and cross-device progress need an online account service.</small></div><span class="account-chip unavailable">NOT CONNECTED</span></div></div><p class="wiki-note">Friends, synced streaks, skin previews, and account management are not active in this version.</p>';
  if(type==="friends")return '<div class="empty-state">Friends and shared leaderboards need an online account backend.<br>This local version does not invent other players or fake live rankings.</div>';
  if(type==="league")return '<h3>Your weekly progress</h3><p>Best local dig: <b>'+state.best+' blocks</b></p><p>Current streak: <b>'+state.streak+' day(s)</b></p><div class="empty-state">Shared Wood-to-Netherite leagues require server-side player data and are not connected yet.</div>';
  if(type==="about")return '<p>Minellion is a Minecraft trivia digging game concept. This is an independent fan-made recreation for learning and play.</p><p>It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.</p><p>For factual Minecraft references, this build links accepted answers to the <a href="https://minecraft.wiki/" target="_blank" rel="noreferrer">Minecraft Wiki</a>.</p>';
  return '<p>More information coming soon.</p>';
}
function bindModalActions(type){
  if(type==="modes")document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{closeModal();startGame(b.dataset.mode,b.dataset.mode==="past"?-1:0)}));
  if(type==="settings"){const el=$("#sound-setting");if(el)el.addEventListener("change",e=>{state.sound=e.target.checked;saveState();renderSoundControl()});const clear=$("#clear-progress");if(clear)clear.addEventListener("click",()=>{if(confirm("Reset this browser's Minellion progress?")){state=defaultState();saveState();closeModal()}})}
  if(type==="account"){const save=$("#save-name");if(save)save.addEventListener("click",()=>{const name=$("#player-name").value.trim();if(!/^[A-Za-z0-9_]{3,16}$/.test(name)){alert("Use 3 to 16 letters, numbers or underscores.");return}state.username=name;saveState();closeModal();const avatar=document.querySelector(".account-link");if(avatar){avatar.title=name;avatar.setAttribute("aria-label","Account for "+name)}})}
}
document.addEventListener("click",e=>{const trigger=e.target.closest("[data-open]");if(trigger){const type=trigger.dataset.open;const titles={menu:"Menu",how:"How to play",scoring:"Scoring",modes:"Game modes",book:"Knowledge Book",settings:"Settings",account:"Account",friends:"Friends",league:"Weekly league",history:"History",about:"About Minellion"};openModal(titles[type]||"Minellion",modalContent(type));bindModalActions(type)}});
function renderSoundControl(){
  const button=$("#sound-toggle");
  if(!button)return;
  button.classList.toggle("sound-on",!!state.sound);
  button.classList.toggle("sound-off",!state.sound);
  button.title=state.sound?"Sound preference on":"Sound preference off";
  button.setAttribute("aria-label",button.title);
}
$("#sound-toggle").addEventListener("click",()=>{
  state.sound=!state.sound;
  saveState();
  renderSoundControl();
});
$("#cookie-ok").addEventListener("click",()=>{
  try{localStorage.setItem("minellion-cookie-dismissed","1")}catch{}
  $("#cookie-banner").classList.add("hidden");
});
$("#close-modal").addEventListener("click",closeModal);
$("#modal-backdrop").addEventListener("click",e=>{if(e.target.id==="modal-backdrop")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
$("#start-daily").addEventListener("click",()=>startGame("daily"));
$("#leave-game").addEventListener("click",()=>{if(confirm("Leave this dig? Your current answers will not be saved.")){clearInterval(timerId);clearTimeout(advanceTimer);if(lookupController)lookupController.abort();turnToken++;answerResolving=false;answerLocked=false;gameStarted=false;showScreen("home-screen")}});
$("#answer-form").addEventListener("submit",e=>{e.preventDefault();submitAnswer(false)});
$("#play-again").addEventListener("click",()=>startGame("unlimited"));
$("#return-home").addEventListener("click",()=>showScreen("home-screen"));
$("#copy-result").addEventListener("click",async()=>{const total=currentAnswers.reduce((s,a)=>s+a.score,0);const text="My Minellion dig: "+total+" blocks, Y "+yFromBlocks(total)+". "+currentAnswers.map((a,i)=>(i+1)+". "+a.answer+" (+"+a.score+")").join("\n");try{await navigator.clipboard.writeText(text);$("#copy-result").textContent="Copied!"}catch{$("#copy-result").textContent="Copy unavailable"}});
$("#share-result").addEventListener("click",async()=>{const total=currentAnswers.reduce((s,a)=>s+a.score,0);const data={title:"My Minellion dig",text:"I dug "+total+" blocks in Minellion! Can you dig deeper?",url:location.href};if(navigator.share){try{await navigator.share(data)}catch{}}else{await navigator.clipboard.writeText(data.text+" "+data.url);$("#share-result").textContent="Copied!"}});
const gameLaunchUtc=Date.UTC(2026,10,7);
$("#day-count").textContent=Math.max(1,Math.floor((Date.now()-gameLaunchUtc)/DAY_MS)+1);
renderSoundControl();
try{if(localStorage.getItem("minellion-cookie-dismissed")==="1")$("#cookie-banner").classList.add("hidden")}catch{}
renderDepth(0);

