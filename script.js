
const s=[...document.querySelectorAll('.sl')];let i=0,x=0,y=0;
function go(n){i=Math.max(0,Math.min(s.length-1,n));s.forEach((e,k)=>{e.classList.toggle('on',k===i);e.classList.toggle('past',k<i)});num.textContent=(i+1)+' / '+s.length}
prev.onclick=()=>go(i-1);next.onclick=()=>go(i+1);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY});
addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))go(i+(dx<0?1:-1))});

document.querySelectorAll('.sl').forEach(sl=>{
 const tw=document.createTreeWalker(sl.querySelector('.w'),NodeFilter.SHOW_TEXT),nodes=[];
 while(tw.nextNode())if(tw.currentNode.textContent.trim())nodes.push(tw.currentNode);
 const seg=new Intl.Segmenter(),len=nodes.reduce((a,n)=>a+n.textContent.length,0),step=Math.min(.045,3.5/len);let k=0;
 nodes.forEach(n=>{const f=document.createDocumentFragment();
  n.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}
   const b=document.createElement('span');b.className='wd';
   for(const g of seg.segment(w)){const c=document.createElement('span');c.className='ch';c.textContent=g.segment;c.style.setProperty('--d',(.6+k++*step)+'s');b.append(c)}
   f.append(b)});
  n.replaceWith(f)})});
const full=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();p?.catch?.(()=>{})};
fs.onclick=full;
addEventListener('keydown',e=>{if(e.key===' '||e.key==='PageDown'){e.preventDefault();go(i+1)}if(e.key==='PageUp')go(i-1);if(e.code==='KeyF')full()});
go(0);
