(function(){
"use strict";
var d=document,q=function(s,e){return (e||d).querySelector(s)},qa=function(s,e){return Array.prototype.slice.call((e||d).querySelectorAll(s))};
d.documentElement.classList.add("js");
var m=q(".menu"),t=q(".topo");
function fecha(){t.classList.remove("aberto");m.setAttribute("aria-expanded","false");m.textContent="Menu"}
m.addEventListener("click",function(){if(t.classList.contains("aberto"))return fecha();t.classList.add("aberto");m.setAttribute("aria-expanded","true");m.textContent="Fechar"});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&t.classList.contains("aberto")){fecha();m.focus()}});
var v=q(".varao");if(v&&"IntersectionObserver" in window){var o=new IntersectionObserver(function(x){if(x[0].isIntersecting){v.classList.add("ve");o.disconnect()}},{threshold:.3});o.observe(v)}
var hoje=new Date();qa(".hor tr").forEach(function(r){if(+r.dataset.d===hoje.getDay())r.className="hoje"});
var f=q("#reserva");
if(f){
 var iso=function(x){return x.getFullYear()+"-"+("0"+(x.getMonth()+1)).slice(-2)+"-"+("0"+x.getDate()).slice(-2)};
 f.dia.min=iso(hoje);
 var erro=function(c,x){q("#e-"+c.id).textContent=x;if(x)c.setAttribute("aria-invalid","true");else c.removeAttribute("aria-invalid");return !x};
 var sem=function(){return f.dia.value?new Date(f.dia.value+"T12:00").getDay():-1};
 var ver={
  nome:function(){return erro(f.nome,f.nome.value.trim()?"":"Escreva o seu nome.")},
  dia:function(){var x=f.dia.value;return erro(f.dia,!x?"Escolha o dia.":x<f.dia.min?"Esse dia já passou. Escolha outro.":sem()===1?"À segunda estamos fechados. Escolha outro dia.":"")},
  hora:function(){var x=f.hora.value;return erro(f.hora,!x?"Escolha a hora.":sem()===0&&parseInt(x,10)>15?"Ao domingo só servimos almoços.":"")},
  pessoas:function(){var n=+f.pessoas.value;return erro(f.pessoas,n>=1&&n<=200&&n%1===0?"":"Indique quantas pessoas são.")}};
 var ks=["nome","dia","hora","pessoas"];
 ks.forEach(function(k){f[k].addEventListener("change",function(){ver[k]();if(k==="dia"&&f.hora.value)ver.hora()})});
 f.addEventListener("submit",function(e){e.preventDefault();
  var mau=ks.filter(function(k){return !ver[k]()});if(mau.length){f[mau[0]].focus();return}
  var n=+f.pessoas.value,l=["Olá! Queria reservar mesa n'O Casanova.","Nome: "+f.nome.value.trim(),"Dia: "+f.dia.value.split("-").reverse().join("/"),"Hora: "+f.hora.value,"Pessoas: "+n];
  if(f.msg.value.trim())l.push("Notas: "+f.msg.value.trim());
  var x=encodeURIComponent(l.join("\n")),sms=e.submitter&&e.submitter.value==="sms";
  q(".ok",f).textContent="Se a mensagem não abriu, ligue 966 705 477.";
  if(sms){location.href="sms:+351966705477?&body="+x;return}
  var u="https://wa.me/351966705477?text="+x,w=window.open(u,"_blank");if(w)w.opener=null;else location.href=u;
 });
}
var lz=q(".luz");
if(lz){var li=q("img",lz);qa(".gal button").forEach(function(g){g.addEventListener("click",function(){li.src="img/"+g.dataset.n+"-960.webp";li.alt=q("img",g).alt;lz.showModal()})});lz.addEventListener("click",function(e){if(e.target!==li)lz.close()})}
var vm=q("#vermapa");
if(vm)vm.addEventListener("click",function(){var i=d.createElement("iframe");i.title="Mapa: O Casanova, Penafiel";i.src="https://www.google.com/maps?q=O+Casanova,+Av.+Zeferino+de+Oliveira+85,+4560-494+Penafiel&hl=pt-PT&z=16&output=embed";var p=q(".mapa");p.textContent="";p.appendChild(i)});
})();
