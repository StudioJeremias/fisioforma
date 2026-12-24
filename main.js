{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5594992745858?text="+encodeURIComponent(t),liga=(a,t)=>{a.href=wa(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Fisioforma e quero saber como começar a treinar."));
$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{let i=0;const f=[];el.childNodes.forEach(n=>{if(n.nodeType!=3){f.push(n);return}n.textContent.trim().split(/\s+/).forEach((x,k)=>{const o=document.createElement("span"),m=document.createElement("span");o.className="w";o.style.setProperty("--i",i++);m.textContent=x;o.append(m);if(k)f.push(" ");f.push(o)})});el.dataset.w="";el.replaceChildren(...f)});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Canaã dos Carajás
const S=[[5,22.5]],H=[[[9,12]],S,S,S,S,S,[[9,12],[15,19]]],D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],f=h=>h%1?Math.floor(h)+"h30":h+"h";
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Belem",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,a=H[d].find(([i,j])=>h>=i&&h<j),q=H[d].find(([i])=>h<i),t=a?`até as ${f(a[1])} de hoje`:q?`abre hoje às ${f(q[0])}`:`abre amanhã às ${f(H[(d+1)%7][0][0])}`,e=a?"Aberta agora":"Fechada agora";
document.body.classList.toggle("on",!!a);$("[data-est]").textContent=e;$("[data-status]").textContent=t;$("[data-status2]").textContent=e+", "+t;
$$(".sem li").forEach(l=>{const k=+l.dataset.d==d;l.classList.toggle("hoje",k);l.querySelector(".agora")?.remove();if(k&&a){const m=document.createElement("i");m.className="agora";m.style.top=(h-5)/17.5*100+"%";l.querySelector(".col").append(m)}})};
hora();setInterval(hora,6e4);
// qual é a sua forma: o atleta é redesenhado no treino escolhido
const ops=$$(".ops button"),tr=$("[data-treino]"),esc=b=>{ops.forEach(o=>o.setAttribute("aria-pressed",o==b));$$(".fig").forEach(g=>g.classList.toggle("ativa",g.dataset.f==b.dataset.k));tr.querySelector("em").textContent=b.dataset.m.toLowerCase();liga(tr,`Olá! Vi o site da Fisioforma e quero saber mais sobre ${b.dataset.m.toLowerCase()}. Como funciona?`)};
ops.forEach(b=>b.onclick=()=>esc(b));esc(ops[0]);
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e,boundingClientRect:r})=>{if(!v&&r.bottom>0)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],[data-w],.fim").forEach(e=>calmo?e.classList.add("v"):olho.observe(e));}
