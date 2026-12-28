const choices=[7,0,2],valid=[[2,4,7,100],[1,0,3,4],[7,2,5,6]];
const titles=["서울 지하철","한국 여객철도","해외 여객철도"];
let active=0,frame=null;
function openMode(n){
  const next=document.createElement("iframe");
  next.title=titles[n];next.allow="autoplay; fullscreen";
  next.src=(n===0?"metro.html":"passenger.html")+"?category="+n+"&train="+choices[n];
  next.addEventListener("load",()=>{if(frame===next)next.focus()});
  frame=next;active=n;document.getElementById("host").replaceChildren(next);
  history.replaceState(null,"",n===0?"./":"?category="+n);
}
window.addEventListener("message",e=>{
 if(!frame||e.source!==frame.contentWindow||e.origin!==location.origin||!e.data||e.data.action!=="rail-switch"||!valid[active].includes(e.data.id)||!Number.isInteger(e.data.target)||!valid[e.data.target])return;
 choices[active]=e.data.id;if(e.data.target!==active)openMode(e.data.target);
});
const init=Number(new URLSearchParams(location.search).get("category")||0);
openMode([0,1,2].includes(init)?init:0);