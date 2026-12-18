/* Generate real static, subpath-safe HTML routes for every website and collection.
   Run this before deploying. No router, server, or dependencies required. */
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.resolve(__dirname,"../dist");
const ctx={window:{}};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root,"assets/catalog.js"),"utf8"),ctx);
const get=name=>fs.readFileSync(path.join(root,name),"utf8");
const index=get("index.html"),preview=get("demo.html"),sample=get("sample.html");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function writeRoute(route,source,attrs,title){
 const parts=route.split("/").filter(Boolean),base="../".repeat(parts.length),dir=path.join(root,...parts);
 const transformed=source.replace(/<html[^>]*>/i,`<html lang="en" data-root="${base}" ${attrs}>`)
  .replace(/<title>[^<]*<\/title>/i,"<title>"+esc(title)+"</title>")
  .replace(/(href|src)="assets\//g,`$1="${base}assets/`)
  .replace(/href="\.\//g,`href="${base}`)
  .replace(/href="(designs\/|industries\/)/g,`href="${base}$1`)
  .replace(/href="#(how|pricing|request)"/g,`href="${base}#$1"`);
 fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,"index.html"),transformed);
}
for(const route of ["designs","websites","professions","industries"])fs.rmSync(path.join(root,route),{recursive:true,force:true});
writeRoute("designs",index,'data-page="designs"',"Explore all website designs | Studio Rue");
writeRoute("industries",index,'data-page="industries"',"Explore industries & professions | Studio Rue");
for(const s of ctx.STUDIO.sectors)writeRoute("industries/"+s.id,index,'data-page="industry" data-sector="'+s.id+'"',s.name+" websites | Studio Rue");
for(const r of ctx.ROLES)writeRoute("professions/"+r.id,index,'data-page="profession" data-role="'+r.id+'"',r.name+" website designs | Studio Rue");
for(const d of ctx.DESIGNS){
 writeRoute("designs/"+d.id,preview,'data-design="'+d.id+'"',d.role.name+" — "+d.name+" preview | Studio Rue");
 writeRoute("websites/"+d.id,sample,'data-design="'+d.id+'"',ctx.brandName(d)+" — "+d.role.name);
}
fs.writeFileSync(path.join(root,".nojekyll"),"");
console.log("Generated",ctx.DESIGNS.length,"dedicated preview pages and standalone websites each;",ctx.ROLES.length,"profession pages and",ctx.STUDIO.sectors.length,"industry pages.");
