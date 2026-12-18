"use strict";
const $=s=>document.querySelector(s);
const params=new URLSearchParams(location.search);
const state={sector:STUDIO.sectors.some(x=>x.id===params.get("sector"))?params.get("sector"):"",role:ROLES.some(x=>x.id===params.get("role"))?params.get("role"):"",style:"",query:"",limit:12,onlySaved:false,sort:"featured"};
let saved=new Set();try{saved=new Set(JSON.parse(localStorage.getItem("studio-rue-saved")||"[]"))}catch{}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mini=d=>`<div class="mini ${d.style.id}" aria-hidden="true"><div class="mini-nav"><b>${esc(brandName(d))}</b><span>About &nbsp; Work &nbsp; Contact</span></div><div class="mini-content"><div class="mini-text"><h4>${esc(d.role.headline)}</h4><small>${esc(d.role.name)} · Portfolio & Services</small><span class="mini-cta">Explore my work</span></div><img src="${asset(d.role.image)}" alt="" loading="lazy"></div><div class="mini-footer"><span>${esc(d.role.features[0])}</span><span>${esc(d.role.features[1])}</span><span>${esc(d.role.features[2])}</span></div></div>`;
$("#hero-count").textContent=DESIGNS.length+"";
$("#hero-careers").textContent=ROLES.length+"";
$("#year").textContent=new Date().getFullYear();
$("#hero-art").innerHTML=["nail-technician-editorial","video-editor-noir","ugc-creator-bold"].map(id=>`<a class="hero-demo" href="demo.html?id=${id}" aria-label="Preview ${esc(getDesign(id).role.name)} design">${mini(getDesign(id))}</a>`).join("");
$("#sector-grid").innerHTML=STUDIO.sectors.map(s=>`<button class="sector-card" data-sector="${s.id}"><img src="${asset(s.image)}" alt="" loading="lazy"><div class="sector-body"><h3>${esc(s.name)}</h3><p>${esc(s.description)}</p><span class="sector-count">${s.roles.length} professions · ${s.roles.length*STUDIO.styles.length} designs</span></div></button>`).join("");
const roleOptions=roles=>roles.map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join("");
$("#request-profession").innerHTML='<option value="">Choose a profession</option>'+roleOptions(ROLES)+'<option value="other">Other profession</option>';
$("#style-filter").innerHTML='<option value="">All styles</option>'+STUDIO.styles.map(s=>`<option value="${s.id}">${esc(s.type)}</option>`).join("");
function renderFilters(){
 $("#category-tabs").innerHTML=[{id:"",short:"All industries"},...STUDIO.sectors].map(s=>`<button class="chip" data-category="${s.id}" aria-pressed="${state.sector===s.id}">${esc(s.short)}</button>`).join("");
 const roles=state.sector?ROLES.filter(r=>r.sector===state.sector):ROLES;
 if(state.role&&!roles.some(r=>r.id===state.role))state.role="";
 $("#role-filter").innerHTML='<option value="">All professions</option>'+roleOptions(roles);
 $("#role-filter").value=state.role;
}
function updateURL(){const p=new URLSearchParams();if(state.sector)p.set("sector",state.sector);if(state.role)p.set("role",state.role);history.replaceState(null,"",location.pathname+(p.size?"?"+p:"")+location.hash)}
function render(){
 const query=state.query.trim().toLowerCase();
 let d=DESIGNS.filter(d=>(!state.sector||d.role.sector===state.sector)&&(!state.role||d.role.id===state.role)&&(!state.style||d.style.id===state.style)&&(!state.onlySaved||saved.has(d.id))&&(!query||[d.role.name,d.name,d.style.type,d.role.sectorName,d.role.headline,...d.role.services].join(" ").toLowerCase().includes(query)));
 if(state.sort==="low")d.sort((a,b)=>a.price-b.price);if(state.sort==="high")d.sort((a,b)=>b.price-a.price);if(state.sort==="az")d.sort((a,b)=>(a.role.name+a.name).localeCompare(b.role.name+b.name));
 if(state.sort==="featured"&&!state.role&&!query&&!state.onlySaved&&!state.style){const featured=["nail-technician-editorial","ugc-creator-bold","video-editor-noir","software-developer-minimal","wedding-planner-editorial","social-media-manager-bold","photographer-noir","hair-stylist-minimal","personal-trainer-bold","fashion-designer-editorial","qa-engineer-minimal","real-estate-agent-noir"];const priority=x=>featured.includes(x.id)?featured.indexOf(x.id):100+x.index;d.sort((a,b)=>priority(a)-priority(b))}
 $("#results-count").textContent=`Showing ${Math.min(d.length,state.limit)} of ${d.length} designs`;
 $("#favorites-toggle").setAttribute("aria-pressed",String(state.onlySaved));$("#favorites-toggle").textContent=(state.onlySaved?"♥":"♡")+" Saved designs ("+saved.size+")";
 $("#design-grid").innerHTML=d.slice(0,state.limit).map(d=>`<article class="design-card"><a class="preview-thumb" href="demo.html?id=${d.id}" style="background:${d.role.color}" aria-label="Preview ${esc(d.name)} for ${esc(d.role.name)}">${mini(d)}</a><button class="save-design" data-save="${d.id}" aria-pressed="${saved.has(d.id)}" aria-label="${saved.has(d.id)?"Remove saved":"Save"} ${esc(d.name)} for ${esc(d.role.name)}">${saved.has(d.id)?"♥":"♡"}</button><div class="design-info"><div class="tagline"><span>${esc(d.role.name)}</span><span>${esc(d.style.type)}</span></div><h3>${esc(d.name)}</h3><p>${esc(d.role.features.join(" · "))}</p><div class="card-bottom"><span class="price">From $${d.price}</span><a class="btn btn-dark" href="demo.html?id=${d.id}">Live preview</a><a class="btn btn-outline" href="?design=${d.id}#request">Choose</a></div></div></article>`).join("")||'<div class="empty"><h3>No designs found</h3><p>Try another search or reset the filters.</p></div>';
 $("#load-more").hidden=d.length<=state.limit;
}
function refresh(){state.limit=12;renderFilters();render();updateURL()}
$("#sector-grid").addEventListener("click",e=>{const b=e.target.closest("[data-sector]");if(!b)return;state.sector=b.dataset.sector;state.role="";state.query="";$("#search").value="";refresh();location.hash="designs"});
$("#category-tabs").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b){state.sector=b.dataset.category;state.role="";refresh()}});
$("#role-filter").addEventListener("change",e=>{state.role=e.target.value;refresh()});
$("#style-filter").addEventListener("change",e=>{state.style=e.target.value;refresh()});
$("#sort").addEventListener("change",e=>{state.sort=e.target.value;refresh()});
$("#search").addEventListener("input",e=>{state.query=e.target.value;state.limit=12;render()});
$("#favorites-toggle").addEventListener("click",()=>{state.onlySaved=!state.onlySaved;state.limit=12;render()});
$("#reset-filters").addEventListener("click",()=>{Object.assign(state,{sector:"",role:"",style:"",query:"",limit:12,onlySaved:false,sort:"featured"});$("#search").value="";$("#style-filter").value="";$("#sort").value="featured";refresh()});
$("#load-more").addEventListener("click",()=>{state.limit+=12;render()});
$("#design-grid").addEventListener("click",e=>{const b=e.target.closest("[data-save]");if(!b)return;const id=b.dataset.save;if(saved.has(id))saved.delete(id);else saved.add(id);try{localStorage.setItem("studio-rue-saved",JSON.stringify([...saved]))}catch{};render()});
const design=getDesign(params.get("design"));
if(design){$("#request-design").value=design.name+" — "+design.role.name+" ("+design.id+")";$("#request-profession").value=design.role.id}
document.querySelectorAll(".plan-select").forEach(a=>a.addEventListener("click",()=>{$("#request-package").value=a.dataset.plan}));
$(".menu-toggle").addEventListener("click",()=>{const b=$(".menu-toggle"),open=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",String(!open));$(".topbar nav").classList.toggle("open",!open)});
$(".topbar nav").addEventListener("click",()=>{$(".topbar nav").classList.remove("open");$(".menu-toggle").setAttribute("aria-expanded","false")});
function downloadText(text){const url=URL.createObjectURL(new Blob([text],{type:"text/plain"}));const a=document.createElement("a");a.href=url;a.download="studio-rue-project-brief.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$("#inquiry").addEventListener("submit",e=>{
 e.preventDefault();const form=new FormData(e.target);const role=ROLES.find(r=>r.id===form.get("profession"));const brief=["Studio Rue — Project inquiry","Name: "+form.get("name"),"Email: "+form.get("email"),"Profession: "+(role?.name||"Other"),"Package: "+form.get("package"),"Design: "+(form.get("design")||"Not selected"),"Profile: "+(form.get("social")||"Not provided"),"Requirements: "+form.get("message")].join("\n");
 const output=$("#brief-output");output.hidden=false;output.innerHTML='<strong>Your project brief is ready.</strong><p>Copy or download this brief and send it in your conversation with Studio Rue.</p><textarea readonly aria-label="Prepared project brief"></textarea><div class="brief-actions"><button type="button" class="btn btn-dark" id="copy-brief">Copy brief</button><button type="button" class="btn btn-outline" id="download-brief">Download brief</button></div><span id="brief-status" role="status"></span>';output.querySelector("textarea").value=brief;
 $("#copy-brief").onclick=async()=>{try{await navigator.clipboard.writeText(brief);$("#brief-status").textContent="Copied to clipboard."}catch{output.querySelector("textarea").select();$("#brief-status").textContent="Select and copy the brief manually."}};
 $("#download-brief").onclick=()=>downloadText(brief);
 const {email,whatsapp,url}=STUDIO.contact;
 if(email||whatsapp||url){const a=document.createElement("a");a.className="btn btn-dark";a.textContent="Send your inquiry";a.href=email?"mailto:"+email+"?subject="+encodeURIComponent("Studio Rue project inquiry")+"&body="+encodeURIComponent(brief):whatsapp?"https://wa.me/"+whatsapp+"?text="+encodeURIComponent(brief):url;output.querySelector(".brief-actions").append(a)}
 output.scrollIntoView({behavior:"smooth",block:"nearest"});
});
renderFilters();render();
