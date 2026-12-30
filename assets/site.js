const $=x=>document.querySelector(x),all=x=>[...document.querySelectorAll(x)],menu=$('#menu'),nav=$('#nav'),dlg=$('dialog');
menu.hidden=false; $('#search').hidden=false;
function toggle(b){menu.setAttribute('aria-expanded',String(b));nav.classList.toggle('open',b)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggle(false)});
$('#search').onclick=()=>{toggle(false);dlg.showModal();$('dialog input').focus()};
$('#close').onclick=()=>dlg.close();
function filter(input,what,empty){input.oninput=()=>{let n=0;all(what).forEach(a=>{a.hidden=!a.textContent.toLowerCase().includes(input.value.trim().toLowerCase());if(!a.hidden)n++});$(empty).hidden=!!n}}
filter($('dialog input'),'dialog a','dialog p');
if($('#filter')){
 filter($('#filter'),'.provider','#none');
 const term=new URLSearchParams(location.search).get('search');
 if(['NHS','Egg','Freezing','IVF','ICSI','Male','PGT-A','IUI'].includes(term))$('#intent').textContent='Looking for '+(term==='Male'?'male fertility services':term==='Egg'||term==='Freezing'?'egg freezing':term)+'? Confirm availability directly with each provider. All locations are shown below.';
}
all('.print').forEach(b=>{b.hidden=false;b.onclick=()=>window.print()});
if($('.compare')){
 const update=()=>{const values=all('select').map(s=>s.value);all('.compare div:first-of-type').filter(d=>d.parentElement.matches('.compare')).forEach((d,i)=>d.innerHTML=profiles[values[i]]);$('#same').textContent=values[0]===values[1]?'Choose different providers to compare.':''};
 all('select').forEach(s=>s.onchange=update);update()
}
function live(f,update){f.oninput=update;f.onreset=()=>setTimeout(update,0);f.onsubmit=e=>e.preventDefault();update()}
if($('.list'))live($('.list'),()=>$('.list output').textContent=all('.list input:checked').length+' of '+all('.list input').length+' covered');
if($('#quotes')){
 const money=n=>'£'+n.toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2});
 live($('#quotes'),()=>{
 const totals=all('fieldset').map(f=>{
 const inputs=[...f.querySelectorAll('input')],bad=inputs.some(a=>!a.validity.valid),missing=inputs.filter(a=>!a.value).length,total=inputs.reduce((n,a)=>n+Math.round(Number(a.value)*100),0)/100;
 f.querySelector('output').textContent=bad?'Use non-negative amounts up to 99,999,999 with at most two decimal places.':money(total)+(missing?' subtotal · '+missing+' unknown':' total');
 return bad||missing?null:total});
 const [a,b]=totals;$('.delta').textContent=totals.includes(null)?'Complete both quotes for a difference.':a===b?'The quotes have the same total.':'Quote '+(a<b?'A':'B')+' is lower by '+money(Math.abs(a-b));
 });
}
const key='fg-measure';let enabled=false;
try{enabled=localStorage.getItem(key)==='yes'}catch{}
if($('#choice'))$('#choice').textContent=enabled?'Analytics enabled':'Analytics off';
all('[data-pick]').forEach(b=>b.onclick=()=>{
 try{localStorage.setItem(key,b.dataset.pick)}catch{$('#choice').textContent='Storage unavailable. Analytics remains off.';return}
 if(b.dataset.pick==='no'){window['ga-disable-G-WWHZDYK5D1']=true;document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(n=>/^_ga($|_)/.test(n)).forEach(n=>['',';Domain='+location.hostname,';Domain=fertilityglasgow.com'].forEach(d=>document.cookie=n+'=;Max-Age=0;Path=/'+d))}
 location.reload()
});
if(enabled&&location.hostname==='www.fertilityglasgow.com'&&location.pathname==='/'&&!location.search&&!location.hash){
 window.dataLayer=[];function track(){dataLayer.push(arguments)}
 track('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
 track('js',new Date());track('config','G-WWHZDYK5D1',{page_location:'https://www.fertilityglasgow.com/',page_title:'Fertility Glasgow',page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false});
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id=G-WWHZDYK5D1';document.head.append(tag);
}
