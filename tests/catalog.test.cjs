const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const base=path.join(__dirname,"../dist");const ctx={window:{}};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(base,"assets/catalog.js"),"utf8"),ctx);
const roles=ctx.ROLES,designs=ctx.DESIGNS;
assert(roles.length>=90);assert.equal(ctx.STUDIO.styles.length,10);assert.equal(designs.length,roles.length*ctx.STUDIO.styles.length);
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
for(const name of ["index.html","demo.html","sample.html","assets/style.css","assets/demo.css","assets/sample.css","assets/app.js","assets/demo.js","assets/sample.js"])assert(fs.existsSync(path.join(base,name)),name);
console.log("PASS:",roles.length,"professions,",designs.length,"design routes,",ctx.STUDIO.sectors.length,"industry categories; all dedicated URLs, IDs, role services, styles, features and local assets validated.");
