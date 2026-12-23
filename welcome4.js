(() => {
 if(location.origin!=="https://tenhou.net" || location.pathname!=="/4/") return "other";
 const visible=e=>e.offsetWidth && e.offsetHeight && getComputedStyle(e).visibility==="visible";
 const buttons=[...document.querySelectorAll("button.btn")].filter(visible);
 const button=label=>buttons.find(b=>b.innerText.trim()===label);
 if(button("Existing ID") && button("New ID") && button("Guest Login")){
   const style=document.createElement("style");
   style.textContent=".ten-entry {background:#252947!important;color:#f2f1ff!important;border:1px solid #63668c!important;border-radius:4px;font-family:'Noto Serif CJK JP',serif!important} .ten-entry.primary{background:#ba4439!important;border-color:#ef8171!important} .ten-entry:hover{background:#424872!important}";
   document.head.append(style);
   const choices=["Guest Login","Existing ID","New ID"].map(button);
   choices.forEach(e=>e.classList.add("ten-entry"));
   choices[1].classList.add("primary");
   function clear(){ style.remove(); choices.forEach(e=>e.classList.remove("ten-entry","primary")); document.removeEventListener("click",clear,true) }
   document.addEventListener("click",clear,true);
   return "account";
 }
 if([...document.querySelectorAll("input")].some(visible))return "manual";
 const b=button("OK");
 if(!b || b.disabled || !b.parentElement.querySelector('table.notxt a[href^="https://tenhou.net/cs/"] img') || buttons.some(e=>e!==b&&!e.classList.contains("adr")))return "loading";
 const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 if(document.elementFromPoint(x,y)!==b || getComputedStyle(b.parentElement).transitionDuration!=="0s")return "loading";
 return [x,y];
})()
