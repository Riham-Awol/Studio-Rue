"use strict";
const design=getDesign(currentDesignID());
if(!design){location.replace(ROOT+"designs/")}else{
 document.title=design.role.name+" · "+design.name+" | Studio Rue";
 document.querySelector("#preview-name").textContent=design.name;
 document.querySelector("#preview-role").textContent=design.role.name+" · From $"+design.price;
 document.querySelector("#demo-frame").src=websiteURL(design)+"?preview=1";
 document.querySelector("#back-to-studio").href=professionURL(design.role);
 document.querySelector("#open-website").href=websiteURL(design);
 document.querySelector("#choose-design").href=requestURL(design);
 const stage=document.querySelector(".preview-stage");
 function setDevice(mobile){
  stage.classList.toggle("is-iphone",mobile);
  document.querySelectorAll("[data-size]").forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.size===(mobile?"mobile":"desktop"))));
 }
 document.querySelectorAll("[data-size]").forEach(b=>b.addEventListener("click",()=>setDevice(b.dataset.size==="mobile")));
 setDevice(matchMedia("(max-width: 700px)").matches);
 document.querySelector("#copy-link").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(new URL(designURL(design),location.href).href);document.querySelector("#copy-status").textContent="Design link copied."}catch{document.querySelector("#copy-status").textContent="Copy the current URL from your address bar."}});
}
