const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));document.querySelector('#year').textContent=new Date().getFullYear();const photos=document.querySelector('#photos');photos.addEventListener('change',()=>{if(photos.files.length>5){alert('Selecione no máximo 5 fotos.');photos.value='';}document.querySelector('#fileLabel').textContent=photos.files.length?`${photos.files.length} foto(s) selecionada(s) — anexe manualmente no WhatsApp`:'＋ Anexar até 5 fotos';});document.querySelector('#quoteForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget),keys=['nome','telefone','veiculo','servico','descricao'];if(keys.some(k=>!String(f.get(k)||'').trim())){document.querySelector('#feedback').textContent='Confira os campos obrigatórios.';return;}const msg=['Olá! Vim pelo site da BT Auto Studio e gostaria de solicitar um orçamento.','',`Nome: ${f.get('nome')}`,`WhatsApp: ${f.get('telefone')}`,`Veículo: ${f.get('veiculo')}`,`Modelo / ano: ${f.get('modelo')||'Não informado'}`,`Serviço: ${f.get('servico')}`,`Descrição: ${f.get('descricao')}`,`Fotos selecionadas: ${photos.files.length} (vou anexar na conversa)`].join('\n');document.querySelector('#feedback').textContent='Abrindo o WhatsApp com sua solicitação...';window.open('https://wa.me/5511962670452?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');});const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('.services article,.gallery figure,.value-list article,blockquote,.about-grid>div').forEach(el=>{el.classList.add('reveal');io.observe(el);});
// Motion refinements: subtle parallax and pointer-responsive 3D perspective.
const stage=document.querySelector('.car-stage');
if(stage && matchMedia('(pointer:fine)').matches){
  stage.addEventListener('pointermove',e=>{
    const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    stage.style.setProperty('--tilt-x',`${-y*5}deg`);stage.style.setProperty('--tilt-y',`${x*7}deg`);
    const img=stage.querySelector('img');if(img)img.style.transform=`rotateX(${2-y*5}deg) rotateY(${-9+x*7}deg) translateZ(12px)`;
  });
  stage.addEventListener('pointerleave',()=>{const img=stage.querySelector('img');if(img)img.style.transform='rotateY(-9deg) rotateX(2deg)';});
}
const map=document.querySelector('.map-3d');
if(map && matchMedia('(pointer:fine)').matches){
  map.addEventListener('pointermove',e=>{const r=map.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;map.style.animationPlayState='paused';map.style.transform=`rotateX(${13-y*7}deg) rotateY(${-5+x*9}deg) scale(.98)`;});
  map.addEventListener('pointerleave',()=>{map.style.animationPlayState='running';map.style.transform='';});
}
// Place the illustrative pin at a slightly different spot on each visit.
// It is explicitly marked as a demonstration point, never a verified shop address.
const pin=document.querySelector('.map-pin');
if(pin){pin.style.left=`${43+Math.random()*16}%`;pin.style.top=`${39+Math.random()*19}%`;}
