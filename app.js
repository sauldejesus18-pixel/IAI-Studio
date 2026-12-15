const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const KEY = "ai-studio-projects-v1";
let projects = JSON.parse(localStorage.getItem(KEY) || "[]");
let currentProject = null;

function save(){ localStorage.setItem(KEY, JSON.stringify(projects)); }
function page(name){
  $$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));
  $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
  window.scrollTo({top:0,behavior:"smooth"});
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function card(p){return `<article class="project-card" data-id="${p.id}"><div class="project-icon purple">▦</div><div class="project-info"><strong>${escapeHtml(p.name)}</strong><span>${escapeHtml(p.description||"Progetto salvato")} · ${new Date(p.updated).toLocaleDateString("it-IT")}</span></div><button class="more-btn open-project" data-id="${p.id}" aria-label="Apri progetto">›</button></article>`;}
function renderProjects(){
  const html=projects.length?projects.slice().reverse().map(card).join(""):'<div class="empty-note">Non hai ancora creato progetti. Scrivi la tua prima idea nella schermata Home.</div>';
  $("#projectList").innerHTML=html;
  $("#allProjectList").innerHTML=html;
}
function openProject(id){
  currentProject=projects.find(p=>p.id===id);
  if(!currentProject)return;
  $("#workspaceName").textContent=currentProject.name;
  page("workspace");
  switchTab("preview");
}
function switchTab(name){
  $$(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===name));
  $$(".workspace-panel").forEach(p=>p.classList.toggle("active",p.id===`panel-${name}`));
}
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>page(b.dataset.page)));
$$(".tab").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
$("#settingsShortcut").addEventListener("click",()=>page("settings"));
$("#createProject").addEventListener("click",()=>{
  const prompt=$("#mainPrompt").value.trim();
  if(!prompt){$("#mainPrompt").focus();return;}
  const name=prompt.replace(/^(crea|realizza|sviluppa|vorrei)\s+(un'applicazione|un'app|una app|applicazione|app)?\s*/i,"").split(/[,.!?]/)[0].trim().slice(0,42)||"Nuovo progetto";
  const p={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),name:name.charAt(0).toUpperCase()+name.slice(1),description:prompt,updated:Date.now()};
  projects.push(p);save();renderProjects();$("#mainPrompt").value="";
  $("#createNotice").textContent="Progetto salvato. La generazione automatica del codice sarà attivata quando collegheremo il motore AI locale nella fase 2.";
  $("#createNotice").classList.add("show");
  setTimeout(()=>openProject(p.id),650);
});
document.addEventListener("click",e=>{
  const btn=e.target.closest(".open-project");
  if(btn)openProject(btn.dataset.id);
});
$("#allProjects").addEventListener("click",()=>page("projects"));
$("#refreshPreview").addEventListener("click",()=>{const b=$("#refreshPreview");b.textContent="✓";setTimeout(()=>b.textContent="↻",900);});
$("#projectDetails").addEventListener("click",()=>{
  if(currentProject)alert("Nome: "+currentProject.name+"\n\nDescrizione:\n"+currentProject.description+"\n\nStato: progetto salvato. Motore AI non ancora collegato.");
});
$("#exportProject").addEventListener("click",()=>{
  if(!currentProject)return;
  const blob=new Blob([JSON.stringify({name:currentProject.name,description:currentProject.description,created:currentProject.updated,stage:"Fase 1 - struttura e interfaccia"},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=currentProject.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".json";a.click();URL.revokeObjectURL(a.href);
});
$("#sendChat").addEventListener("click",()=>{
  const v=$("#chatPrompt").value.trim();if(!v)return;
  alert("Richiesta salvata come promemoria per la prossima fase AI:\n\n"+v);
  $("#chatPrompt").value="";
});
renderProjects();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
