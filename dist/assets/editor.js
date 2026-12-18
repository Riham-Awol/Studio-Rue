"use strict";
(() => {
 const design=getDesign(currentDesignID()); if(!design)return;
 const by=s=>document.querySelector(s),frame=by("#demo-frame"),panel=by("#editor-panel"),stage=by(".preview-stage");
 const lang=()=>window.RUE_LANG||"en", am=()=>lang()==="am";
 const L=(en,et)=>am()?et:en;
 let fields=[],brandNodes=[],doc=null,draft={values:{},email:"",title:""},saveTimer=0,dbPromise=null,active=false,loaded=false,revision=0;
 const key=()=>design.id+"-"+lang();
 function db(){
  if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{const req=indexedDB.open("studio-rue-client-drafts",1);req.onupgradeneeded=()=>req.result.createObjectStore("drafts");req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});
  return dbPromise;
 }
 async function readDraft(){try{const d=await db();return await new Promise((resolve,reject)=>{const r=d.transaction("drafts").objectStore("drafts").get(key());r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}catch{return null}}
 async function writeDraft(remove=false){try{const d=await db();await new Promise((resolve,reject)=>{const t=d.transaction("drafts","readwrite");const s=t.objectStore("drafts");remove?s.delete(key()):s.put(draft,key());t.oncomplete=resolve;t.onerror=()=>reject(t.error)});by("#editor-status").textContent=L("Draft saved on this device.","ረቂቁ በዚህ መሣሪያ ላይ ተቀምጧል።")}catch{by("#editor-status").textContent=L("Unable to save locally. Export before leaving.","ረቂቁ አልተቀመጠም። ከመውጣትዎ በፊት ያውርዱ።")}}
 function changed(){clearTimeout(saveTimer);by("#editor-status").textContent=L("Saving…","በማስቀመጥ ላይ…");saveTimer=setTimeout(writeDraft,350)}
 function E(tag,attrs={},str=""){const el=document.createElement(tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);el.textContent=str;return el}
 const groupNames={header:["Header & navigation","ራስጌ እና አሰሳ"],top:["Hero & introduction","መግቢያ"],work:["Portfolio / projects","ፖርትፎሊዮ / ፕሮጀክቶች"],services:["Services & skills","አገልግሎቶች እና ችሎታ"],about:["About","ስለ እኔ"],contact:["Contact form","የመገናኛ ቅጽ"],footer:["Footer","ግርጌ"],other:["Other content","ሌላ ይዘት"]};
 function group(el){const s=el.closest("header,section,footer");return s?.tagName==="HEADER"?"header":s?.tagName==="FOOTER"?"footer":s?.id||"other"}
 function path(el){let a=[];while(el&&el.id!=="root"){const p=el.parentElement;if(!p)break;a.unshift([...p.children].indexOf(el));el=p}return a.join(".")}
 const safeURL=value=>{const v=value.trim();if(!v||v.startsWith("#"))return v||"#";try{const u=new URL(v);return ["https:","http:","mailto:","tel:"].includes(u.protocol)?u.href:null}catch{return null}};
 function prepare(){
  doc=frame.contentDocument;if(!doc?.querySelector(".demo-nav"))return false;
  // Personalized pages have neither showroom branding nor language switch.
  doc.querySelector(".footer-meta a")?.remove();
  doc.querySelector(".footer-meta p").textContent="© "+new Date().getFullYear()+" "+brandName(design);
  brandNodes=[];
  // Stop automatic translation inside this frame after the initial localization. Client-entered words are preserved exactly.
  doc.documentElement.dataset.clientEditing="1";
  doc.querySelector("#sample-status").textContent=L("Use this form to prepare an email inquiry.","የኢሜይል ጥያቄ ለማዘጋጀት ይህን ቅጽ ይጠቀሙ።");
  doc.querySelector("#sample-contact button").textContent=L("Send inquiry","ጥያቄ ላክ");
  doc.querySelector("#contact>div>p:last-child").textContent=L("Tell me about your project. I look forward to hearing from you.","ስለ ፕሮጀክትዎ ይንገሩኝ። ከእርስዎ ለመስማት እጓጓለሁ።");
  const photoFields=[], textFields=[], attrFields=[];
  const root=doc.querySelector("#root"),walker=doc.createTreeWalker(root,4);
  for(let n=walker.nextNode();n;n=walker.nextNode()){
   const p=n.parentElement, raw=n.nodeValue.trim();if(!raw||!/[\p{L}\p{N}]/u.test(raw)||p.closest("dialog,[aria-hidden=true],.brand-mark,.brand-symbol,.monogram-mark,.footer-seal,.rue-language"))continue;
   if(p.closest(".brand-name")){brandNodes.push(n);continue}
   const id="t:"+path(p)+":"+[...p.childNodes].indexOf(n);
   textFields.push({id,group:group(p),kind:"text",label:p.matches("h1,h2,h3")?L("Heading","ርዕስ"):p.matches("a,button,summary")?L("Link / button text","የአዝራር ጽሑፍ"):p.matches("option,label")?L("Form text","የቅጽ ጽሑፍ"):p.closest(".brand-name")?L("Brand name","የንግድ ስም"):L("Text","ጽሑፍ"),value:raw,node:n,el:p,set:v=>{n.nodeValue=String(v)}});
  }
  for(const el of root.querySelectorAll("img")){
   const id="i:"+path(el);photoFields.push({id,group:group(el),kind:"image",label:L("Photo","ፎቶ"),value:el.src,el,set:v=>el.src=v});
   attrFields.push({id:"alt:"+path(el),group:group(el),kind:"text",label:L("Image description (alt text)","የፎቶ መግለጫ"),value:el.alt,el,set:v=>el.alt=v});
  }
  for(const el of root.querySelectorAll("[placeholder]"))attrFields.push({id:"p:"+path(el),group:group(el),kind:"text",label:L("Placeholder","ምሳሌ ጽሑፍ"),value:el.placeholder,el,set:v=>el.placeholder=v});
  for(const el of root.querySelectorAll("a[href]"))attrFields.push({id:"u:"+path(el),group:group(el),kind:"url",label:L("Link destination","የአገናኝ አድራሻ")+" — "+el.textContent.trim(),value:el.getAttribute("href"),el,set:v=>{const u=safeURL(v);if(u!==null)el.setAttribute("href",u)}});
  fields=[...textFields,...photoFields,...attrFields];
  // Preview clicks on external links are blocked; actual exported links work.
  root.addEventListener("click",e=>{
   const a=e.target.closest("a");if(a&&!a.getAttribute("href")?.startsWith("#")){e.preventDefault();e.stopImmediatePropagation()}
   const b=e.target.closest(".detail-button");if(b){e.preventDefault();e.stopImmediatePropagation();const card=b.closest(".work-card");const body=doc.querySelector("#dialog-body");body.replaceChildren(...[card.querySelector("img"),card.querySelector("h3"),card.querySelector("p")].map(n=>n.cloneNode(true)));doc.querySelector("#work-dialog").showModal()}
  },true);
  return true;
 }
 function update(field,value){draft.values[field.id]=value;field.set(value);changed()}
 function highlight(el){el?.scrollIntoView({block:"center",behavior:"smooth"});if(el?.animate)el.animate([{outline:"3px solid #78a644",outlineOffset:"4px"},{outline:"0 solid transparent",outlineOffset:"0"}],{duration:1250})}
 function fieldControl(f,i){
  const box=E("div",{class:"edit-field"}),label=E("label",{for:"f-"+i},f.label);box.append(label);
  const value=draft.values[f.id]??f.value;
  if(f.kind==="image"){
   const preview=E("img",{src:value,alt:"",class:"edit-image-preview"});const upload=E("input",{type:"file",accept:"image/png,image/jpeg,image/webp,image/gif",id:"f-"+i});
   const hint=E("small",{},L("PNG, JPG, WebP or GIF · max 5 MB","PNG፣ JPG፣ WebP ወይም GIF · እስከ 5 MB"));
   upload.addEventListener("change",()=>{const file=upload.files[0];if(!file)return;if(!["image/png","image/jpeg","image/webp","image/gif"].includes(file.type)||file.size>5*1024*1024){alert(L("Choose a supported image under 5 MB.","ከ5 MB በታች የሆነ ፎቶ ይምረጡ።"));upload.value="";return}const reader=new FileReader();reader.onload=()=>{update(f,reader.result);preview.src=reader.result;highlight(f.el)};reader.readAsDataURL(file)});
   const reset=E("button",{type:"button",class:"edit-small"},L("Restore original photo","የመጀመሪያ ፎቶ መልስ"));reset.onclick=()=>{delete draft.values[f.id];f.set(f.value);preview.src=f.value;upload.value="";changed()};
   box.append(preview,upload,hint,reset);
  }else{
   const input=E(f.kind==="text"&&value.length>65?"textarea":"input",{id:"f-"+i,rows:"3",type:"text"});input.value=value;
   input.onfocus=()=>highlight(f.el);
   input.oninput=()=>{if(f.kind==="url"&&safeURL(input.value)===null){input.setCustomValidity(L("Use a full https://, mailto:, tel: or # link.","ሙሉ https://፣ mailto:፣ tel: ወይም # አገናኝ ይጠቀሙ።"));input.reportValidity();return}input.setCustomValidity("");update(f,input.value)};
   box.append(input);
  }return box;
 }
 function applyBrand(value){
  for(const node of brandNodes)node.nodeValue=value;
  const letters=value.trim().split(/\s+/).filter(Boolean).map(x=>Array.from(x)[0]).join("").slice(0,2).toUpperCase();
  doc.querySelectorAll(".brand-mark,.monogram-mark,.footer-seal").forEach(el=>el.textContent=letters);
  const copy=fields.find(f=>f.el.matches(".footer-meta p"));
  if(copy&&!Object.hasOwn(draft.values,copy.id)){copy.set("© "+new Date().getFullYear()+" "+value);const control=by("#f-"+fields.indexOf(copy));if(control)control.value="© "+new Date().getFullYear()+" "+value}
 }
 function showFields(){
  const holder=by("#edit-fields");holder.replaceChildren();
  for(const [g,names] of Object.entries(groupNames)){
   const list=fields.filter(f=>f.group===g);if(!list.length)continue;const groupEl=E("details",{class:"edit-group",...(g==="top"?{open:""}:{})});const title=E("summary",{},L(...names)+" ("+list.length+")");groupEl.append(title);
   groupEl.addEventListener("toggle",()=>{if(groupEl.open){highlight(list[0].el)}});
   list.forEach(f=>groupEl.append(fieldControl(f,fields.indexOf(f))));holder.append(groupEl);
  }
  by("#edit-brand").value=draft.brand??brandName(design);
  by("#edit-brand").oninput=e=>{draft.brand=e.target.value;applyBrand(draft.brand);changed()};
  by("#edit-title").value=draft.title||doc.title;
  by("#edit-email").value=draft.email||"";
  by("#edit-title").oninput=e=>{draft.title=e.target.value;doc.title=e.target.value;changed()};
  by("#edit-email").oninput=e=>{draft.email=e.target.value;changed()};
 }
 async function setup(){
  const rev=++revision; loaded=false;
  if(!prepare())return;
  const saved=await readDraft(); if(rev!==revision)return;
  draft=saved||{values:{},email:"",title:doc.title};draft.values??={};
  for(const f of fields)if(Object.hasOwn(draft.values,f.id))f.set(draft.values[f.id]);
  if(draft.title)doc.title=draft.title;
  showFields();if(draft.brand!==undefined)applyBrand(draft.brand);loaded=true;by("#download-site").disabled=false;by("#deploy-site").disabled=false;
 }
 function toggle(force){
  active=force??!active;panel.hidden=!active;document.body.classList.toggle("editing",active);
  by("#edit-design").setAttribute("aria-pressed",String(active));by("#edit-design").textContent=active?L("Close editor","ማስተካከያ ዝጋ"):L("Customize","አስተካክል");
  if(active&&!loaded){setup()}else if(!active){clearTimeout(saveTimer);if(loaded)writeDraft()}
  const u=new URL(location.href);active?u.searchParams.set("edit","1"):u.searchParams.delete("edit");history.replaceState(null,"",u);
 }
 by("#edit-design").onclick=()=>toggle();
 window.rueBeforeLanguageChange=async()=>{if(loaded){clearTimeout(saveTimer);await writeDraft()}};
 frame.addEventListener("load",()=>{if(active)setup()});
 by("#reset-draft").onclick=async()=>{if(!confirm(L("Reset all edits for this design and language?","ሁሉንም ማስተካከያዎች ወደ መጀመሪያ ልመልስ?")))return;clearTimeout(saveTimer);await writeDraft(true);loaded=false;by("#download-site").disabled=true;by("#deploy-site").disabled=true;frame.src=frame.src};
 // Standalone export: freeze the actual rendered content, bundle fonts/styles and image files,
 // and replace demo-only behavior with a real local contact draft and portfolio details.
 const exportJS=String.raw`(()=>{
 const header=document.querySelector(".demo-nav");
 const fit=()=>document.body.style.setProperty("--nav",header.offsetHeight+"px");fit();new ResizeObserver(fit).observe(header);
 document.querySelectorAll(".mobile-menu nav a").forEach(a=>a.addEventListener("click",()=>a.closest("details").open=false));
 document.querySelectorAll(".service-link").forEach((a,i)=>a.addEventListener("click",()=>{const s=document.querySelector("#sample-service");if(s)s.selectedIndex=Math.min(i+1,s.options.length-1)}));
 document.querySelectorAll(".detail-button").forEach(b=>b.addEventListener("click",()=>{const card=b.closest(".work-card"),body=document.querySelector("#dialog-body");body.replaceChildren(...[card.querySelector("img"),card.querySelector("h3"),card.querySelector("p")].map(n=>n.cloneNode(true)));document.querySelector("#work-dialog").showModal()}));
 document.querySelector("#close-dialog")?.addEventListener("click",()=>document.querySelector("#work-dialog").close());
 document.querySelector("#sample-contact")?.addEventListener("submit",e=>{e.preventDefault();const email=e.currentTarget.dataset.email,status=document.querySelector("#sample-status"),values=[...e.currentTarget.querySelectorAll("input,select,textarea")].map(el=>el.value);const am=document.documentElement.lang==="am";if(!email){status.textContent=am?"የመገናኛ ኢሜይል አልተዘጋጀም።":"A contact email has not been configured.";return}location.href="mailto:"+email+"?subject="+encodeURIComponent(am?"የድረ ገጽ ጥያቄ":"Website inquiry")+"&body="+encodeURIComponent(values.join("\n\n"));status.textContent=am?"በኢሜይል መተግበሪያዎ ውስጥ ጥያቄውን ይላኩ።":"Review and send the inquiry in your email app."});
 })();`;
 async function dataURL(url){if(url.startsWith("data:"))return url;const r=await fetch(url);if(!r.ok)throw Error("Image fetch failed");const b=await r.blob();return await new Promise((res,rej)=>{const reader=new FileReader();reader.onload=()=>res(reader.result);reader.onerror=rej;reader.readAsDataURL(b)})}
 async function exportFiles(){
  if(!loaded)throw Error("Wait for website preview.");
  if(!by("#edit-email").checkValidity()){by("#edit-email").reportValidity();throw Error("Enter a valid contact email.")}
  const clone=doc.documentElement.cloneNode(true);clone.lang=lang();clone.removeAttribute("data-root");clone.removeAttribute("data-design");clone.removeAttribute("data-client-editing");clone.querySelector("body").classList.remove("preview-embed","cover-mode");clone.querySelector("body").style.removeProperty("--nav");
  clone.querySelectorAll("script,link[rel=stylesheet],link[rel=icon],meta[name=robots],.rue-language").forEach(n=>n.remove());
  clone.querySelector("title").textContent=draft.title||doc.title;
  clone.querySelector("#sample-contact").dataset.email=draft.email.trim();
  clone.querySelector("#work-dialog")?.removeAttribute("open");
  const css=await Promise.all(["sample.css","sample-chrome.css","sample-extra.css"].map(async n=>{const r=await fetch(ROOT+"assets/"+n);if(!r.ok)throw Error("Stylesheet unavailable");return r.text()}));
  const style=doc.createElement("style");style.textContent=css.join("\n")+'\nhtml[lang=am] body{--head: "Noto Sans Ethiopic", Nyala, sans-serif;--body:"Noto Sans Ethiopic",Nyala,sans-serif}html[lang=am] h1,html[lang=am] h2{letter-spacing:0;line-height:1.18}';clone.querySelector("head").append(style);
  const originals=[...doc.querySelectorAll("img")], copies=[...clone.querySelectorAll("img")],cache=new Map();
  await Promise.all(copies.map(async(img,i)=>{const src=originals[i].src;if(!cache.has(src))cache.set(src,dataURL(src));img.src=await cache.get(src);img.removeAttribute("loading")}));
  const script=doc.createElement("script");script.textContent=exportJS;clone.querySelector("body").append(script);
  const html="<!doctype html>\n"+clone.outerHTML;
  return {"index.html":html,"vercel.json":JSON.stringify({framework:null,buildCommand:null,outputDirectory:"."},null,2),"README.txt":"STUDIO RUE — YOUR PERSONAL WEBSITE\n\nOpen index.html to preview. Your photos and styles are embedded.\nDeploy: open https://vercel.com/new and choose the extracted project folder, if offered, or upload these files to your own GitHub repository and import it in Vercel. Select Other framework, no build command, root output directory.\nThe form opens the visitor's email app if you configured a contact email. No backend or payments are included.\n\nድረ ገጽዎን በ index.html ይክፈቱ። ከዚያ https://vercel.com/new ላይ ፋይሎቹን ይጫኑ ወይም GitHub መዝገብዎን ያገናኙ።\n"};
 }
 // ZIP store format, with CRC32 and local + central directory headers.
 function zip(files){
  const enc=new TextEncoder(),parts=[],central=[];let off=0,cs=0;
  const crc=b=>{let c=-1;for(const x of b){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^-1)>>>0};
  for(const [name,content] of Object.entries(files)){const n=enc.encode(name),b=enc.encode(content),sum=crc(b);const a=new Uint8Array(30+n.length),v=new DataView(a.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint32(14,sum,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);a.set(n,30);parts.push(a,b);
   const c=new Uint8Array(46+n.length),cv=new DataView(c.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x800,true);cv.setUint32(16,sum,true);cv.setUint32(20,b.length,true);cv.setUint32(24,b.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,off,true);c.set(n,46);central.push(c);off+=a.length+b.length;cs+=c.length;
  }const end=new Uint8Array(22),ev=new DataView(end.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,central.length,true);ev.setUint16(10,central.length,true);ev.setUint32(12,cs,true);ev.setUint32(16,off,true);return new Blob([...parts,...central,end],{type:"application/zip"});
 }
 async function download(){const btn=by("#download-site");btn.disabled=true;by("#editor-status").textContent=L("Preparing your website…","ድረ ገጽዎን በማዘጋጀት ላይ…");try{const files=await exportFiles(),url=URL.createObjectURL(zip(files)),a=E("a",{href:url,download:design.id+"-website.zip"});a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);by("#editor-status").textContent=L("Website ZIP downloaded. Extract it before deploying.","ድረ ገጹ ወርዷል። ከማስተናገድዎ በፊት ZIP ይፍቱ።");return true}catch(e){by("#editor-status").textContent=L("Export failed: ","ማውረድ አልተሳካም፦ ")+e.message;return false}finally{btn.disabled=false}}
 by("#download-site").onclick=download;
 by("#deploy-site").onclick=()=>by("#deploy-dialog").showModal();
 by("#deploy-download").onclick=download;
 by("#close-deploy").onclick=()=>by("#deploy-dialog").close();
 if(new URLSearchParams(location.search).has("edit"))toggle(true);
})();
