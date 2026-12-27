/* The phone's back button closes whatever is on top (Easter egg, game, pop-up) and only then leaves the app.
   Each open layer gets one history entry; closing it any other way hands the entry back. */
(()=>{
  const layers=[];let pushed=0,waiting=false;
  const open=()=>[...document.querySelectorAll('dialog[open],.egg:not(.closing)')];
  function sync(){
    if(waiting)return;
    const now=open();
    for(let i=layers.length-1;i>=0;i--)if(!now.includes(layers[i]))layers.splice(i,1);
    for(const l of now)if(!layers.includes(l))layers.push(l);
    if(layers.length>pushed)while(pushed<layers.length)history.pushState({layer:++pushed},'');
    else if(layers.length<pushed){const n=pushed-layers.length;pushed=layers.length;waiting=true;history.go(-n)}
  }
  addEventListener('popstate',e=>{
    if(waiting){waiting=false;sync();return}
    const depth=e.state?.layer||0;
    while(layers.length>depth){const top=layers.pop();if(top.matches('.egg'))top.click();else top.close()}
    pushed=layers.length;
  });
  new MutationObserver(sync).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','class']});
  /* a reload can leave old entries behind: start from a clean one */
  if(history.state?.layer)history.replaceState(null,'');
})();
