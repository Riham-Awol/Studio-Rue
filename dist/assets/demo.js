"use strict";
const params=new URLSearchParams(location.search);
const design=getDesign(params.get("id"));
if(!design){location.replace("./#designs")}else{
 document.title=design.role.name+" · "+design.name+" | Studio Rue";
 document.querySelector("#preview-name").textContent=design.name;
 document.querySelector("#preview-role").textContent=design.role.name+" · From $"+design.price;
 document.querySelector("#demo-frame").src="sample.html?id="+encodeURIComponent(design.id);
 document.querySelector("#choose-design").href="./?design="+encodeURIComponent(design.id)+"#request";
 document.querySelectorAll("[data-size]").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("[data-size]").forEach(c=>c.setAttribute("aria-pressed",String(c===b)));
 document.querySelector("#demo-frame").classList.toggle("mobile",b.dataset.size==="mobile");
 }));
 document.querySelector("#copy-link").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href);document.querySelector("#copy-status").textContent="Design link copied — share it with anyone who can access this showroom."}catch{document.querySelector("#copy-status").textContent="Copy the current URL from your address bar."}});
}
