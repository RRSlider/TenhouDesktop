(() => {
 if(location.origin!=="https://tenhou.net" || location.pathname!=="/4/") return "other";
 // Paint a reflected copy of the site's own background behind its fixed
 // 4:3 layers. Never scale the board, canvases, text or pointer coordinates.
 if(document.body && !document.getElementById("tenhou-desktop-margins")){
   const sheet=document.createElement("style");
   sheet.id="tenhou-desktop-margins";
   sheet.textContent='body::before{content:"";position:fixed;inset:0;pointer-events:none;background-repeat:repeat;display:none}';
   document.head.append(sheet);
   const paint=sheet.sheet?.cssRules[0]?.style;
   if(paint){
     let layer,frame;
     const schedule=()=>{
       if(!frame) frame=requestAnimationFrame(update);
     };
     const changes=new MutationObserver(schedule);
     const size=new ResizeObserver(schedule);
     function update(){
       frame=0;
       const current=document.querySelector("body > div.nosel");
       if(current!==layer){
         changes.disconnect();
         size.disconnect();
         layer=current;
         if(layer){
           changes.observe(layer,{attributes:true,attributeFilter:["style","class"]});
           size.observe(layer);
         }
       }
       if(!layer){paint.display="none";return}
       const rect=layer.getBoundingClientRect(),style=getComputedStyle(layer);
       // A canvas can temporarily replace the background during scene changes.
       const image=style.backgroundImage==="none" ? paint.backgroundImage : style.backgroundImage;
       if(style.position!=="fixed" || !image || image==="none" || !rect.height ||
          Math.abs(rect.width/rect.height-4/3)>0.02){
         paint.display="none";
         return;
       }
       const wide=innerWidth-rect.width>=innerHeight-rect.height;
       const x=wide ? innerWidth-rect.right : rect.left;
       const y=wide ? rect.top : innerHeight-rect.bottom;
       paint.backgroundImage=image;
       paint.backgroundSize=rect.width+"px "+rect.height+"px";
       paint.backgroundPosition=x+"px "+y+"px";
       paint.transform=wide ? "scaleX(-1)" : "scaleY(-1)";
       paint.display="block";
     }
     new MutationObserver(schedule).observe(document.body,{childList:true});
     window.addEventListener("resize",schedule);
     update();
   }
 }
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
