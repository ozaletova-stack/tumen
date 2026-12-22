(()=>{
const root=document.querySelector('#tm12'),d=root.querySelector('dialog'),img=d.querySelector('img'),prev=d.querySelector('.back'),next=d.querySelector('.next');
let group=[],i=0,x=0;
function show(n){i=(n+group.length)%group.length;const t=group[i];img.src=t.src;img.alt=t.alt;d.querySelector('div').textContent=(group.length>1?(i+1)+' / '+group.length+' · ':'')+t.alt;prev.hidden=next.hidden=group.length<2}
root.querySelectorAll('.pics').forEach(row=>{
 const photos=[...row.querySelectorAll('img')];
 photos.forEach((im,j)=>im.parentElement.onclick=()=>{group=photos;show(j);d.showModal()});
 if(photos.length<2)return;
 const rail=document.createElement('div');rail.className='rail';row.before(rail);rail.append(row);
 photos.forEach(im=>{const cap=document.createElement('span');cap.textContent=im.alt;im.after(cap)});
});
root.querySelector('.zoomcert').onclick=()=>{group=[root.querySelector('.zoomcert img')];show(0);d.querySelector('div').textContent='Сертификат № 15';d.showModal()};
prev.onclick=()=>show(i-1);next.onclick=()=>show(i+1);d.querySelector('.close').onclick=()=>d.close();
d.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(i+(e.key==='ArrowRight'?1:-1))}};
d.ontouchstart=e=>x=e.touches[0].clientX;d.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50)show(i+(dx<0?1:-1))};
d.onclick=e=>{if(e.target===d)d.close()};
})();
