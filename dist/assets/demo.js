"use strict";
const design=getDesign(currentDesignID());
if(!design){location.replace(ROOT+"designs/")}else{
 document.title=design.role.name+" · "+design.name+" | Studio Rue";
 document.querySelector("#preview-name").textContent=design.name;
 document.querySelector("#preview-role").textContent=design.role.name+" · From $"+design.price;
 document.querySelector("#demo-frame").src=websiteURL(design)+"?preview=1&v=client-2&lang="+(window.RUE_LANG||"en")+"";
 document.querySelector("#back-to-studio").href=professionURL(design.role);
 document.querySelector("#open-website").href=websiteURL(design)+"?lang="+(window.RUE_LANG||"en");
 document.querySelector("#choose-design").href=requestURL(design);
 const stage=document.querySelector(".preview-stage");
 const device=stage.querySelector(".device");
 function fitPhone(){
  if(!stage.classList.contains("is-iphone"))return;
  const css=getComputedStyle(stage);
  // Leave room for the physical frame's outer rim and buttons.
  const width=stage.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)-12;
  const height=stage.clientHeight-parseFloat(css.paddingTop)-parseFloat(css.paddingBottom)-12;
  const scale=Math.min(1,Math.max(.01,Math.min(width/device.offsetWidth,height/device.offsetHeight)));
  stage.style.setProperty("--phone-scale",String(scale));
 }
 const resizeObserver=new ResizeObserver(fitPhone);
 resizeObserver.observe(stage);
 function setDevice(mobile){
  stage.classList.toggle("is-iphone",mobile);
  if(mobile)fitPhone();else stage.style.removeProperty("--phone-scale");
  document.querySelectorAll("[data-size]").forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.size===(mobile?"mobile":"desktop"))));
 }
 document.querySelectorAll("[data-size]").forEach(b=>b.addEventListener("click",()=>setDevice(b.dataset.size==="mobile")));
 setDevice(matchMedia("(max-width: 700px)").matches);
 document.querySelector("#copy-link").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(new URL(designURL(design)+"?lang="+(window.RUE_LANG||"en"),location.href).href);document.querySelector("#copy-status").textContent="Design link copied."}catch{document.querySelector("#copy-status").textContent="Copy the current URL from your address bar."}});
}
