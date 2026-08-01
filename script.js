const env=document.getElementById('envelope');
const wrap=document.getElementById('envelopeWrap');
const garden=document.getElementById('garden');
wrap.onclick=()=>{
 env.classList.add('open');
 setTimeout(()=>{
   wrap.style.display='none';
   garden.classList.remove('hidden');
   type();
 },1200);
};

const text=`I couldn't hand these to you today...

So I made you a tiny garden instead. 🌸

These are your favorite flowers:

💙 Blue Lilies
💙 Blue Orchids

I hope one day I can give them to you in person.

Until then...

Happy Girlfriend's Day. 💙`;

let i=0;
function type(){
 const el=document.getElementById('typing');
 const t=setInterval(()=>{
   el.textContent+=text[i++]||"";
   if(i>=text.length)clearInterval(t);
 },35);
}

document.getElementById('hearts').onclick=()=>{
 for(let i=0;i<60;i++){
  const h=document.createElement('div');
  h.className='heart';
  h.textContent=Math.random()>.5?'💙':'❤️';
  h.style.left=(window.innerWidth/2+(Math.random()*400-200))+'px';
  h.style.top=(window.innerHeight-120)+'px';
  h.style.animationDuration=(2+Math.random()*2)+'s';
  document.body.appendChild(h);
  setTimeout(()=>h.remove(),4000);
 }
 alert("Sending the biggest virtual hug. 🤍");
};
