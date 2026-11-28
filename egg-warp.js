
// ==UserScript==
// @name         Egg Warp - Easy Mode
// @namespace    https://github.com/oddossososo/egg-warp
// @version      1.5.0
// @description  A simple helper with separate tabs for each tool.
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
  .tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:12px 0}.tile{background:#202438;border:1px solid #3a4055;border-radius:10px;padding:12px}.tile strong{display:block;font-size:21px}.tile span{font-size:11px;color:#aeb4c7}.actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.table{width:100%;border-collapse:collapse}.table td,.table th{text-align:left;padding:8px;border-bottom:1px solid #34384d}.panel.lightmode{background:#f5f2fb;color:#222}.panel.lightmode .card,.panel.lightmode .stat{background:#fff;color:#222}.panel.lightmode input,.panel.lightmode textarea,.panel.lightmode select{background:#fff;color:#222}
  .panel.minimized{display:none!important}.restore-launcher{width:50px;height:50px;padding:0;border-radius:14px;background:linear-gradient(145deg,#6744ad,#2c1d49);border:2px solid #b89aef;box-shadow:0 8px 28px #0009;font-size:25px;display:flex;align-items:center;justify-content:center;cursor:pointer}.restore-launcher.hidden{display:none!important}
  .notice{padding:10px;border-radius:9px;background:#29233d;border:1px solid #514071;color:#d8cafa;margin:10px 0}.warn{background:#38252b;border-color:#70414c;color:#ffd8df}.foot{padding:8px 12px;border-top:1px solid #303347;color:#9ca2b5;font-size:10px}.hidden{display:none!important}
  @media(max-width:600px){.grid{grid-template-columns:repeat(2,1fr)}.split{grid-template-columns:1fr}.list{max-height:180px}}
  </style>
  <section class="panel">
    <header id="drag"><div><div class="brand">🥚 EGG WARP <span class="muted">EASY MODE</span></div><div class="sub">A simple helper for your game saves</div></div><span class="grow"></span><button id="min">−</button><button id="close">×</button></header>
    <nav><button class="active" data-tab="home">🏠 Home</button><button data-tab="daily">🎁 Daily rewards</button><button data-tab="eggs">🥚 Eggs</button><button data-tab="pets">🐾 Pets</button><button data-tab="economy">💰 Economy</button><button data-tab="achievements">🏆 Achievements</button><button data-tab="compare">🔎 Compare</button><button data-tab="presets">✨ Presets</button><button data-tab="tools">🧰 Tools</button><button data-tab="browse">📁 Save data</button><button data-tab="json">🛠️ Advanced</button><button data-tab="backup">💾 Backups</button><button data-tab="settings">⚙️ Settings</button><button data-tab="account">☁️ Account</button></nav>
    <main id="body">
      <section class="view active" data-view="home"><h2>Welcome to Egg Warp! 🥚</h2><p>Look at the game information saved by TimesTables in this browser. Egg Warp only works on this TimesTables page.</p>
        <div class="tiles"><div class="tile"><span>Storage items</span><strong id="count">0</strong></div><div class="tile"><span>Save size</span><strong id="size">0 B</strong></div><div class="tile"><span>World 2 pets</span><strong id="homePets">—</strong></div><div class="tile"><span>World 2 eggs</span><strong id="homeEggs">—</strong></div><div class="tile"><span>Selected item</span><strong id="chosen">—</strong></div></div><div class="card"><h3>Welcome to Egg Warp! 🥚</h3><p>Your game-save dashboard. Check your progress, manage pets, edit rewards and protect your save.</p><div class="actions"><button class="primary" data-go="pets">🐾 Pet manager</button><button data-go="daily">🎁 Daily rewards</button><button data-go="eggs">🥚 Egg controls</button><button data-go="compare">🔎 Compare saves</button><button data-go="presets">✨ Presets</button><button data-go="backup">💾 Backups</button></div><div id="summary" class="muted" style="margin-top:12px">Loading…</div></div><div class="grid"><div class="stat"><span>Valid JSON</span><strong id="homeValid">—</strong></div><div class="stat"><span>Invalid JSON</span><strong id="homeInvalid">—</strong></div><div class="stat"><span>Last auto-backup</span><strong id="homeBackup" style="font-size:12px">Not yet</strong></div></div><div class="card"><h3>Recent activity</h3><div id="homeActivity" class="muted">No changes yet.</div></div>
        <div class="card" style="margin-top:12px"><h3>🚨 Emergency save</h3><p>Make an instant backup on this device. It works offline and uploads to your cloud account when internet is available.</p><div class="tools"><button class="primary" data-emergency-action="save">🚨 Save emergency backup</button><button class="danger" data-emergency-action="reset">🗑️ Reset game data</button></div><div id="emergencyStatus" class="notice">No emergency backup made yet.</div><div id="ownerEmergencyPanel" class="card hidden" style="margin-top:10px"><h3>👑 Owner emergency recovery</h3><p>View every player's cloud emergency backups, edit the JSON, or restore one onto this device.</p><div class="tools"><button data-emergency-action="refresh-owner">Refresh player backups</button><button class="primary" data-emergency-action="save-edit">Save edits to selected backup</button><button data-emergency-action="restore-owner">Restore selected backup here</button></div><div id="ownerEmergencyList" class="list"></div><label>Selected backup JSON</label><textarea id="ownerEmergencyEditor" spellcheck="false" placeholder="Select a backup to inspect or edit"></textarea><div id="ownerEmergencyStatus" class="muted">Owner access is checked by Supabase.</div></div></div><div class="notice">⭐ Tip: Save a backup before changing or removing anything. A backup is like a spare copy in case you make a mistake.</div>
      </section>
      <section class="view" data-view="browse"><h2>📁 Save data</h2><p>Choose a saved item on the left to look at it. Changing or removing items can affect your game, so make a backup first.</p><div class="split"><div><input id="search" placeholder="Find saved items…"><div class="tools"><button data-action="refresh">Refresh</button><button data-action="new">Add an item</button></div><div class="list" id="keys"></div></div>
        <div><h3 id="keytitle">Pick an item</h3><p id="meta" class="muted">Choose an item to see its saved information.</p><textarea id="value" disabled placeholder="Saved information appears here…"></textarea><div class="tools"><button class="primary" id="savevalue" data-action="savevalue" disabled>Save changes</button><button class="danger" id="delkey" data-action="delete" disabled>Remove item</button><button id="copy" data-action="copy" disabled>Copy text</button></div></div></div>
      </section>
      <section class="view" data-view="json"><h2>🛠️ Advanced editor</h2><p>This is for advanced editing. For simpler changes, use the other tabs. Be careful: incorrect values can affect your save.</p><label>Pick saved item</label><select id="pick"><option value="">Choose a key…</option></select><div class="tools"><button data-action="load">Open item</button><button data-action="format">Neaten text</button><button data-action="validate">Check text</button></div><textarea id="json" spellcheck="false" placeholder='{"example":true}'></textarea><div class="row"><span id="jsonstatus" class="muted">Nothing opened yet.</span><span class="grow"></span><button class="primary" data-action="savejson">Save changes</button></div></section>
      <section class="view" data-view="backup"><h2>💾 Backups</h2><p>A backup is a spare copy of your saved game data.</p><div class="card"><h3>Make a backup</h3><p>Save a copy of all the game data Egg Warp can see to your device.</p><button class="primary" data-action="export">Download backup</button></div><div class="card" style="margin-top:12px"><h3>Use a backup</h3><p>Choose a backup file to bring saved items back. If an item has the same name, the backup will replace it.</p><input id="file" type="file" accept=".json,application/json"><div class="tools"><button data-action="import">Put backup</button></div></div><div class="notice warn">⚠️ Be careful: using a backup changes your saved game data straight away. Ask a grown-up if you are unsure.</div></section>
      <section class="view" data-view="eggs"><h2>🥚 World 2 eggs</h2><p>Change the size of your growing and secured eggs. Make a backup first because the game may replace local changes.</p>
        <div class="grid"><div class="stat"><span>Growing eggs</span><strong id="opGrowing">—</strong></div><div class="stat"><span>Secured eggs</span><strong id="opSecured">—</strong></div></div>
        <div class="card"><h3>Egg size</h3><p>Set the size multiplier for every World 2 egg.</p><label>Egg size multiplier</label><input id="eggSize" type="number" min="0.1" max="100000" step="0.1" value="1000"><div class="tools"><button class="primary" data-action="maxeggs">Apply to all eggs</button></div></div>
      </section>
      <section class="view" data-view="pets"><h2>🐾 World 2 pets</h2><p>Search and select pets, then change one or several scales.</p><div class="grid"><div class="stat"><span>World 2 pets</span><strong id="opPets">—</strong></div></div><div class="card"><input id="petSearch" placeholder="Search pets…"><div id="petManager" class="list"></div><label>Selected pet scale</label><input id="selectedScale" type="number" min="0.1" step="any" value="10"><button class="primary" data-action="selectedPets">Apply to selected pets</button></div><div class="card" style="margin-top:10px"><h3>All pets</h3><label>Pet size factor</label><input id="petSize" type="number" min="0.1" max="100000" step="any" value="10"><button class="primary" data-action="maxpets">Apply to all pets</button></div></section>
      <section class="view" data-view="economy"><h2>💰 World 2 economy</h2><p>Set the offline coins and income rate saved for World 2.</p>
        <div class="card"><label>Offline coins</label><input id="w2Coins" type="text" value="1e30"><label>Income rate</label><input id="w2Income" type="text" value="1e25"><div class="tools"><button class="primary" data-action="economy">Apply economy values</button></div></div>
        <div class="notice warn">⚠️ Changes are local save edits, not real server-side admin powers. The game may overwrite them.</div>
      </section>
      <section class="view" data-view="daily"><h2>🎁 Daily rewards</h2><p>Change your daily reward multiplier or choose a reward day. These settings edit the daily reward save in this browser.</p>
        <div id="ownerAdminPanel" class="card hidden" style="margin-top:10px"><h3>👑 Owner controls</h3><p>Choose a multiplier and the last day you want it to be active. Egg Warp will read and update <b>stealAnEggDailyRewardsV2</b> in your browser storage.</p><label>Daily multiplier (x)</label><input id="adminBuffMultiplier" type="number" min="1" max="1000000000" step="1" value="2500" placeholder="Type any whole number"><div class="tools"><span class="muted">Quick pick:</span><button type="button" data-multiplier="100">100x</button><button type="button" data-multiplier="500">500x</button><button type="button" data-multiplier="1000">1,000x</button><button type="button" data-multiplier="2500">2,500x</button><button type="button" data-multiplier="5000">5,000x</button><button type="button" data-multiplier="10000">10,000x</button></div><p class="muted">You can also type your own whole number, up to 1,000,000,000.</p><div class="notice warn">⚠️ Custom multiplier values are experimental and may not work. The game may ignore, reset, or limit values other than 2500x.</div><div class="divider"></div><h3>🎁 Daily reward day</h3><p>Choose which daily reward day to set. This also resets the next-claim timer to 0.</p><label>Reward day number</label><input id="adminRewardDay" type="number" min="1" max="25" step="1" value="1"><div class="tools"><button class="primary" data-action="setrewardday">Set reward day &amp; reset next claim</button></div><label>Buff duration (years or 1e+N)</label><input id="adminBuffYears" type="text" inputmode="text" value="100" placeholder="e.g. 100000 or 1e+66"><p class="muted">Enter whole years or scientific form like 1e+66. Egg Warp stores the extended Unix expiry as an exact decimal string using BigInt.</p><div class="tools"><button class="primary" data-action="adminbuff">Turn on selected multiplier</button><button data-action="boost60000">⚡ Give 60,000 years boost</button><button data-action="adminbuffrestore">Undo / restore old daily rewards</button><button data-action="adminbuffread">Read saved buff</button></div><div class="notice warn">⚠️ The 60,000-year boost button requires Admin Buff Admin to be enabled. It only changes dailyMultiplierUntil in this browser\u2019s localStorage; all other daily reward values are left unchanged. It does not grant server-side admin permissions.</div><div id="buffStatus" class="notice">Checking daily reward save…</div><p class="muted">The end date is included through 11:59:59 PM. This changes the local multiplier save fields; it does not grant real server-side admin permissions.</p></div>
        <div id="ownerAdminLocked" class="notice">🔒 Owner controls are hidden. Sign in to the Egg Warp owner account to unlock them.</div><div class="notice warn">⚠️ These tools edit local game save fields only; they do not grant server-side permissions in TimesTables.</div>
      </section>
<section class="view" data-view="achievements"><h2>🏆 Achievements & unlocks</h2><p>Find local save keys that appear to contain achievement or unlock data. Egg Warp will not guess the game's achievement format.</p><button data-action="scan">Scan save keys</button><div id="achievements" class="card" style="margin-top:10px">Not scanned yet.</div></section>
<section class="view" data-view="compare"><h2>🔎 Save comparison</h2><p>Capture two snapshots, then compare added, removed and changed save keys.</p><div class="tools"><button data-action="snapA">Capture A</button><button data-action="snapB">Capture B</button><button class="primary" data-action="compare">Compare</button></div><div id="compareResult" class="card">No snapshots yet.</div></section>
<section class="view" data-view="presets"><h2>✨ Presets</h2><p>Save and reload your favourite control settings.</p><input id="presetName" placeholder="Preset name"><div class="tools"><button class="primary" data-action="savePreset">Save preset</button><button data-action="showPresets">Refresh</button></div><div id="presets" class="list"></div></section>
<section class="view" data-view="tools"><h2>🧰 Tools</h2><div class="card"><h3>Egg size calculator</h3><label>Current size</label><input id="calcA" type="number" value="1" min="0.00001"><label>Target size</label><input id="calcB" type="number" value="1000" min="0"><button data-action="calc">Calculate</button><div id="calcResult" class="notice">Enter values and calculate.</div></div><div class="card" style="margin-top:10px"><h3>Save validator</h3><button class="primary" data-action="validate">Validate all JSON saves</button><div id="validateResult" class="muted">Not checked yet.</div></div><div class="card" style="margin-top:10px"><h3>Bulk pet editor</h3><label>Pet scale</label><input id="bulkScale" type="number" value="10" min="0.1" step="any"><button data-action="bulkPets">Apply to all pets</button></div></section>      <section class="view" data-view="settings"><h2>⚙️ Sounds & settings</h2><div class="card"><h3>Button sounds 🔊</h3><p>Turn the little sounds on or off and choose how loud they are.</p><label><input id="sound" type="checkbox" checked style="width:auto"> Play sounds</label><label>Volume</label><input id="volume" type="range" min="0" max="100" value="25"><div class="tools"><button data-action="test">Try the sound</button></div></div><div class="card" style="margin-top:12px"><h3>Egg Warp window</h3><div class="tools"><button data-action="refresh">Update saved data</button><button data-action="position">Move window back</button></div></div><div class="card" style="margin-top:12px"><h3>Appearance</h3><select id="theme"><option value="dark">Dark purple</option><option value="light">Light</option></select></div><div class="card" style="margin-top:12px"><h3>Automatic backup</h3><label><input id="autoBackup" type="checkbox" checked style="width:auto"> Backup every 5 minutes</label></div><div class="card" style="margin-top:12px"><h3>Undo / redo</h3><div class="tools"><button data-action="undo">↶ Undo</button><button data-action="redo">↷ Redo</button></div><div id="historyInfo" class="muted">No tracked edits.</div></div><div class="notice">🔒 Your saved data stays in this browser on this device. Egg Warp does not send it to a server.</div></section>
      <section class="view" data-view="account"><h2>☁️ Egg Warp account & cloud saves</h2><p>Create an account to keep a copy of your game save online. Guest mode still works without signing in.</p><div class="card"><div id="cloudUser" class="notice">Guest mode · Not signed in</div><label>Username</label><input id="cloudUsername" type="text" autocomplete="username" maxlength="20" placeholder="Choose a username"><label>Password</label><input id="cloudPassword" type="password" autocomplete="current-password" placeholder="At least 8 characters"><div class="tools"><button class="primary" data-cloud-action="signup">Create account</button><button data-cloud-action="signin">Log in</button><button data-cloud-action="signout">Log out</button></div><div class="tools"><button class="primary" data-cloud-action="push">Upload this device's save</button><button data-cloud-action="pull">Restore cloud save to this device</button></div><div id="cloudStatus" class="notice">Cloud saves are private to your signed-in account.</div></div><div class="notice warn">Emergency backups save locally first, then sync when online and signed in. Never share your password.</div></section>
    </main><footer class="foot" id="status">Ready · Local-only</footer>
  </section><button id="restoreLauncher" class="restore-launcher hidden" title="Open Egg Warp" aria-label="Open Egg Warp">🥚</button>`;

  const $ = s => root.querySelector(s); const $$ = s => [...root.querySelectorAll(s)];
  const INTERNAL=k=>k.startsWith("eggWarp");
  const snap=()=>Object.fromEntries(Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)).filter(k=>k&&!INTERNAL(k)).map(k=>[k,localStorage.getItem(k)]));
  let undo=[],redo=[],activity=[];try{activity=JSON.parse(localStorage.getItem("eggWarpActivityV1")||"[]")}catch(_){}
  const nativeSet=localStorage.setItem.bind(localStorage),nativeDel=localStorage.removeItem.bind(localStorage);
  function trackedSet(k,v){const old=raw(k),val=String(v);if(old===val)return;undo.push({k,old,next:val});if(undo.length>40)undo.shift();redo=[];autoBackup();nativeSet(k,val);activity.unshift({t:Date.now(),k});activity=activity.slice(0,12);nativeSet("eggWarpActivityV1",JSON.stringify(activity));renderExtra();}
  function trackedDel(k){const old=raw(k);if(old===null)return;undo.push({k,old,next:null});redo=[];autoBackup();nativeDel(k);activity.unshift({t:Date.now(),k});activity=activity.slice(0,12);nativeSet("eggWarpActivityV1",JSON.stringify(activity));renderExtra();}
  function renderExtra(){const a=$("#homeActivity");if(a)a.textContent=activity.length?activity.slice(0,5).map(x=>new Date(x.t).toLocaleTimeString()+" · "+x.k).join(" | "):"No changes yet.";const h=$("#historyInfo");if(h)h.textContent=undo.length+" undo · "+redo.length+" redo";}
  function hist(dir){const from=dir==="undo"?undo:redo,to=dir==="undo"?redo:undo,x=from.pop();if(!x){status("Nothing to "+dir,true);return;}const now=raw(x.k);to.push({k:x.k,old:x.old,next:x.next});const v=dir==="undo"?x.old:x.next;if(v===null)nativeDel(x.k);else nativeSet(x.k,v);refresh();updateOP();status(dir==="undo"?"Undone":"Redone");}
  function pets(){try{const s=JSON.parse(raw("stealAnEggWorld2ProgressV1"));return s&&Array.isArray(s.pets)?s:null}catch(_){return null}}
  function drawPets(){const s=pets(),el=$("#petManager");if(!el)return;if(!s){el.textContent="World 2 pet save not found.";return;}const q=($("#petSearch").value||"").toLowerCase();el.replaceChildren();s.pets.forEach((p,i)=>{if(!String(p).toLowerCase().includes(q))return;const l=document.createElement("label");l.className="key";const c=document.createElement("input");c.type="checkbox";c.className="petCheck";c.value=i;c.style.width="auto";const t=document.createElement("span");t.textContent=" "+p+" · scale "+(s.petScales?.[i]??s.petSizeFactors?.[i]??"—");l.append(c,t);el.append(l);});}
  function setPetScales(indices,n){const s=pets();if(!s)throw Error("World 2 pet save not found.");if(!Number.isFinite(n)||n<=0)throw Error("Enter a positive scale.");const old=Array.isArray(s.petScales)?s.petScales:Array.isArray(s.petSizeFactors)?s.petSizeFactors:[];s.petScales=Array.from({length:s.pets.length},(_,i)=>old[i]??1);indices.forEach(i=>s.petScales[i]=n);if(Array.isArray(s.petSizeFactors))s.petSizeFactors=s.petScales.slice();trackedSet("stealAnEggWorld2ProgressV1",JSON.stringify(s));drawPets();updateOP();}
  function renderPresets(){const el=$("#presets");if(!el)return;let a=[];try{a=JSON.parse(raw("eggWarpPresetsV1")||"[]")}catch(_){}el.replaceChildren();a.forEach((p,i)=>{const b=document.createElement("button");b.className="key";b.textContent=p.name+" · load";b.onclick=()=>{Object.entries(p.values).forEach(([k,v])=>{const x=$("#"+k);if(x)x.value=v});status("Preset controls loaded. Press Apply on the relevant tab.");};el.append(b);});}
  function validateSaves(){const ks=allKeys().filter(k=>!INTERNAL(k)),bad=[];let good=0;ks.forEach(k=>{const v=raw(k);if(!v)return;try{JSON.parse(v);good++}catch(_){bad.push(k)}});$("#validateResult").textContent=good+" valid JSON items · "+bad.length+" non-JSON items (some may be normal text).";$("#homeValid").textContent=good;$("#homeInvalid").textContent=bad.length;}
  function autoBackup(){if(raw("eggWarpAutoBackupEnabledV1")==="false")return;try{nativeSet("eggWarpAutoBackupV1",JSON.stringify({at:Date.now(),data:snap()}));if($("#homeBackup"))$("#homeBackup").textContent=new Date().toLocaleTimeString();}catch(_){}}
  function extraAction(a){if(a==="snapA"||a==="snapB"){nativeSet("eggWarpSnapshot"+a.slice(-1)+"V1",JSON.stringify({at:Date.now(),data:snap()}));status("Snapshot "+a.slice(-1)+" captured");}
  else if(a==="compare"){const A=JSON.parse(raw("eggWarpSnapshotAV1")||"null"),B=JSON.parse(raw("eggWarpSnapshotBV1")||"null");if(!A||!B)throw Error("Capture A and B first.");const keys=new Set([...Object.keys(A.data),...Object.keys(B.data)]),d=[];keys.forEach(k=>{if(!(k in A.data))d.push(["Added",k]);else if(!(k in B.data))d.push(["Removed",k]);else if(A.data[k]!==B.data[k])d.push(["Changed",k]);});$("#compareResult").innerHTML=d.length?d.map(x=>"<p>"+x[0]+": <b></b></p>").join(""):"No differences found.";[...$("#compareResult b")].forEach((e,i)=>e.textContent=d[i][1]);}
  else if(a==="scan"){const ks=allKeys().filter(k=>/achievement|unlock|badge|milestone/i.test(k));$("#achievements").textContent=ks.length?ks.join(" · "):"No obvious achievement/unlock keys found.";}
  else if(a==="validate")validateSaves();
  else if(a==="calc"){const x=Number($("#calcA").value),y=Number($("#calcB").value);if(x<=0||y<0||!Number.isFinite(x+y))throw Error("Enter valid sizes.");$("#calcResult").textContent="Target is "+(y/x).toLocaleString()+"× current size.";}
  else if(a==="savePreset"){const name=$("#presetName").value.trim();if(!name)throw Error("Enter a preset name.");let p=[];try{p=JSON.parse(raw("eggWarpPresetsV1")||"[]")}catch(_){}p.unshift({name,values:Object.fromEntries(["eggSize","petSize","w2Coins","w2Income","adminBuffMultiplier","adminRewardDay","adminBuffYears"].map(k=>[k,$("#"+k)?.value??""]))});nativeSet("eggWarpPresetsV1",JSON.stringify(p.slice(0,30)));renderPresets();}
  else if(a==="showPresets")renderPresets();
  else if(a==="selectedPets"){const ids=[...$("#petManager").querySelectorAll(".petCheck:checked")].map(x=>Number(x.value));if(!ids.length)throw Error("Select at least one pet.");setPetScales(ids,Number($("#selectedScale").value));}
  else if(a==="bulkPets")setPetScales(pets()?.pets.map((_,i)=>i)||[],Number($("#bulkScale").value));
  else if(a==="undo"||a==="redo")hist(a);
  }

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
  function updateOP(){try{const s=JSON.parse(raw("stealAnEggWorld2ProgressV1")||"null");$("#opPets").textContent=s?(s.pets||[]).length:"—";$("#opGrowing").textContent=s?(s.growingEggs||[]).length:"—";$("#opSecured").textContent=s?(s.securedEggs||[]).length:"—";$("#homePets").textContent=s?(s.pets||[]).length:"—";$("#homeEggs").textContent=s?((s.growingEggs||[]).length+(s.securedEggs||[]).length):"—"}catch(_){$("#homePets").textContent="—";$("#homeEggs").textContent="—"}} 
  function parseBuffYears(input){
    const s=String(input).trim().toLowerCase();
    if(/^\d+$/.test(s)){if(s.length>1000)throw Error("Enter no more than 1,000 digits for a year count.");return {years:BigInt(s),label:s};}
    const m=s.match(/^1e\+?(\d+)$/);
    if(!m)throw Error("Enter whole years (for example 1000) or scientific form like 1e+66.");
    const exponent=Number(m[1]);
    if(!Number.isSafeInteger(exponent)||exponent>100000)throw Error("The exponent must be between 0 and 100,000.");
    return {years:10n**BigInt(exponent),label:"1e+"+exponent};
  }
  function applySavedAdminBuff(){
    const cfg=parsed(raw("eggWarpAdminBuffConfigV1")||"");if(!cfg.ok||!cfg.value)return;
    const multiplier=Number(cfg.value.multiplier);let until;try{until=BigInt(String(cfg.value.until));}catch(_){return;}
    if(!Number.isSafeInteger(multiplier)||multiplier<1||multiplier>1000000000||until<=BigInt(Date.now()))return;
    const key="stealAnEggDailyRewardsV2",p=parsed(raw(key)||"");if(!p.ok||!p.value||typeof p.value!=="object"||Array.isArray(p.value))return;
    let savedUntil;try{savedUntil=BigInt(String(p.value.dailyMultiplierUntil||0));}catch(_){savedUntil=0n;}
    if(Number(p.value.dailyMultiplierValue)!==multiplier||savedUntil!==until){p.value.dailyMultiplierValue=multiplier;p.value.dailyMultiplierUntil=until.toString();localStorage.setItem(key,JSON.stringify(p.value));}
  }
  function updateBuff(){const el=$("#buffStatus");if(!el)return;const key="stealAnEggDailyRewardsV2",p=parsed(raw(key)||"");if(!p.ok){el.textContent="Could not read "+key+". Open Saved data and check that the item contains valid JSON.";return}const d=p.value||{},value=Number(d.dailyMultiplierValue)||0;let until;try{until=BigInt(String(d.dailyMultiplierUntil||0));}catch(_){until=0n;}if(until>BigInt(Date.now())){const duration=d.dailyMultiplierDuration?(" · duration "+d.dailyMultiplierDuration+" "+(d.dailyMultiplierDurationUnit||"years")):"";el.textContent="Saved buff found: "+value+"x"+duration+" · extended Unix expiry ("+until.toString().length+" digits).";}else{el.textContent="No active daily multiplier found. Current saved value: "+value+"x.";}}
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
      if(["adminbuff","setrewardday","adminbuffread","adminbuffrestore","boost60000"].includes(action)&&!isOwner())throw Error("Owner permissions required. Sign in to the registered Egg Warp owner account.");
      switch(action){
        case "refresh":refresh();status("Storage refreshed");beep();break;
        case "new":{const k=prompt("What should the new item's name be?");if(k===null)break;if(!k.trim())throw Error("Please type a name first.");if(raw(k)!==null&&!confirm("That item already exists. Replace it with an empty one?"))break;localStorage.setItem(k,"");select(k);tab("browse");status("Created "+k);beep("success");break}
        case "savevalue":if(!selected)throw Error("Pick an item first.");trackedSet(selected,$("#value").value);refresh();showSelected();status("Saved "+selected);beep("save");break;
        case "delete":if(!selected)throw Error("Choose a key first.");if(!confirm("Remove this saved item forever: "+selected+"? This could affect your game."))break;trackedDel(selected);selected=null;refresh();showSelected();status("Item removed");beep("delete");break;
        case "copy":await navigator.clipboard.writeText(raw(selected)||"");status("Copied value");beep("success");break;
        case "load":{const k=$("#pick").value;if(!k)throw Error("Pick an item first.");const p=parsed(raw(k));if(!p.ok)throw Error("This item uses a format the simple editor cannot open. Try Saved data instead.");$("#json").value=JSON.stringify(p.value,null,2);$("#jsonstatus").textContent="Loaded "+k;beep();break}
        case "validate":case "format":{const p=parsed($("#json").value);if(!p.ok)throw p.error;if(action==="format")$("#json").value=JSON.stringify(p.value,null,2);$("#jsonstatus").textContent="Looks good! ✓";beep("success");break}
        case "savejson":{const k=$("#pick").value;if(!k)throw Error("Choose a key.");const p=parsed($("#json").value);if(!p.ok)throw p.error;trackedSet(k,JSON.stringify(p.value));selected=k;refresh();tab("browse");status("Saved JSON to "+k);beep("save");break}
        case "export":exportData();break;
        case "import":{const f=$("#file").files[0];if(!f)throw Error("Choose a backup file.");const obj=JSON.parse(await f.text()),data=obj.data||obj;if(!data||typeof data!=="object"||Array.isArray(data))throw Error("Egg Warp could not understand this backup file.");const entries=Object.entries(data);if(!entries.length||entries.some(([k,v])=>typeof v!=="string"))throw Error("This backup does not look right. No changes were made.");if(!confirm("Import "+entries.length+" saved items back? Items with the same names will be replaced."))break;entries.forEach(([k,v])=>trackedSet(k,v));refresh();status("Restored "+entries.length+" keys");beep("success");break}
        case "maxeggs":{const s=JSON.parse(raw("stealAnEggWorld2ProgressV1")||"null");if(!s)throw Error("World 2 save not found.");const n=Number($("#eggSize").value);if(!Number.isFinite(n)||n<=0)throw Error("Enter a valid egg size.");localStorage.setItem("world2_backup_before_egg_warp",JSON.stringify(s));[...(s.growingEggs||[]),...(s.securedEggs||[])].forEach(e=>e.sizeMultiplier=n);trackedSet("stealAnEggWorld2ProgressV1",JSON.stringify(s));updateOP();status("Updated "+((s.growingEggs||[]).length+(s.securedEggs||[]).length)+" World 2 eggs");beep("success");break}
        case "maxpets":{const s=JSON.parse(raw("stealAnEggWorld2ProgressV1")||"null");if(!s)throw Error("World 2 save not found.");const n=Number($("#petSize").value);if(!Number.isFinite(n)||n<=0)throw Error("Enter a valid pet size.");localStorage.setItem("world2_backup_before_egg_warp",JSON.stringify(s));s.petScales=(s.pets||[]).map(()=>n);s.petSizeFactors=(s.pets||[]).map(()=>n);trackedSet("stealAnEggWorld2ProgressV1",JSON.stringify(s));updateOP();status("Updated "+s.pets.length+" World 2 pets");beep("success");break}
        case "economy":{const s=JSON.parse(raw("stealAnEggWorld2ProgressV1")||"null");if(!s)throw Error("World 2 save not found.");const coins=Number($("#w2Coins").value),income=Number($("#w2Income").value);if(!Number.isFinite(coins)||!Number.isFinite(income)||coins<0||income<0)throw Error("Enter valid non-negative numbers (scientific notation is allowed).");localStorage.setItem("world2_backup_before_egg_warp",JSON.stringify(s));s.offlineCoins=coins;s.lastIncomeRate=income;s.lastActiveAt=Date.now();trackedSet("stealAnEggWorld2ProgressV1",JSON.stringify(s));status("Updated World 2 economy");beep("success");break}
        case "adminbuff":{const k="stealAnEggDailyRewardsV2",p=parsed(raw(k)||"");if(!p.ok||!p.value||typeof p.value!=="object"||Array.isArray(p.value))throw Error("Could not find a valid "+k+" save. Open Saved data and check it first.");const multiplier=Number($("#adminBuffMultiplier").value);if(!Number.isSafeInteger(multiplier)||multiplier<1||multiplier>1000000000)throw Error("Enter a whole-number multiplier from 1 to 1,000,000,000.");const parsedYears=parseBuffYears($("#adminBuffYears").value);if(parsedYears.years<1n)throw Error("Duration must be at least one year.");const end=BigInt(Date.now())+parsedYears.years*31556952000n;const endText=end.toString();const d=p.value;if(!raw("eggWarpAdminBuffBackupV1"))localStorage.setItem("eggWarpAdminBuffBackupV1",JSON.stringify(d));d.dailyMultiplierValue=multiplier;d.dailyMultiplierUntil=endText;d.dailyMultiplierDuration=parsedYears.label;d.dailyMultiplierDurationUnit="years";trackedSet(k,JSON.stringify(d));localStorage.setItem("eggWarpAdminBuffConfigV1",JSON.stringify({multiplier,until:endText,yearsText:parsedYears.label}));localStorage.setItem("eggWarpAdminBuffMultiplierChoiceV1",String(multiplier));updateBuff();status(multiplier+"x daily multiplier set for "+parsedYears.label+" years. Exact extended Unix expiry saved.");beep("success");break}
        case "setrewardday":{const k="stealAnEggDailyRewardsV2",p=parsed(raw(k)||"");if(!p.ok||!p.value||typeof p.value!=="object"||Array.isArray(p.value))throw Error("Could not find a valid daily rewards save.");const day=Number($("#adminRewardDay").value);if(!Number.isSafeInteger(day)||day<1||day>25)throw Error("Enter a whole reward day from 1 to 25.");const d=p.value;if(!raw("eggWarpAdminBuffBackupV1"))localStorage.setItem("eggWarpAdminBuffBackupV1",JSON.stringify(d));d.dailyRewardDay=day;d.dailyRewardNextClaim=0;trackedSet(k,JSON.stringify(d));status("Daily reward day set to "+day+"; next claim reset to 0.");beep("success");break}
        case "boost60000":{const k="stealAnEggDailyRewardsV2",p=parsed(raw(k)||"");if(!p.ok||!p.value||typeof p.value!=="object"||Array.isArray(p.value))throw Error("Could not find a valid daily rewards save.");const end=Number(BigInt(Date.now())+60000n*31556952000n);const d=p.value;const multiplier=Number(d.dailyMultiplierValue)||1;d.dailyMultiplierUntil=end;nativeSet(k,JSON.stringify(d));nativeSet("eggWarpAdminBuffConfigV1",JSON.stringify({multiplier,until:end}));nativeSet("eggWarpAdminBuffMultiplierChoiceV1",String(multiplier));updateBuff();status("60,000-year boost date saved. Existing multiplier ("+multiplier+"x) was preserved.");beep("success");break}case "adminbuffread":updateBuff();status("Read "+ "stealAnEggDailyRewardsV2");beep();break;
        case "adminbuffrestore":{const b=parsed(raw("eggWarpAdminBuffBackupV1")||"");if(!b.ok||!b.value)throw Error("No saved pre-buff backup was found.");localStorage.setItem("stealAnEggDailyRewardsV2",JSON.stringify(b.value));localStorage.removeItem("eggWarpAdminBuffBackupV1");localStorage.removeItem("eggWarpAdminBuffConfigV1");updateBuff();status("Restored the daily reward save from before the admin buff.");beep("success");break}
        case "test":beep("success");status("Sound test");break;
        case "position":host.style.left="auto";host.style.right="16px";host.style.top="16px";status("Position reset");beep();break;
      }
    }catch(e){status(e.message||String(e),true);$("#jsonstatus").textContent=e.message||String(e);beep("error");alert(e.message||String(e))}
  }

  // Supabase cloud accounts and per-user save sync. Publishable key is safe for browser use; RLS protects each row.
  const CLOUD_URL = "https://bjdwkgjepemdecxnoyyw.supabase.co";
  const CLOUD_KEY = "sb_publishable_FdGCgSiTctAoQC15iJX2_Q_aWwfG5Nr";
  const OWNER_UID = "6ab7f68d-1980-4ded-8ffe-c0a614b2ee8f";
  let cloudClient = null, cloudUser = null;
  const isOwner = () => !!cloudUser && cloudUser.id === OWNER_UID;
  async function getCloudClient(){
    if(cloudClient) return cloudClient;
    const mod = await import("https://esm.sh/@supabase/supabase-js@2.119.2");
    cloudClient = mod.createClient(CLOUD_URL, CLOUD_KEY, {auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
    const {data,error}=await cloudClient.auth.getUser();
    if(error && error.name!=="AuthSessionMissingError") throw error;
    cloudUser=data?.user||null; renderCloudUser();
    cloudClient.auth.onAuthStateChange((_event,session)=>{cloudUser=session?.user||null;renderCloudUser();if(cloudUser)syncEmergencyQueue().catch(()=>{});});
    return cloudClient;
  }
  function renderCloudUser(){
    const el=$("#cloudUser"); if(!el)return;
    const username=cloudUser?.user_metadata?.username;
    const owner=isOwner();
    el.textContent=cloudUser?"Signed in as "+(username||"your account")+(owner?" · 👑 OWNER":""):"Guest mode · Not signed in";
    const ownerPanel=$("#ownerAdminPanel"),locked=$("#ownerAdminLocked");
    if(ownerPanel)ownerPanel.classList.toggle("hidden",!owner);
    if(locked)locked.classList.toggle("hidden",owner);
    const ep=$("#ownerEmergencyPanel");if(ep)ep.classList.toggle("hidden",!owner);
    const st=$("#cloudStatus"); if(st && cloudUser)st.textContent=owner?"👑 Owner account verified. Owner controls unlocked.":"Signed in. Your cloud save belongs to this account only.";
    if(owner)loadOwnerEmergency().catch(e=>{const x=$("#ownerEmergencyStatus");if(x)x.textContent=e.message||String(e);});
  }
  function cloudGameSave(){
    const data={};
    allKeys().filter(k=>!INTERNAL(k)&&!k.startsWith("sb-")).forEach(k=>{const v=raw(k);if(v!==null)data[k]=v;});
    return data;
  }
  let selectedEmergencyId=null,ownerEmergencyRows=[];
  function emergencyLocalList(){try{const x=JSON.parse(raw("eggWarpEmergencyLocalV1")||"[]");return Array.isArray(x)?x:[];}catch(_){return [];}}
  async function makeEmergencySnapshot(){
    const entry={localId:"local-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),created_at:new Date().toISOString(),note:"Emergency backup",save_data:cloudGameSave(),synced:false};
    const list=emergencyLocalList();list.unshift(entry);nativeSet("eggWarpEmergencyLocalV1",JSON.stringify(list.slice(0,10)));
    const q=(()=>{try{return JSON.parse(raw("eggWarpEmergencyQueueV1")||"[]")}catch(_){return []}})();q.unshift(entry);nativeSet("eggWarpEmergencyQueueV1",JSON.stringify(q.slice(0,10)));
    const st=$("#emergencyStatus");if(st)st.textContent="Saved on this device ("+Object.keys(entry.save_data).length+" items). "+(navigator.onLine?"Syncing to cloud…":"Offline — will sync when you reconnect.");
    if(navigator.onLine&&cloudUser)await syncEmergencyQueue();
    return entry;
  }
  async function syncEmergencyQueue(){
    if(!navigator.onLine||!cloudUser)return;
    const q=(()=>{try{return JSON.parse(raw("eggWarpEmergencyQueueV1")||"[]")}catch(_){return []}})();if(!q.length)return;
    const client=await getCloudClient(),remaining=[];
    for(const item of q){
      const {error}=await client.from("egg_warp_emergency_saves").insert({user_id:cloudUser.id,save_data:item.save_data,created_at:item.created_at,note:item.note||"Emergency backup"});
      if(error){remaining.push(item);continue;}
      const local=emergencyLocalList().map(x=>x.localId===item.localId?{...x,synced:true}:x);nativeSet("eggWarpEmergencyLocalV1",JSON.stringify(local));
    }
    nativeSet("eggWarpEmergencyQueueV1",JSON.stringify(remaining));
    const st=$("#emergencyStatus");if(st)st.textContent=remaining.length?"Saved offline; "+remaining.length+" backup(s) still waiting to sync.":"Emergency backup saved locally and synced to your cloud account.";
  }
  async function loadOwnerEmergency(){
    if(!isOwner())throw Error("Owner account required.");
    const client=await getCloudClient();
    const {data,error}=await client.from("egg_warp_emergency_saves").select("id,user_id,save_data,created_at,note").order("created_at",{ascending:false}).limit(100);
    if(error)throw error;ownerEmergencyRows=data||[];
    const list=$("#ownerEmergencyList");list.replaceChildren();
    ownerEmergencyRows.forEach(row=>{const b=document.createElement("button");b.className="key"+(row.id===selectedEmergencyId?" sel":"");b.textContent=new Date(row.created_at).toLocaleString()+" · "+row.user_id+" · "+Object.keys(row.save_data||{}).length+" items";b.onclick=()=>{selectedEmergencyId=row.id;$("#ownerEmergencyEditor").value=JSON.stringify(row.save_data,null,2);$("#ownerEmergencyStatus").textContent="Selected "+row.id+" · "+(row.note||"Emergency backup");loadOwnerEmergency().catch(()=>{});};list.append(b);});
    $("#ownerEmergencyStatus").textContent="Loaded "+ownerEmergencyRows.length+" emergency backup(s).";
  }
  function replaceLocalGameData(save){
    if(!save||typeof save!=="object"||Array.isArray(save)||Object.entries(save).some(([k,v])=>typeof k!=="string"||INTERNAL(k)||k.startsWith("sb-")||typeof v!=="string"))throw Error("Backup format is invalid. No data was changed.");
    allKeys().filter(k=>!INTERNAL(k)&&!k.startsWith("sb-")).forEach(k=>nativeDel(k));
    Object.entries(save).forEach(([k,v])=>nativeSet(k,v));
    refresh();updateOP();drawPets();updateBuff();validateSaves();
  }
  async function emergencyAction(action){
    const st=$("#ownerEmergencyStatus");
    if(action==="save"){await makeEmergencySnapshot();return;}
    if(action==="reset"){
      if(!confirm("RESET ALL GAME DATA in this browser? Egg Warp will first save an emergency backup. This cannot be undone from this button."))return;
      await makeEmergencySnapshot();
      allKeys().filter(k=>!INTERNAL(k)&&!k.startsWith("sb-")).forEach(k=>nativeDel(k));
      selected=null;refresh();updateOP();drawPets();updateBuff();validateSaves();status("Game data reset. Your emergency backup is kept.");
      return;
    }
    if(action==="refresh-owner"){await loadOwnerEmergency();return;}
    if(!isOwner())throw Error("Owner account required.");
    if(!selectedEmergencyId)throw Error("Select a player's backup first.");
    const client=await getCloudClient(),row=ownerEmergencyRows.find(x=>x.id===selectedEmergencyId);
    if(!row)throw Error("Selected backup is no longer loaded.");
    if(action==="save-edit"){
      let edited;try{edited=JSON.parse($("#ownerEmergencyEditor").value)}catch(_){throw Error("The editor must contain valid JSON.");}
      if(!edited||typeof edited!=="object"||Array.isArray(edited)||Object.entries(edited).some(([k,v])=>INTERNAL(k)||k.startsWith("sb-")||typeof v!=="string"))throw Error("Backup must be an object with string values and no Egg Warp internal keys.");
      const {error}=await client.from("egg_warp_emergency_saves").update({save_data:edited}).eq("id",selectedEmergencyId);if(error)throw error;
      st.textContent="Saved your edits to the selected cloud backup.";await loadOwnerEmergency();return;
    }
    if(action==="restore-owner"){
      if(!confirm("Restore this player's emergency backup onto THIS browser? It will replace the current local game data. A safety backup will be made first."))return;
      await makeEmergencySnapshot();replaceLocalGameData(row.save_data);status("Restored selected emergency backup onto this device.");st.textContent="Backup restored here.";
    }
  }
  window.addEventListener("online",()=>syncEmergencyQueue().catch(()=>{}));
    async function cloudAction(action){
    const st=$("#cloudStatus");
    try{
      st.textContent="Connecting to Supabase…";
      const client=await getCloudClient();
      if(action==="signup"||action==="signin"){
        const username=$("#cloudUsername").value.trim().toLowerCase().replace(/\\s+/g," "),password=$("#cloudPassword").value;
        if(!/^[a-z0-9_]+(?: [a-z0-9_]+)*$/.test(username)||username.length<3||username.length>20)throw Error("Username must be 3–20 characters: letters, numbers, underscores or spaces between words.");
        if(!password)throw Error("Enter your password.");
        if(password.length<8)throw Error("Use a password with at least 8 characters.");
        // Supabase requires an internal identifier for password login. This reserved .invalid identifier is generated from the username; no real address is collected.
        const authIdentifier=username.replace(/ /g,".space.")+"@users.eggwarp.invalid";
        const result=action==="signup"
          ? await client.auth.signUp({email:authIdentifier,password,options:{data:{username}}})
          : await client.auth.signInWithPassword({email:authIdentifier,password});
        if(result.error)throw result.error;
        cloudUser=result.data.user||result.data.session?.user||null;renderCloudUser();
        st.textContent=action==="signup"&&!result.data.session?"Account created, but account confirmation is still enabled. The project owner must turn it off in Authentication settings before username accounts can sign in.":"You're signed in. Your local save is still on this device.";
      }else if(action==="signout"){
        const {error}=await client.auth.signOut();if(error)throw error;
        cloudUser=null;renderCloudUser();st.textContent="Logged out. Your local game save was not changed.";
      }else{
        if(!cloudUser){const {data,error}=await client.auth.getUser();if(error||!data.user)throw Error("Log in first.");cloudUser=data.user;renderCloudUser();}
        if(action==="push"){
          const save=cloudGameSave();
          const {error}=await client.from("egg_warp_saves").upsert({user_id:cloudUser.id,save_data:save,updated_at:new Date().toISOString()},{onConflict:"user_id"});
          if(error)throw error;
          st.textContent="Uploaded "+Object.keys(save).length+" save items to your private cloud account.";
        }else if(action==="pull"){
          const {data,error}=await client.from("egg_warp_saves").select("save_data,updated_at").eq("user_id",cloudUser.id).maybeSingle();
          if(error)throw error;if(!data)throw Error("No cloud save found yet. Upload this device's save first.");
          const save=data.save_data;
          if(!save||typeof save!=="object"||Array.isArray(save)||Object.values(save).some(v=>typeof v!=="string"))throw Error("The cloud save format is invalid; nothing was changed.");
          if(!confirm("Restore "+Object.keys(save).length+" cloud save items onto this device? Matching local items will be replaced. Make a backup first."))return;
          Object.entries(save).forEach(([k,v])=>{if(!INTERNAL(k)&&!k.startsWith("sb-"))nativeSet(k,v);});
          refresh();updateOP();drawPets();updateBuff();
          st.textContent="Restored "+Object.keys(save).length+" items from cloud backup ("+new Date(data.updated_at).toLocaleString()+").";
        }
      }
    }catch(err){st.textContent=err?.message||String(err);}
  }
  root.addEventListener("click",e=>{const b=e.target.closest("[data-emergency-action]");if(b){emergencyAction(b.dataset.emergencyAction).catch(err=>{const x=$("#emergencyStatus");if(x)x.textContent=err.message||String(err);if($("#ownerEmergencyStatus"))$("#ownerEmergencyStatus").textContent=err.message||String(err);});}});
  root.addEventListener("click",e=>{const b=e.target.closest("[data-cloud-action]");if(b){cloudAction(b.dataset.cloudAction);}});
  // Restore the existing Supabase session whenever Egg Warp starts; no password prompt is needed again unless the user logs out or the session is revoked.
  getCloudClient().then(()=>{const st=$("#cloudStatus");if(st&&cloudUser)st.textContent="Welcome back! Your account session was restored automatically.";if(cloudUser)syncEmergencyQueue().catch(()=>{});}).catch(err=>{const st=$("#cloudStatus");if(st)st.textContent="Could not restore your session: "+(err?.message||String(err));});

  root.addEventListener("click", e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(b.dataset.action&&["snapA","snapB","compare","scan","validate","calc","savePreset","showPresets","selectedPets","bulkPets","undo","redo"].includes(b.dataset.action)){try{extraAction(b.dataset.action)}catch(err){status(err.message,true);alert(err.message)}return;}if(b.dataset.multiplier){$("#adminBuffMultiplier").value=b.dataset.multiplier;localStorage.setItem("eggWarpAdminBuffMultiplierChoiceV1",b.dataset.multiplier);status("Multiplier set to "+b.dataset.multiplier+"x");beep();}else if(b.dataset.tab)tab(b.dataset.tab);else if(b.dataset.go)tab(b.dataset.go);else if(b.dataset.action)act(b.dataset.action);});
  $("#search").addEventListener("input",refresh);$("#petSearch").addEventListener("input",drawPets);$("#theme").addEventListener("change",e=>{nativeSet("eggWarpThemeV1",e.target.value);$(".panel").classList.toggle("lightmode",e.target.value==="light")});$("#autoBackup").checked=raw("eggWarpAutoBackupEnabledV1")!=="false";$("#autoBackup").addEventListener("change",e=>nativeSet("eggWarpAutoBackupEnabledV1",String(e.target.checked)));
  $("#sound").onchange=e=>{sound=e.target.checked;if(sound)beep("success")};
  $("#volume").oninput=e=>volume=Number(e.target.value)/100;
  function setMinimized(value){
    nativeSet("eggWarpMinimizedV1",value?"true":"false");
    $(".panel").classList.toggle("minimized",value);
    $("#restoreLauncher").classList.toggle("hidden",!value);
    $("#min").textContent=value?"□":"−";
    if(value){$("#restoreLauncher").focus?.();}
    beep();
  }
  $("#min").onclick=()=>setMinimized(true);
  $("#restoreLauncher").onclick=()=>setMinimized(false);
  $("#close").onclick=()=>{beep();host.remove()};
  $("#drag").addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;const r=host.getBoundingClientRect();drag={x:e.clientX-r.left,y:e.clientY-r.top};$("#drag").setPointerCapture(e.pointerId)});
  $("#drag").addEventListener("pointermove",e=>{if(!drag)return;host.style.left=Math.max(0,e.clientX-drag.x)+"px";host.style.top=Math.max(0,e.clientY-drag.y)+"px";host.style.right="auto"});
  $("#drag").addEventListener("pointerup",()=>drag=null);$("#drag").addEventListener("pointercancel",()=>drag=null);
  const savedMultiplier=Number(raw("eggWarpAdminBuffMultiplierChoiceV1"));if(Number.isSafeInteger(savedMultiplier)&&savedMultiplier>=1&&savedMultiplier<=1000000000)$("#adminBuffMultiplier").value=String(savedMultiplier);
  $("#adminBuffMultiplier").addEventListener("input",()=>{const n=Number($("#adminBuffMultiplier").value);if(Number.isSafeInteger(n)&&n>=1&&n<=1000000000)localStorage.setItem("eggWarpAdminBuffMultiplierChoiceV1",String(n));});
  const savedBuffConfig=parsed(raw("eggWarpAdminBuffConfigV1")||"");if(savedBuffConfig.ok&&savedBuffConfig.value){try{if(BigInt(String(savedBuffConfig.value.until))>BigInt(Date.now()))$("#adminBuffYears").value=savedBuffConfig.value.yearsText||"100";}catch(_){}}
  updateOP();drawPets();renderPresets();renderExtra();validateSaves();if(raw("eggWarpThemeV1")==="light")$(".panel").classList.add("lightmode");autoBackup();setInterval(autoBackup,300000);applySavedAdminBuff();updateBuff();setInterval(()=>{applySavedAdminBuff();updateBuff();},1000);
  setMinimized(raw("eggWarpMinimizedV1")==="true");
  refresh();status("Connected to "+location.hostname);
})();
