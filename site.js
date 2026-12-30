const menu=document.querySelector('.menu');
const nav=document.querySelector('nav');
function expand(value){menu.setAttribute('aria-expanded',String(value));nav.classList.toggle('open',value)}
menu.onclick=()=>expand(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
const dialog=document.querySelector('dialog');
if(dialog){
 const slides=[
 [
  "inicio",
  "Abra um jogo direto da tela inicial.",
  "Vale do Sol em destaque com tempo de jogo e botão Jogar agora."
 ],
 [
  "biblioteca",
  "Filtre por plataforma ou veja os jogos que você mais joga.",
  "Biblioteca com favoritos e menu de ordenação aberto."
 ],
 [
  "detalhes",
  "Confira as horas jogadas e releia seu diário antes de voltar à partida.",
  "Detalhes de Vale do Sol com nota, troféu e review."
 ],
 [
  "zerados",
  "Relembre os jogos que você zerou e os que platinou.",
  "Conquistas no PC e em consoles com notas, corações e troféus."
 ],
 [
  "reviews",
  "Guarde uma imagem da partida junto com a sua review.",
  "Diário com notas, impressões e capturas de seis jogos."
 ],
 [
  "rascunhos",
  "Comece a escrever agora e termine depois, no mesmo PC.",
  "Review de Aurora com a confirmação de rascunho salvo."
 ],
 [
  "perfil",
  "Veja seus favoritos, jogos zerados e reviews em um só lugar.",
  "Perfil de Luna com as estatísticas da coleção."
 ],
 [
  "backups",
  "Crie uma cópia local ou exporte a biblioteca para outro PC.",
  "Configurações de backup com cópias recentes e opção de restauração."
 ]
];
 const $=s=>dialog.querySelector(s),buttons=[...dialog.querySelectorAll('.tabs button')];
 let index=0,start;
 function zoom(on){
   $('#zoom').setAttribute('aria-pressed',String(on));
   $('#zoom').setAttribute('aria-label',on?'Reduzir captura':'Ampliar captura');
   $('.capture').classList.toggle('wide',on);
   if(on)$('#zoom img').src='assets/galeria/'+slides[index][0]+'.png?v=056';
   $('.capture').scrollTo(0,0);
 }
 function slide(n){
  index=(n+slides.length)%slides.length;
  zoom(false);
  const [file,caption,alt]=slides[index];
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));
  $('#zoom img').alt=alt;
  $('#zoom img').src='assets/galeria/'+file+'.webp?v=056';
  $('#counter').textContent=(index+1)+' / '+slides.length;
  $('#caption').textContent=caption;
 }
 buttons.forEach((b,i)=>b.onclick=()=>slide(i));
 function showGallery(i){slide(i);dialog.showModal()}
 document.querySelector('#demo').onclick=()=>showGallery(0);
 document.querySelectorAll('.showcase button').forEach((b,i)=>b.onclick=()=>showGallery(i));
 $('#close').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 $('#prev').onclick=()=>slide(index-1);
 $('#next').onclick=()=>slide(index+1);
 $('#zoom').onclick=()=>zoom(!$('.capture').classList.contains('wide'));
 dialog.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();slide(index+(e.key==='ArrowLeft'?-1:1));
    if(buttons.includes(e.target))buttons[index].focus();
   }
 };
 $('.capture').ontouchstart=e=>{start=e.touches[0].clientX};
 $('.capture').ontouchend=e=>{
   const delta=e.changedTouches[0].clientX-start;
   if(Math.abs(delta)>55&&!$('.capture').classList.contains('wide'))slide(index+(delta<0?1:-1));
 };
}
const tour=document.querySelector('.tour');
if(tour){
 const cards=[...tour.querySelectorAll('.tour-slide')],dots=[...tour.querySelectorAll('[aria-pressed]')],pause=tour.querySelector('.tour-pause');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let current=0,paused=reduced.matches,visible=false,timer,startX;
 function schedule(){
  clearTimeout(timer);
  if(!paused&&visible&&!document.hidden&&!dialog.open)timer=setTimeout(()=>show(current+1),6500);
 }
 function show(n){
  current=(n+cards.length)%cards.length;
  cards.forEach((card,i)=>{
   card.setAttribute('aria-hidden',String(i!==current));
   dots[i].setAttribute('aria-pressed',String(i===current));
  });
  schedule();
 }
 function stop(value){
  paused=value;
  pause.classList.toggle('paused',paused);
  pause.title=paused?'Retomar apresentação':'Pausar apresentação';
  pause.setAttribute('aria-label',pause.title);
  schedule();
 }
 dots.forEach((dot,i)=>dot.onclick=()=>show(i));
 pause.onclick=()=>stop(!paused);
 tour.addEventListener('touchstart',e=>{startX=e.touches[0].clientX},{passive:true});
 tour.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>60)show(current+(dx<0?1:-1))});
 new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.35;schedule()},{threshold:[0,.35]}).observe(tour);
 document.addEventListener('visibilitychange',schedule);
 dialog.addEventListener('close',schedule);
 document.querySelector('#demo').addEventListener('click',schedule);
 reduced.addEventListener('change',()=>stop(reduced.matches));
 stop(paused);
}

const historyPanel=document.querySelector('.release-scroll');
if(historyPanel){
 const list=historyPanel.firstElementChild;
 function updateFades(){
  const {scrollTop,scrollHeight,clientHeight}=historyPanel;
  const fade=n=>Math.min(65,Math.max(0,n*1.4))+'px';
  historyPanel.style.setProperty('--up',fade(scrollTop));
  historyPanel.style.setProperty('--down',fade(scrollHeight-clientHeight-scrollTop));
 }
 historyPanel.addEventListener('scroll',updateFades,{passive:true});
 const observer=new ResizeObserver(updateFades);
 observer.observe(list);
 observer.observe(historyPanel);
 for(const item of list.querySelectorAll('details')){
  item.addEventListener('toggle',()=>{
   if(item.open && item.matches(':has(:focus)')){
    const offset=item.getBoundingClientRect().top-historyPanel.getBoundingClientRect().top;
    historyPanel.scrollBy({top:offset-38,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   }
   updateFades();
  });
 }
 updateFades();
}
