const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const base=path.join(__dirname,"../dist");const ctx={window:{}};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(base,"assets/catalog.js"),"utf8"),ctx);
const roles=ctx.ROLES,designs=ctx.DESIGNS;
assert(roles.length>=90);assert.equal(ctx.STUDIO.styles.length,15);assert.equal(designs.length,roles.length*ctx.STUDIO.styles.length);
assert.equal(new Set(roles.map(r=>r.id)).size,roles.length);
assert.equal(new Set(designs.map(d=>d.id)).size,designs.length);
for(const r of roles){assert.equal(r.services.length,4);assert.equal(r.features.length,3);assert(fs.existsSync(path.join(base,ctx.asset(r.image))),r.name+" image")}
for(const d of designs){
 assert.equal(ctx.getDesign(d.id).id,d.id);assert(d.price>0);
 for(const folder of ["designs","websites"]){
  const route=path.join(base,folder,d.id,"index.html");assert(fs.existsSync(route),route);
  const html=fs.readFileSync(route,"utf8");assert(html.includes('data-design="'+d.id+'"'));assert(html.includes('data-root="../../"'));assert(html.includes('../../assets/catalog.js'));
 }
 assert.equal(ctx.styleTheme(d).length,4);
}
for(const r of roles)assert(fs.existsSync(path.join(base,"professions",r.id,"index.html")));
for(const s of ctx.STUDIO.sectors)assert(fs.existsSync(path.join(base,"industries",s.id,"index.html")));
assert(fs.existsSync(path.join(base,"designs","index.html")));
assert(fs.existsSync(path.join(base,"industries","index.html")));
for(const name of ["index.html","demo.html","sample.html","assets/style.css","assets/demo.css","assets/sample.css","assets/sample-chrome.css","assets/sample-extra.css","assets/app.js","assets/demo.js","assets/sample.js"])assert(fs.existsSync(path.join(base,name)),name);
console.log("PASS:",roles.length,"professions,",designs.length,"design routes,",ctx.STUDIO.sectors.length,"industry categories; all dedicated URLs, IDs, role services, styles, features and local assets validated.");

// Render every sample's shared JavaScript against a small DOM stub so template
// construction and header/footer links are verified for all professions.
const sampleSource=new vm.Script(fs.readFileSync(path.join(base,"assets/sample.js"),"utf8"));
const headerClasses=new Set(),footerClasses=new Set();
for(const d of designs){
 const root={innerHTML:""};
 const stub={offsetHeight:74,addEventListener(){}};
 const document={body:{style:{setProperty(){}},className:""},querySelector:s=>s==="#root"?root:stub,querySelectorAll:()=>[]};
 const scope={document,location:{search:"?preview=1"},URLSearchParams,ResizeObserver:class{observe(){}},
  currentDesignID:()=>d.id,getDesign:ctx.getDesign,brandName:ctx.brandName,asset:ctx.asset,
  STUDIO:ctx.STUDIO,themeStyle:ctx.themeStyle,requestURL:ctx.requestURL};
 sampleSource.runInNewContext(scope);
 const header=root.innerHTML.match(/<header class="demo-nav (.*?)">[\s\S]*?<\/header>/);
 const footer=root.innerHTML.match(/<footer class="demo-footer (.*?)">[\s\S]*?<\/footer>/);
 assert(header&&footer,d.id+" has header and footer");
 assert.equal(header[1],"header-"+d.style.id);assert.equal(footer[1],"footer-"+d.style.id);
 for(const link of ["#work","#services","#about","#contact"]){
  assert(header[0].includes('href="'+link+'"'),d.id+" header "+link);
  assert(footer[0].includes('href="'+link+'"'),d.id+" footer "+link);
 }
 assert(footer[0].includes("Personalize this design"));
 assert(footer[0].includes("Illustrative website demo"));
 assert(!root.innerHTML.includes("undefined"),d.id+" resolved template");
 headerClasses.add(header[1]);footerClasses.add(footer[1]);
 const fullSite=root.innerHTML;
 const firstScreen=fullSite.slice(0,fullSite.indexOf('</section>')+'</section>'.length);
 const coverScope={...scope,location:{search:"?preview=1&cover=1"}};
 sampleSource.runInNewContext(coverScope);
 assert.equal(root.innerHTML,firstScreen,d.id+" cover matches exact live header and hero");
 assert(document.body.className.includes("cover-mode"));

}
assert.equal(headerClasses.size,15);assert.equal(footerClasses.size,15);
console.log("PASS: all",designs.length,"sample templates rendered with 15 header and 15 footer variants; navigation, personalization links and exact cover/header/hero markup validated.");
const locales={window:{}};locales.window=locales;vm.createContext(locales);vm.runInContext(fs.readFileSync(path.join(base,"assets/amharic-roles.js"),"utf8"),locales);
assert.equal(Object.keys(locales.RUE_ROLES_AM).length,roles.length);
for(const role of roles){const words=locales.RUE_ROLES_AM[role.id]?.split("|");assert.equal(words?.length,9,role.id+" localized name, headline, 4 services and 3 features");assert(words.every(Boolean))}
for(const d of designs){const html=fs.readFileSync(path.join(base,"designs",d.id,"index.html"),"utf8");assert(html.includes('id="edit-design"'));assert(html.includes('id="edit-fields"'));assert(html.includes('href="https://vercel.com/new"'));assert(html.includes('../../assets/editor.js'));assert(html.includes('../../assets/i18n.js'))}
for(const filename of ["assets/editor.css","assets/editor.js","assets/i18n.js","assets/amharic-roles.js"])assert(fs.existsSync(path.join(base,filename)),filename);
console.log("PASS: all 90 professions localized with role-specific copy; all 1350 preview routes include customization and self-hosting controls.");
