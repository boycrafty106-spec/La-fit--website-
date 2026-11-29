(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const mt=$('.mt'),nav=$('#nav'),hd=$('.hd'),bar=$('#bar');
const menu=o=>{mt.setAttribute('aria-expanded',o);mt.textContent=o?'Close':'Menu';nav.classList.toggle('open',o)};
mt.onclick=()=>menu(mt.getAttribute('aria-expanded')!=='true');nav.querySelectorAll('a').forEach(a=>a.onclick=()=>menu(false));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));$('#yr').textContent=new Date().getFullYear();
$$('.acc button').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')==='true';$$('.acc button').forEach(x=>{x.setAttribute('aria-expanded','false');document.getElementById(x.getAttribute('aria-controls')).hidden=true});
if(!o){b.setAttribute('aria-expanded','true');document.getElementById(b.getAttribute('aria-controls')).hidden=false}window.ScrollTrigger&&ScrollTrigger.refresh()});
const sc=()=>{hd.classList.toggle('on',scrollY>20);bar.style.transform='scaleX('+(scrollY/(document.documentElement.scrollHeight-innerHeight||1))+')'};sc();addEventListener('scroll',sc,{passive:true});
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const count=()=>$$('[data-n]').forEach(e=>{const n=+e.dataset.n,d=+e.dataset.d||0,s=e.dataset.s||'';if(rm||!window.gsap){e.textContent=n.toFixed(d)+s;return}
const o={v:0};gsap.to(o,{v:n,duration:1.8,ease:'power2.out',delay:.4,onUpdate:()=>e.textContent=o.v.toFixed(d)+s})});
const go=()=>{if(!window.gsap||!window.ScrollTrigger||rm){$$('.rv').forEach(e=>e.style.cssText='opacity:1;transform:none');count();return}
gsap.registerPlugin(ScrollTrigger);count();
gsap.from('.hero__t > *',{y:40,opacity:0,stagger:.12,duration:.9,ease:'power3.out'});
gsap.from('.hero__m',{x:80,opacity:0,duration:1.2,ease:'power3.out'});
gsap.to('.hero__m',{yPercent:-8,ease:'none',scrollTrigger:{trigger:'.hero',scrub:true,start:'top top',end:'bottom top'}});
gsap.to('.glow',{y:120,ease:'none',scrollTrigger:{trigger:'.hero',scrub:true,end:'bottom top'}});
$$('.rv').forEach(e=>gsap.to(e,{opacity:1,y:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 88%',once:true}}));
gsap.to('.mq div',{x:'-=120',ease:'none',scrollTrigger:{trigger:'.mq',scrub:1}});
const fx=$('.fx');if(fx){gsap.fromTo('.fx__bg',{clipPath:'circle(8% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)',ease:'none',scrollTrigger:{trigger:fx,start:'top 60%',end:'center top',scrub:true}});
gsap.from('.fx__c > *',{y:50,opacity:0,stagger:.12,scrollTrigger:{trigger:fx,start:'top 20%',end:'top -20%',scrub:true}})}
gsap.from('.final__bg',{scale:1.25,ease:'none',scrollTrigger:{trigger:'.final',scrub:true}});
if(fine){$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.35,duration:.3})});b.addEventListener('mouseleave',()=>gsap.to(b,{x:0,y:0,duration:.6,ease:'elastic.out(1,.4)'}))});
$$('.tilt').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(c,{rotationY:x*8,rotationX:-y*8,transformPerspective:800,duration:.4})});c.addEventListener('mouseleave',()=>gsap.to(c,{rotationX:0,rotationY:0,duration:.6}))})}};
addEventListener('load',go);
})();
