(function(){const nav=document.getElementById("nav");const b=document.createElement("button");b.type="button";b.className="menu-btn";b.textContent="Menu";b.setAttribute("aria-expanded","false");
b.onclick=()=>{const o=nav.classList.toggle("open");b.setAttribute("aria-expanded",o)};nav.insertBefore(b,nav.firstChild);
nav.addEventListener("click",e=>{if(e.target.closest("button[data-id]")){nav.classList.remove("open");b.setAttribute("aria-expanded","false")}});
new MutationObserver(()=>{nav.querySelectorAll("button[data-id]").forEach(x=>x.classList.contains("on")?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current"))}).observe(nav,{subtree:true,attributes:true,attributeFilter:["class"]});})();
