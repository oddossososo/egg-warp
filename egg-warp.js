
// ==UserScript==
// @name         Egg Warp - Easy Mode
// @namespace    https://github.com/oddossososo/egg-warp
// @version      1.0.2
// @description  A friendly tool to view, change and back up this page's saved game data.
// @match        https://www.timestables.com/3x3-eggs.html*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(() => {
  "use strict";
  if (window.top !== window.self || document.getElementById("egg-warp-panel")) return;

  const host = document.createElement("div");
  host.id = "egg-warp-panel";
  host.style.cssText = "all:initial;display:block;position:fixed;z-index:2147483647;right:16px;top:16px;pointer-events:auto;";
  document.documentElement.append(host);
  const root = host.attachShadow({mode:"open"});
  root.innerHTML = `
  <style>
  :host{display:block!important;pointer-events:auto!important} *{box-sizing:border-box} button,input,textarea,select{pointer-events:auto!important} .panel{width:min(760px,calc(100vw - 24px));height:min(690px,calc(100vh - 32px));display:flex;flex-direction:column;background:#10121b;color:#edf0fa;border:1px solid #624b91;border-radius:15px;box-shadow:0 18px 70px #000b;font:13px/1.45 system-ui,sans-serif;overflow:hidden}
  header{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(110deg,#2c1d49,#171a2b);cursor:move;user-select:none}.brand{font-weight:850;font-size:15px}.sub,.muted,small{color:#a6aabd}.grow{flex:1}
  button{font:inherit;color:inherit;background:#25283a;border:1px solid #41445c;border-radius:8px;padding:8px 10px;cursor:pointer}button:hover{background:#37304e;border-color:#8b70c3}button.primary{background:#6744ad;border-color:#9572d6}button.danger{background:#542b3a;border-color:#87475d}
  nav{display:flex;gap:6px;padding:9px;background:#151724;border-bottom:1px solid #303347;overflow:auto}nav button{white-space:nowrap;font-size:12px}nav button.active{background:#6243a5}
  main{flex:1;min-height:0;overflow:auto;padding:14px}.view{display:none}.view.active{display:block}h2{font-size:17px;margin:0 0 10px}h3{font-size:13px;color:#d0bdf8;margin:0 0 8px}p{color:#b7bbca;margin:6px 0 12px}
  .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:12px 0}.card,.stat{background:#191d2b;border:1px solid #34384d;border-radius:10px;padding:12px;min-width:0}.stat span{font-size:11px;color:#a9aec0}.stat strong{display:block;font-size:22px;margin-top:3px}
  .row,.tools{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin:9px 0}.split{display:grid;grid-template-columns:minmax(170px,.8fr) minmax(0,1.5fr);gap:12px}
  input,textarea,select{width:100%;font:inherit;color:#f0f1f8;background:#0c0f18;border:1px solid #3a3e53;border-radius:8px;padding:9px}textarea{min-height:220px;resize:vertical;font:12px/1.5 ui-monospace,monospace}
  .list{max-height:420px;overflow:auto;border:1px solid #30364c;border-radius:9px;margin-top:8px}.key{display:block;width:100%;text-align:left;border:0;border-radius:0;background:transparent;border-bottom:1px solid #292e40;overflow-wrap:anywhere}.key.sel{background:#30254b}
  .notice{padding:10px;border-radius:9px;background:#29233d;border:1px solid #514071;color:#d8cafa;margin:10px 0}.warn{background:#38252b;border-color:#70414c;color:#ffd8df}.foot{padding:8px 12px;border-top:1px solid #303347;color:#9ca2b5;font-size:10px}.hidden{display:none!important}
  @media(max-width:600px){.grid{grid-template-columns:repeat(2,1fr)}.split{grid-template-columns:1fr}.list{max-height:180px}}
  </style>
  <section class="panel">
    <header id="drag"><div><div class="brand">🥚 EGG WARP <span class="muted">EASY MODE</span></div><div class="sub">A simple helper for your game saves</div></div><span class="grow"></span><button id="min">−</button><button id="close">×</button></header>
    <nav><button class="active" data-tab="home">🏠 Home</button><button data-tab="browse">🔎 Saved data</button><button data-tab="json">🛠️ Advanced editor</button><button data-tab="backup">💾 Backups</button><button data-tab="op">⚡ World 2 OP</button><button data-tab="settings">⚙️ Sounds</button></nav>
    <main id="body">
      <section class="view active" data-view="home"><h2>Welcome to Egg Warp! 🥚</h2><p>Look at the game information saved by TimesTables in this browser. Egg Warp only works on this TimesTables page.</p>
        <div class="grid"><div class="stat"><span>Saved items</span><strong id="count">0</strong></div><div class="stat"><span>Space used</span><strong id="size">0 B</strong></div><div class="stat"><span>Picked item</span><strong id="chosen">—</strong></div></div>
        <div class="card"><h3>Quick buttons</h3><div class="tools"><button class="primary" data-go="browse">See saved data</button><button data-action="export">Save a backup</button><button data-action="refresh">Update list</button></div><div id="summary" class="muted">Loading…</div></div>
        <div class="notice">⭐ Tip: Save a backup before changing or removing anything. A backup is like a spare copy in case you make a mistake.</div>
      </section>
      <section class="view" data-view="browse"><h2>🔎 Saved game data</h2><p>Choose a saved item on the left to look at it. Changing or removing items can affect your game, so make a backup first.</p><div class="split"><div><input id="search" placeholder="Find saved items…"><div class="tools"><button data-action="refresh">Refresh</button><button data-action="new">Add an item</button></div><div class="list" id="keys"></div></div>
        <div><h3 id="keytitle">Pick an item</h3><p id="meta" class="muted">Choose an item to see its saved information.</p><textarea id="value" disabled placeholder="Saved information appears here…"></textarea><div class="tools"><button class="primary" id="savevalue" data-action="savevalue" disabled>Save changes</button><button class="danger" id="delkey" data-action="delete" disabled>Remove item</button><button id="copy" data-action="copy" disabled>Copy text</button></div></div></div>
      </section>
      <section class="view" data-view="json"><h2>🛠️ Advanced editor</h2><p>Grown-up / expert area! This uses a format called JSON. If you do not know what to edit, go back to Saved data.</p><label>Pick saved item</label><select id="pick"><option value="">Choose a key…</option></select><div class="tools"><button data-action="load">Open item</button><button data-action="format">Neaten text</button><button data-action="validate">Check text</button></div><textarea id="json" spellcheck="false" placeholder='{"example":true}'></textarea><div class="row"><span id="jsonstatus" class="muted">Nothing opened yet.</span><span class="grow"></span><button class="primary" data-action="savejson">Save changes</button></div></section>
      <section class="view" data-view="backup"><h2>💾 Backups</h2><p>A backup is a spare copy of your saved game data.</p><div class="card"><h3>Make a backup</h3><p>Save a copy of all the game data Egg Warp can see to your device.</p><button class="primary" data-action="export">Download backup</button></div><div class="card" style="margin-top:12px"><h3>Use a backup</h3><p>Choose a backup file to bring saved items back. If an item has the same name, the backup will replace it.</p><input id="file" type="file" accept=".json,application/json"><div class="tools"><button data-action="import">Put backup</button></div></div><div class="notice warn">⚠️ Be careful: using a backup changes your saved game data straight away. Ask a grown-up if you are unsure.</div></section>
      <section class="view" data-view="op"><h2>⚡ World 2 OP tools</h2><p>These tools edit the real save fields found in your browser. Make a backup first. Changes may be overwritten if the game syncs a server save.</p>
        <div class="grid"><div class="stat"><span>World 2 pets</span><strong id="opPets">—</strong></div><div class="stat"><span>Growing eggs</span><strong id="opGrowing">—</strong></div><div class="stat"><span>Secured eggs</span><strong id="opSecured">—</strong></div></div>
        <div class="card"><h3>🥚 Egg size editor</h3><p>Set the size multiplier on every growing and secured World 2 egg.</p><label>Egg size multiplier</label><input id="eggSize" type="number" min="0.1" max="100000" step="0.1" value="1000"><div class="tools"><button class="primary" data-action="maxeggs">Apply to all World 2 eggs</button></div></div>
        <div class="card" style="margin-top:10px"><h3>🐾 Pet size editor</h3><p>Set the pet scale and size factor arrays for all World 2 pets.</p><label>Pet size factor</label><input id="petSize" type="number" min="0.1" max="1000" step="0.1" value="10"><div class="tools"><button class="primary" data-action="maxpets">Apply to all World 2 pets</button></div></div>
        <div class="card" style="margin-top:10px"><h3>💰 World 2 economy</h3><p>Set offline coins and income rate in the World 2 save.</p><label>Offline coins</label><input id="w2Coins" type="text" value="1e30"><label>Income rate</label><input id="w2Income" type="text" value="1e25"><div class="tools"><button class="primary" data-action="economy">Apply economy values</button></div></div>
        <div class="card" style="margin-top:10px"><h3>⏱️ Timed multiplier buff</h3><p>This uses the game's local daily-reward multiplier fields. It is not an admin permission and only works if the game honors these local save fields.</p><label>Buff duration (minutes)</label><input id="buffMinutes" type="number" min="1" max="10080" value="60"><label>Coin / reward multiplier</label><input id="buffValue" type="number" min="1" max="1000000000" value="2500"><div class="tools"><button class="primary" data-action="buffstart">Activate timed buff</button><button data-action="buffstop">End buff now</button></div><div id="buffStatus" class="notice">No active Egg Warp timer.</div></div>
        <div class="notice warn">⚠️ Egg Warp cannot grant genuine server-side admin rights. The timed buff only edits local daily multiplier fields; the game may reject or replace them.</div>
      </section>
      <section class="view" data-view="settings"><h2>⚙️ Sounds & settings</h2><div class="card"><h3>Button sounds 🔊</h3><p>Turn the little sounds on or off and choose how loud they are.</p><label><input id="sound" type="checkbox" checked style="width:auto"> Play sounds</label><label>Volume</label><input id="volume" type="range" min="0" max="100" value="25"><div class="tools"><button data-action="test">Try the sound</button></div></div><div class="card" style="margin-top:12px"><h3>Egg Warp window</h3><div class="tools"><button data-action="refresh">Update saved data</button><button data-action="position">Move window back</button></div></div><div class="notice">🔒 Your saved data stays in this browser on this device. Egg Warp does not send it to a server.</div></section>
    </main><footer class="foot" id="status">Ready · Local-only</footer>
  </section>`;

  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  let selected = null, audio, sound = true, volume = .25, drag = null;
  const allKeys = () => Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)).filter(Boolean).sort();
  const raw = k => localStorage.getItem(k);
  const parsed = s => {try{return {ok:true,value:JSON.parse(s)}}catch(e){return {ok:false,error:e}}};
  const status = (s,bad=false) => {$("#status").textContent=s;$("#status").style.color=bad?"#ff9eae":"#a9e2c0"};
  const fmtSize = n => n<1024?n+" B":n<1048576?(n/1024).toFixed(1)+" KB":(n/1048576).toFixed(2)+" MB";
  function beep(type="click"){
    if(!sound||!volume)return;
    try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;audio ||= new C();if(audio.state==="suspended")audio.resume();
      const p={click:[520,.045,"sine"],tab:[680,.07,"triangle"],save:[820,.11,"sine"],error:[170,.16,"square"],delete:[260,.12,"sawtooth"],success:[990,.14,"triangle"]}[type]||[520,.05,"sine"];
      const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.type=p[2];o.frequency.setValueAtTime(p[0],t);g.gain.setValueAtTime(volume*.16,t);g.gain.exponentialRampToValueAtTime(.0001,t+p[1]);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+p[1]);
    }catch(_){}
  }
  function updateOP(){try{const s=JSON.parse(raw("stealAnEggWorld2ProgressV1")||"null");$("#opPets").textContent=s?(s.pets||[]).length:"—";$("#opGrowing").textContent=s?(s.growingEggs||[]).length:"—";$("#opSecured").textContent=s?(s.securedEggs||[]).length:"—"}catch(_){}} 
  function updateBuff(){const a=parsed(raw("eggWarpBuffActiveV1")||"");const el=$("#buffStatus");if(!el)return;if(!a.ok||!a.value.expiresAt){el.textContent="No active Egg Warp timer.";return}const left=a.value.expiresAt-Date.now();if(left<=0){const b=parsed(raw("eggWarpBuffBackupV1")||"");if(b.ok&&b.value.daily)localStorage.setItem("stealAnEggDailyRewardsV2",JSON.stringify(b.value.daily));localStorage.removeItem("eggWarpBuffActiveV1");localStorage.removeItem("eggWarpBuffBackupV1");el.textContent="Buff expired; previous daily reward values restored.";return}const mins=Math.floor(left/60000),secs=Math.floor(left%60000/1000);el.textContent="Active · "+a.value.value+"x · "+mins+"m "+secs+"s remaining";}
  function refresh(){
    const ks=allKeys(),total=ks.reduce((n,k)=>n+k.length+(raw(k)||"").length,0);
    $("#count").textContent=ks.length;$("#size").textContent=fmtSize(total*2);$("#chosen").textContent=selected?"1":"—";
    $("#summary").textContent=ks.length?ks.slice(0,14).join(" · ")+(ks.length>14?" · …":""):"No saved items found yet. Try pressing Update list.";
    const list=$("#keys");list.replaceChildren();const q=$("#search").value.toLowerCase();
    ks.filter(k=>k.toLowerCase().includes(q)).forEach(k=>{const b=document.createElement("button");b.className="key"+(k===selected?" sel":"");b.textContent=k+"  ·  "+fmtSize((raw(k)||"").length*2);b.onclick=()=>select(k);list.append(b)});
    const pick=$("#pick"),old=pick.value;pick.replaceChildren(new Option("Choose a key…",""));ks.forEach(k=>pick.add(new Option(k,k)));if(ks.includes(old))pick.value=old;
    if(selected&&!ks.includes(selected))selected=null;if(selected)showSelected();
  }
  function select(k){selected=k;$("#pick").value=k;showSelected();refresh();beep()}
  function showSelected(){const v=raw(selected);$("#keytitle").textContent=selected||"Choose a key";$("#meta").textContent=v===null?"Key missing":fmtSize(v.length*2)+" · "+v.length+" characters · "+(parsed(v).ok?"JSON":"text");$("#value").value=v??"";$("#value").disabled=v===null;["savevalue","delkey","copy"].forEach(id=>$("#"+id).disabled=v===null)}
  function tab(name){$$("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));$$("[data-view]").forEach(v=>v.classList.toggle("active",v.dataset.view===name));beep("tab")}
  function exportData(){const data={};allKeys().forEach(k=>data[k]=raw(k));const obj={format:"egg-warp-backup",version:1,origin:location.origin,exportedAt:new Date().toISOString(),data};const url=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="egg-warp-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(url);status("Backup downloaded");beep("success")}
  async function act(action){
    try{
      switch(action){
        case "refresh":refresh();status("Storage refreshed");beep();break;
        case "new":{const k=prompt("What should the new item's name be?");if(k===null)break;if(!k.trim())throw Error("Please type a name first.");if(raw(k)!==null&&!confirm("That item already exists. Replace it with an empty one?"))break;localStorage.setItem(k,"");select(k);tab("browse");status("Created "+k);beep("success");break}
        case "savevalue":if(!selected)throw Error("Pick an item first.");localStorage.setItem(selected,$("#value").value);refresh();showSelected();status("Saved "+selected);beep("save");break;
        case "delete":if(!selected)throw Error("Choose a key first.");if(!confirm("Remove this saved item forever: "+selected+"? This could affect your game."))break;localStorage.removeItem(selected);selected=null;refresh();showSelected();status("Item removed");beep("delete");break;
        case "copy":await navigator.clipboard.writeText(raw(selected)||"");status("Copied value");beep("success");break;
        case "load":{const k=$("#pick").value;if(!k)throw Error("Pick an item first.");const p=parsed(raw(k));if(!p.ok)throw Error("This item uses a format the simple editor cannot open. Try Saved data instead.");$("#json").value=JSON.stringify(p.value,null,2);$("#jsonstatus").textContent="Loaded "+k;beep();break}
        case "validate":case "format":{const p=parsed($("#json").value);if(!p.ok)throw p.error;if(action==="format")$("#json").value=JSON.stringify(p.value,null,2);$("#jsonstatus").textContent="Looks good! ✓";beep("success");break}
        case "savejson":{const k=$("#pick").value;if(!k)throw Error("Choose a key.");const p=parsed($("#json").value);if(!p.ok)throw p.error;localStorage.setItem(k,JSON.stringify(p.value));selected=k;refresh();tab("browse");status("Saved JSON to "+k);beep("save");break}
        case "export":exportData();break;
        case "import":{const f=$("#file").files[0];if(!f)throw Error("Choose a backup file.");const obj=JSON.parse(await f.text()),data=obj.data||obj;if(!data||typeof data!=="object"||Array.isArray(data))throw Error("Egg Warp could not understand this backup file.");const entries=Object.entries(data);if(!entries.length||entries.some(([k,v])=>typeof v!=="string"))throw Error("This backup does not look right. No changes were made.");if(!confirm("Import "+entries.length+" saved items back? Items with the same names will be replaced."))break;entries.forEach(([k,v])=>localStorage.setItem(k,v));refresh();status("Restored "+entries.length+" keys");beep("success");break}
        case "maxeggs":{const s=JSON.parse(raw("stealAnEggWorld2ProgressV1")||"null");if(!s)throw Error("World 2 save not found.");const n=Number($("#eggSize").value);if(!Number.isFinite(n)||n<=0)throw Error("Enter a valid egg size.");localStorage.setItem("world2_backup_before_egg_warp",JSON.stringify(s));[...(s.growingEggs||[]),...(s.securedEggs||[])].forEach(e=>e.sizeMultiplier=n);localStorage.setItem("stealAnEggWorld2ProgressV1",JSON.stringify(s));updateOP();status("Updated "+((s.growingEggs||[]).length+(s.securedEggs||[]).length)+" World 2 eggs");beep("success");break}
        case "maxpets":{const s=JSON.parse(raw("stealAnEggWorld2ProgressV1")||"null");if(!s)throw Error("World 2 save not found.");const n=Number($("#petSize").value);if(!Number.isFinite(n)||n<=0)throw Error("Enter a valid pet size.");localStorage.setItem("world2_backup_before_egg_warp",JSON.stringify(s));s.petScales=(s.pets||[]).map(()=>n);s.petSizeFactors=(s.pets||[]).map(()=>n);localStorage.setItem("stealAnEggWorld2ProgressV1",JSON.stringify(s));updateOP();status("Updated "+s.pets.length+" World 2 pets");beep("success");break}
        case "economy":{const s=JSON.parse(raw("stealAnEggWorld2ProgressV1")||"null");if(!s)throw Error("World 2 save not found.");const coins=Number($("#w2Coins").value),income=Number($("#w2Income").value);if(!Number.isFinite(coins)||!Number.isFinite(income)||coins<0||income<0)throw Error("Enter valid non-negative numbers (scientific notation is allowed).");localStorage.setItem("world2_backup_before_egg_warp",JSON.stringify(s));s.offlineCoins=coins;s.lastIncomeRate=income;s.lastActiveAt=Date.now();localStorage.setItem("stealAnEggWorld2ProgressV1",JSON.stringify(s));status("Updated World 2 economy");beep("success");break}
        case "buffstart":{const minutes=Number($("#buffMinutes").value),value=Number($("#buffValue").value);if(!Number.isFinite(minutes)||minutes<1||minutes>10080||!Number.isFinite(value)||value<1)throw Error("Choose a duration from 1 to 10080 minutes and a multiplier of at least 1.");const k="stealAnEggDailyRewardsV2",d=JSON.parse(raw(k)||"{}");localStorage.setItem("eggWarpBuffBackupV1",JSON.stringify({daily:d,expiresAt:Date.now()+minutes*60000}));d.dailyMultiplierValue=value;d.dailyTrophyMultiplierValue=value;d.dailyMultiplierUntil=Math.floor((Date.now()+minutes*60000)/1000)*1000;d.dailyTrophyMultiplierUntil=d.dailyMultiplierUntil;localStorage.setItem(k,JSON.stringify(d));localStorage.setItem("eggWarpBuffActiveV1",JSON.stringify({expiresAt:Date.now()+minutes*60000,value}));updateBuff();status("Timed local multiplier activated");beep("success");break}
        case "buffstop":{const b=parsed(raw("eggWarpBuffBackupV1")||"");if(b.ok&&b.value.daily)localStorage.setItem("stealAnEggDailyRewardsV2",JSON.stringify(b.value.daily));localStorage.removeItem("eggWarpBuffActiveV1");localStorage.removeItem("eggWarpBuffBackupV1");updateBuff();status("Timed buff ended / previous reward data restored");beep("success");break}
        case "test":beep("success");status("Sound test");break;
        case "position":host.style.left="auto";host.style.right="16px";host.style.top="16px";status("Position reset");beep();break;
      }
    }catch(e){status(e.message||String(e),true);$("#jsonstatus").textContent=e.message||String(e);beep("error");alert(e.message||String(e))}
  }
  root.addEventListener("click", e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(b.dataset.tab)tab(b.dataset.tab);else if(b.dataset.go)tab(b.dataset.go);else if(b.dataset.action)act(b.dataset.action);});
  $("#search").addEventListener("input",refresh);
  $("#sound").onchange=e=>{sound=e.target.checked;if(sound)beep("success")};
  $("#volume").oninput=e=>volume=Number(e.target.value)/100;
  $("#min").onclick=()=>{$("#body").classList.toggle("hidden");$("nav").classList.toggle("hidden");$(".panel").style.height=$("#body").classList.contains("hidden")?"auto":"";beep()};
  $("#close").onclick=()=>{beep();host.remove()};
  $("#drag").addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;const r=host.getBoundingClientRect();drag={x:e.clientX-r.left,y:e.clientY-r.top};$("#drag").setPointerCapture(e.pointerId)});
  $("#drag").addEventListener("pointermove",e=>{if(!drag)return;host.style.left=Math.max(0,e.clientX-drag.x)+"px";host.style.top=Math.max(0,e.clientY-drag.y)+"px";host.style.right="auto"});
  $("#drag").addEventListener("pointerup",()=>drag=null);$("#drag").addEventListener("pointercancel",()=>drag=null);
  updateOP();updateBuff();setInterval(updateBuff,1000);
  refresh();status("Connected to "+location.hostname);
})();
