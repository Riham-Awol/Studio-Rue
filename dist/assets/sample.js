"use strict";
const d=getDesign(currentDesignID());
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
if(!d){document.querySelector("#root").innerHTML='<div class="missing"><h1>Design not found</h1><p><a href="'+ROOT+'designs/">Return to Studio Rue</a></p></div>'}else{
 const coverMode=new URLSearchParams(location.search).has("cover");
 const r=d.role,s=d.style,brand=brandName(d),img=asset(r.image),isCareer=r.sector==="tech"&&!["architect","interior-designer","business-consultant","freelancer","recruiter"].includes(r.id);
 const action=isCareer?"Get in touch":["beauty","wellness"].includes(r.sector)?"Inquire about appointments":"Start a conversation";
 const workLabel=r.features[0],serviceLabel=r.features[1],contactLabel=r.features[2];
 const sector=STUDIO.sectors.find(x=>x.id===r.sector);
 const lead=isCareer?"Selected projects, skills and experience. Discover the work behind the profile.":`Personalized ${r.name.toLowerCase()} services, tailored to your vision and goals. Explore my work and find the right fit for you.`;
 const desc=[
  "An introduction to my approach, with options tailored to your individual goals.",
  "From the first conversation to the final details, with a focus on what matters to you.",
  "Flexible support for your project, with clear expectations and a considered process.",
  "Get in touch to discuss your needs and find the option that works best for you."
 ];
 const headline=esc(r.headline.replace(/[.!?]$/,""));
 document.body.className=s.id+" sector-"+r.sector+(new URLSearchParams(location.search).has("preview")?" preview-embed":"")+(coverMode?" cover-mode":"");
 document.body.style.cssText=themeStyle(d);
 document.title=brand+" — "+r.name;
 const initials=esc(brand.split(" ").filter(Boolean).map(x=>x[0]).join("").slice(0,2));
 const servicesName=isCareer?"Skills":"Services";
 const workName=isCareer?"Projects":"Work";
 const primaryLinks=[[workName,"#work"],[servicesName,"#services"],["About","#about"]];
 const navItems=items=>items.map(([label,url])=>`<a href="${url}">${esc(label)}</a>`).join("");
 const navLinks=(items=primaryLinks)=>`<nav class="site-links" aria-label="Demo site">${navItems(items)}</nav>`;
 const contactLink=(text=isCareer?"Contact":"Inquire",cls="demo-button nav-book")=>`<a class="${cls}" href="#contact">${text}</a>`;
 const logo=(kind="plain",role=false)=>`<a class="demo-brand brand-kind-${kind}" href="#top">${kind==="mark"?`<span class="brand-mark" aria-hidden="true">${initials}</span>`:kind==="symbol"?'<span class="brand-symbol" aria-hidden="true">✳</span>':kind==="technical"?'<span class="brand-symbol" aria-hidden="true">◆</span>':""}<span class="brand-copy"><span class="brand-name">${esc(brand)}<span class="brand-dot">.</span></span>${role?`<small>${esc(r.name)}</small>`:""}</span></a>`;
 const mobileMenu=()=>`<details class="mobile-menu"><summary>Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Mobile navigation">${navItems([...primaryLinks,["Contact","#contact"]])}</nav></details>`;
 const navs={
  editorial:`${logo("plain",true)}${navLinks()}${contactLink()}`,
  minimal:`${logo("plain")}${navLinks()}${contactLink("Contact","nav-book text-book")}${mobileMenu()}`,
  bold:`${logo("plain")}${navLinks()}${contactLink("Let's talk")}`,
  noir:`${logo("mark")}${navLinks()}${contactLink("Contact","demo-button nav-book outline-book")}${mobileMenu()}`,
  gallery:`<div class="gallery-header-top">${logo("plain")}<span class="header-role">${esc(r.name)}</span></div><div class="gallery-header-bottom">${navLinks()}${contactLink("Contact","nav-book text-book")}</div>`,
  monogram:`${logo("mark")}<nav class="site-links" aria-label="Demo site">${navItems([...primaryLinks,["Contact","#contact"]])}</nav>`,
  pop:`${logo("symbol")}${navLinks()}${contactLink("Say hello")}`,
  grid:`${logo("plain",true)}${navLinks()}${contactLink("Contact")}`,
  horizon:`<div class="horizon-header-top">${logo("plain")}<span class="header-role">${esc(r.name)}</span></div><div class="horizon-header-bottom">${navLinks()}${contactLink("Contact","nav-book text-book")}</div>`,
  blueprint:`${logo("technical",true)}${navLinks()}${contactLink("Contact")}`,
  split:`<div class="split-brand">${logo("plain",true)}</div><div class="split-nav">${navLinks()}${contactLink("Get in touch")}</div>`,
  spotlight:`${logo("mark")}${navLinks()}${contactLink("Let's talk","demo-button nav-book outline-book")}${mobileMenu()}`,
  journal:`<div class="journal-kicker"><span>${esc(r.name)}</span><a href="#contact">Contact</a></div>${logo("plain")}<nav class="site-links" aria-label="Demo site">${navItems([...primaryLinks,["Contact","#contact"]])}</nav>`,
  pulse:`${logo("symbol")}${navLinks()}${contactLink("Start here")}`,
  index:`${logo("plain",true)}${navLinks()}${contactLink("Contact","nav-book text-book")}${mobileMenu()}`
 };
 const nav=`<header class="demo-nav header-${s.id}">${navs[s.id]}</header>`;
 const kicker=`<p class="kicker">${esc(r.name)} · Independent ${isCareer?"professional":"studio"}</p>`;
 const title=`<h1>${headline}<span>.</span></h1>`;
 const intro=`<p class="lead">${esc(lead)}</p>`;
 const links=`<div class="hero-links"><a class="demo-button" href="#contact">${action}</a><a class="quiet-link" href="#work">${isCareer?"Explore projects":"View my work"}</a></div>`;
 const heroText=`<div class="hero-text">${kicker}${title}${intro}${links}</div>`;
 const picture=(cls="",label="")=>`<div class="hero-image ${cls}"><img src="${img}" alt="Illustrative ${esc(r.name.toLowerCase())} portfolio image" loading="eager">${label?`<span class="image-label">${esc(label)}</span>`:""}</div>`;
 const quick=`<div class="quick-services">${r.services.slice(0,3).map(x=>`<a href="#services">${esc(x)}</a>`).join("")}</div>`;
 const photos=`<div class="photo-wall">${picture("wall-main")}${picture("wall-detail")}${picture("wall-wide")}</div>`;
 const h = {
  editorial: `<section class="sample-hero editorial-hero" id="top">${heroText}${picture("arch",r.name)}</section>`,
  minimal: `<section class="sample-hero minimal-hero" id="top">${heroText}${picture("profile-picture","Selected work")}<div class="mini-contact">${quick}</div></section>`,
  bold: `<section class="sample-hero bold-hero" id="top">${heroText}${picture("poster-image")}<div class="bold-ribbon">${esc(r.services.join("  •  "))}</div></section>`,
  noir: `<section class="sample-hero noir-hero" id="top">${picture("full-image")}${heroText}</section>`,
  gallery: `<section class="sample-hero gallery-hero" id="top"><div class="gallery-copy">${kicker}${title}${intro}${links}</div>${photos}</section>`,
  monogram: `<section class="sample-hero monogram-hero" id="top"><div class="monogram-photo left-photo">${picture()}</div><div class="monogram-copy"><div class="monogram-mark">${esc(brand.split(" ").map(x=>x[0]).join("").slice(0,2))}</div>${kicker}${title}${intro}${links}<p class="monogram-line">${esc(r.features.slice(0,2).join(" · "))}</p></div><div class="monogram-photo right-photo">${picture()}</div></section>`,
  pop: `<section class="sample-hero pop-hero" id="top"><div class="pop-copy">${kicker}${title}${intro}${links}</div><div class="pop-visual"><div class="pop-shape one"></div><div class="pop-shape two"></div>${picture("pop-photo")}<div class="pop-note">${esc(r.features[0])} <span>✳</span></div></div></section>`,
  grid: `<section class="sample-hero grid-hero" id="top"><div class="grid-cell grid-intro">${kicker}${title}${intro}${links}</div><div class="grid-cell grid-photo">${picture()}</div><div class="grid-cell grid-services"><p class="kicker">${isCareer?"Capabilities":"Explore services"}</p>${quick}</div><div class="grid-cell grid-about"><p class="kicker">The approach</p><h3>Thoughtful work, personal attention.</h3><a class="quiet-link" href="#about">Meet the professional</a></div></section>`,
  horizon: `<section class="sample-hero horizon-hero" id="top"><div class="horizon-top">${kicker}${title}<div class="horizon-side">${intro}${links}</div></div>${picture("panorama")}</section>`,
  blueprint: `<section class="sample-hero blueprint-hero" id="top"><aside class="blueprint-rail"><p class="kicker">${esc(r.name)}</p><div class="blueprint-symbol" aria-hidden="true">◆</div>${quick}<a href="#work">Selected work</a></aside><div class="blueprint-copy">${kicker}${title}${intro}${links}</div><div class="blueprint-photo">${picture()}<p>${esc(r.features[0])} / ${esc(r.features[1])}</p></div></section>`,
  split: `<section class="sample-hero split-hero" id="top"><div class="split-photo">${picture("split-image")}<span class="split-caption">${esc(workLabel)}</span></div><div class="split-copy">${heroText}<div class="split-service-strip">${quick}</div></div></section>`,
  spotlight: `<section class="sample-hero spotlight-hero" id="top">${picture("spotlight-image")}<div class="spotlight-message">${kicker}${title}${intro}${links}</div></section>`,
  journal: `<section class="sample-hero journal-hero" id="top"><div class="journal-headline">${kicker}${title}</div><div class="journal-story">${picture("journal-photo")}<div class="journal-copy">${intro}${links}</div></div><div class="journal-services">${r.services.slice(0,3).map(a=>`<a href="#services">${esc(a)}</a>`).join("")}</div></section>`,
  pulse: `<section class="sample-hero pulse-hero" id="top"><div class="pulse-top"><div class="pulse-title">${kicker}${title}</div><div class="pulse-photo">${picture()}</div></div><div class="pulse-main"><div class="pulse-intro">${intro}${links}</div><nav class="pulse-services" aria-label="Featured services">${r.services.slice(0,3).map(x=>`<a href="#services">${esc(x)} <span aria-hidden="true">+</span></a>`).join("")}</nav></div></section>`,
  index: `<section class="sample-hero index-hero" id="top"><article class="index-profile"><div class="index-avatar">${picture()}</div>${kicker}${title}${intro}${links}</article><div class="index-directory"><h2>${isCareer?"Selected capabilities":"Explore my services"}</h2>${r.services.map((a,i)=>`<a class="index-item" href="#services"><span>${esc(a)}</span><span class="index-icon" aria-hidden="true">+</span></a>`).join("")}<a class="quiet-link" href="#work">${esc(workLabel)}</a></div></section>`
 };
 const services=`<section class="sample-section services" id="services"><div class="sec-head"><p class="kicker">${isCareer?"What I do":"What I offer"}</p><h2>${isCareer?"My expertise":esc(serviceLabel==="Services"?"Services & offerings":serviceLabel)}</h2><p>${isCareer?"A snapshot of capabilities. Replace these examples with your actual experience.":"Discover the range of services available, with an option to inquire about your project."}</p></div><div class="service-list">${r.services.map((a,i)=>`<article class="service"><div><h3>${esc(a)}</h3><p>${esc(desc[i])}</p></div><a class="service-link" data-service="${esc(a)}" href="#contact">${isCareer?"Discuss":"Inquire"}</a></article>`).join("")}</div></section>`;
 const work=`<section class="sample-section work" id="work"><div class="sec-head"><p class="kicker">Selected work</p><h2>${esc(workLabel)}.</h2><p>Illustrative portfolio content — the real website will feature your own work and accomplishments.</p></div><div class="work-grid">${r.services.slice(0,3).map((a,i)=>`<article class="work-card"><div class="work-picture crop-${i}"><img src="${img}" alt="Illustrative brand image" loading="lazy"></div><div class="work-info"><span class="kicker">Example project</span><h3>${esc(a)}</h3><p>${i===0?"Feature your approach and attention to detail.":i===1?"Showcase work that reflects your unique style.":"Share a selected project or experience."}</p><button type="button" class="quiet-link detail-button" data-detail="${i}">View details</button></div></article>`).join("")}</div></section>`;
 const about=`<section class="sample-section about" id="about"><div class="about-image"><img src="${img}" alt="Illustrative brand imagery" loading="lazy"></div><div class="about-copy"><p class="kicker">About</p><h2>${isCareer?"More than a résumé.":"Thoughtful work. A personal touch."}</h2><p>This is where your story comes to life. Introduce yourself, describe your background and share what inspires your work as a ${esc(r.name.toLowerCase())}.</p><p>Present your values, expertise and unique approach in your own words.</p><a class="demo-button" href="#contact">Let's connect</a></div></section>`;
 const contact=`<section class="sample-section contact" id="contact"><div><p class="kicker">${esc(contactLabel)}</p><h2>${isCareer?"Let's connect.":"Let's create something together."}</h2><p>Tell us what you have in mind. In a customized site, this form can connect to your preferred inquiry or booking service.</p></div><form id="sample-contact"><label>Name<input required placeholder="Your name" autocomplete="name"></label><label>Email<input required type="email" placeholder="Email address" autocomplete="email"></label><label>${isCareer?"Topic":"Service"}<select id="sample-service"><option>General inquiry</option>${r.services.map(a=>`<option>${esc(a)}</option>`).join("")}</select></label><label>Message<textarea required rows="3" placeholder="Tell me more…"></textarea></label><button class="demo-button" type="submit">Preview inquiry</button><p class="form-status" id="sample-status" aria-live="polite">Demo mode — no message is sent.</p></form></section>`;
 const orders={editorial:about+services+work,minimal:services+work+about,bold:work+services+about,noir:work+about+services,gallery:work+services+about,monogram:about+work+services,pop:services+about+work,grid:services+work+about,horizon:work+about+services,blueprint:services+about+work,split:about+work+services,spotlight:work+services+about,journal:work+about+services,pulse:services+work+about,index:services+about+work};
 const footerBrand=(kind="plain")=>`<div class="footer-identity">${logo(kind)}<p class="footer-role">${esc(r.name)}</p></div>`;
 const footerLinks=(title,items)=>`<nav class="footer-links" aria-label="${esc(title)}"><h3>${esc(title)}</h3>${navItems(items)}</nav>`;
 const footerExplore=()=>footerLinks("Explore",[[workLabel,"#work"],[servicesName,"#services"],["About","#about"],["Contact","#contact"]]);
 const footerServices=()=>footerLinks(isCareer?"Expertise":"Services",r.services.slice(0,3).map(a=>[a,"#services"]));
 const footerInline=()=>`<nav class="footer-inline" aria-label="Footer navigation">${navItems([...primaryLinks,["Contact","#contact"]])}</nav>`;
 const footerMeta=`<div class="footer-meta"><p>Illustrative website demo by Studio Rue</p><a href="${requestURL(d)}" target="_top">Personalize this design</a></div>`;
 const footerCTA=(heading="Let's connect.",button="Get in touch")=>`<div class="footer-cta"><h2>${heading}</h2><a class="demo-button" href="#contact">${button}</a></div>`;
 const footerArt=(cls="")=>`<div class="footer-art ${cls}" aria-hidden="true"><img loading="lazy" src="${img}" alt=""></div>`;
 const footers={
  editorial:`<div class="footer-editorial-main">${footerBrand()}${footerExplore()}${footerServices()}<div class="footer-editorial-cta">${footerCTA("Let's talk about your project.")}</div></div>`,
  minimal:`<div class="footer-minimal-main">${footerBrand()}${footerInline()}</div>`,
  bold:`<div class="footer-bold-poster">${footerCTA("LET'S GET TO WORK.","Start a project.")}</div><div class="footer-bold-nav">${footerBrand()}${footerInline()}</div>`,
  noir:`<div class="footer-noir-main"><div class="footer-noir-intro">${footerBrand("mark")}${footerCTA("Make something memorable.")}</div><div class="footer-noir-links">${footerExplore()}${footerServices()}</div></div>`,
  gallery:`<div class="footer-gallery-main">${footerArt()}<div class="footer-gallery-info">${footerBrand()}${footerExplore()}<a class="quiet-link" href="#contact">Get in touch</a></div></div>`,
  monogram:`<div class="footer-monogram-main"><div class="footer-seal" aria-hidden="true">${initials}</div>${footerBrand()}${footerInline()}<a class="quiet-link" href="#contact">Get in touch</a></div>`,
  pop:`<div class="footer-pop-main"><div class="footer-pop-brand">${footerBrand("symbol")}${footerInline()}</div><div class="footer-pop-cta">${footerCTA("Good things start here.","Say hello")}</div></div>`,
  grid:`<div class="footer-grid-main"><div class="footer-grid-brand">${footerBrand()}</div><div class="footer-grid-links">${footerExplore()}</div><div class="footer-grid-services">${footerServices()}</div><div class="footer-grid-cta">${footerCTA("Have a project?")}</div></div>`,
  horizon:`<div class="footer-horizon-banner">${footerArt()}${footerCTA("Let's make it happen.")}</div><div class="footer-horizon-main">${footerBrand()}${footerInline()}</div>`,
  blueprint:`<div class="footer-blueprint-main"><div class="footer-blueprint-brand">${footerBrand("technical")}<a class="demo-button" href="#contact">Get in touch</a></div>${footerExplore()}${footerServices()}</div>`,
  split:`<div class="footer-split-main"><div class="footer-split-copy">${footerBrand()}${footerCTA("Let's work together.")}</div><div class="footer-split-nav">${footerExplore()}${footerServices()}</div></div>`,
  spotlight:`<div class="footer-spotlight-main">${footerArt()}${footerBrand("mark")}${footerCTA("Ready to create something?")}${footerInline()}</div>`,
  journal:`<div class="footer-journal-main">${footerBrand()}${footerInline()}<div class="footer-journal-col">${footerExplore()}${footerServices()}</div></div>`,
  pulse:`<div class="footer-pulse-top">${footerCTA("LET'S MAKE IT HAPPEN.","Contact")}</div><div class="footer-pulse-bottom">${footerBrand("symbol")}${footerInline()}</div>`,
  index:`<div class="footer-index-main"><div>${footerBrand()}<a class="quiet-link" href="#contact">Get in touch</a></div>${footerExplore()}${footerServices()}</div>`
 };
 const footer=`<footer class="demo-footer footer-${s.id}">${footers[s.id]}${footerMeta}</footer>`;
 document.querySelector("#root").innerHTML=nav+h[s.id]+(coverMode?"":orders[s.id]+contact+footer+`<dialog id="work-dialog"><div id="dialog-body"></div><button class="demo-button" id="close-dialog" type="button">Close</button></dialog>`);
 // The actual navigation height is subtracted from the full-screen hero, rather
 // than assuming every style has an identical header or mobile safe area.
 const header=document.querySelector(".demo-nav");
 const updateHeaderHeight=()=>document.body.style.setProperty("--nav",header.offsetHeight+"px");
 updateHeaderHeight();
 new ResizeObserver(updateHeaderHeight).observe(header);
 if(!coverMode){
 document.querySelectorAll(".mobile-menu nav a").forEach(a=>a.addEventListener("click",()=>a.closest("details").open=false));
 document.querySelectorAll(".service-link").forEach(a=>a.addEventListener("click",()=>document.querySelector("#sample-service").value=a.dataset.service));
 document.querySelectorAll(".detail-button").forEach(b=>b.addEventListener("click",()=>{const i=Number(b.dataset.detail),a=r.services[i];document.querySelector("#dialog-body").innerHTML=`<img src="${img}" alt=""><p class="kicker">Example project</p><h2>${esc(a)}</h2><p>Replace this example with a real case study, images, project details or outcomes that you have permission to share.</p>`;document.querySelector("#work-dialog").showModal()}));
 document.querySelector("#close-dialog").addEventListener("click",()=>document.querySelector("#work-dialog").close());
 document.querySelector("#sample-contact").addEventListener("submit",e=>{e.preventDefault();document.querySelector("#sample-status").textContent="This demo form works locally. No message was sent. Your own contact method can be connected during customization."});
 }
}
