const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const base=path.join(__dirname,"../dist");const ctx={window:{}};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(base,"assets/catalog.js"),"utf8"),ctx);
const roles=ctx.ROLES,designs=ctx.DESIGNS;
assert(roles.length>=70);assert.equal(designs.length,roles.length*4);
assert.equal(new Set(roles.map(r=>r.id)).size,roles.length);
assert.equal(new Set(designs.map(d=>d.id)).size,designs.length);
for(const r of roles){assert.equal(r.services.length,4);assert.equal(r.features.length,3);assert(fs.existsSync(path.join(base,ctx.asset(r.image))),r.name+" image")}
for(const d of designs){assert.equal(ctx.getDesign(d.id).id,d.id);assert(d.price>0)}
for(const name of ["index.html","demo.html","sample.html","assets/style.css","assets/demo.css","assets/sample.css","assets/app.js","assets/demo.js","assets/sample.js"])assert(fs.existsSync(path.join(base,name)),name);
console.log("PASS:",roles.length,"professions,",designs.length,"design routes,",ctx.STUDIO.sectors.length,"industry categories; all IDs, role services, features and local assets validated.");
