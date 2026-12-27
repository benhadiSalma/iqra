{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lignes=s=>s.trim().split('\n').map(l=>l.split('|'));
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g,'').replace(/[’ʿʾ']/g,' ').toLowerCase();

/* ---------- Catégories ---------- */
const CATS={
 coran:['Coran','islam','M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14'],
 hadith:['Hadith','islam','M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5'],
 noms:['Les 99 noms','islam','M12 3l2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z'],
 sourates:['Sourates','islam','M5 4h11l3 3v13H5zM9 9h6M9 13h6M9 17h3'],
 termes:["Mots de l'islam",'islam','M5 19L11 5h2l6 14M7.5 14h9'],
 fiqh:['Fiqh et fatwas','islam','M12 4v16M7 20h10M5 7h14M5 7l-2.5 6h5zM19 7l-2.5 6h5z'],
 islam:["Histoire de l'islam",'islam','M17 15.5A7 7 0 1 1 11 4.5a5.6 5.6 0 0 0 6 11z'],
 civ:['Âge d’or','islam','M4 20h16M6 20v-8a6 6 0 0 1 12 0v8M12 6V3M10 20v-4a2 2 0 0 1 4 0v4'],
 philo:['Philosophie','monde','M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.100A6 6 0 0 0 12 3z'],
 livre:['Livres à lire','monde','M5 4h4v16H5zM9 4h4v16H9zM14 5l4-1 3 15-4 1z'],
 histoire:['Histoire','monde','M4 9l8-5 8 5zM6 9v9M10 9v9M14 9v9M18 9v9M4 20h16'],
 espace:['Espace','monde','M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM7.500 14C4 16.500 2.500 18 3 19c1 1.500 7-1.500 11-5s7.500-8 7-9.500c-.5-1-3 0-6 2'],
 nature:['Nature','monde','M5 19C5 9 11 5 20 4c0 9-4 15-13 14M5 20c1-5 4-8 9-10'],
 corps:['Corps humain','monde','M12 20C6 15.500 3.500 12 3.500 8.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8.500 1.500C20.500 12 18 15.500 12 20z'],
 science:['Sciences','monde','M10 3v6L4.500 19a1.500 1.500 0 0 0 1.300 2h12.400a1.500 1.500 0 0 0 1.300-2L14 9V3M8.500 3h7M7.500 15h9'],
 geo:['Géographie','monde','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'],
 tech:['Tech et code','monde','M8 7l-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14'],
 art:['Arts','monde','M14 4l6 6-8 7-5 1 1-5zM7 18c0 2-2 3-4 3 1-1 1-2 1-3a1.500 1.500 0 0 1 3 0z'],
 langue:['Langues','monde','M4 5h9M8.500 3v2M11 5c0 4-3 7-7 8M6 8c1 2 4 5 7 5M12 21l4.500-10L21 21M13.500 18h6'],
 psy:['Psychologie','monde','M9 21v-4H7a2 2 0 0 1-2-2v-2l-2-1 2-3a7 7 0 1 1 11 6v6'],
 insolite:['Insolite','monde','M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500L18 18M18 6l-2.500 2.500M8.500 15.500L6 18'],
 quiz:['Quiz','quiz','M9 9a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.200-1.500 2.400M12 17.500v.1'],
 wiki:['Wikipédia','monde','M3 6h4M10 6h4M17 6h4M5 6l4.500 12L14.500 6M12 6l3.500 12L19.500 6'],
 note:['Note','','M5 19l1-4L16 5l3 3L9 18z']};
const ico=p=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const ETOILE='<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M22 1l6.300 5.800 8.500-.6-.6 8.500L43 22l-6.800 6.300.6 8.500-8.500-.6L22 43l-6.300-6.800-8.500.6.600-8.500L1 22l6.800-6.300-.6-8.500 8.500.6z"/></svg>';
const IC={save:ico('M6 4h12v16l-6-4.500L6 20z'),copy:ico('M9 9h11v11H9zM5 15H4V4h11v1'),plus:ico('M12 5v14M5 12h14'),src:ico('M10 5H5v14h14v-5M14 4h6v6M20 4l-9 9'),hide:ico('M4 4l16 16M9.500 5.500A9 9 0 0 1 21 12a13 13 0 0 1-2.500 3M6 7.500A12 12 0 0 0 3 12c2 4 5.500 6.500 9 6.500 1.300 0 2.500-.3 3.600-.8'),read:ico('M12 6c-2-1.600-5-2-8-2v14c3 0 6 .4 8 2 2-1.600 5-2 8-2V4c-3 0-6 .4-8 2z'),del:ico('M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13')};

/* ---------- Cartes ---------- */
const S={}, cartes=[], parId=new Map();
const ajoute=c=>{if(parId.has(c.id))return;c.n=norm([c.t,c.x,c.th,c.ref,c.who,CATS[c.cat][0],c.arn].filter(Boolean).join(' '));cartes.push(c);parId.set(c.id,c)};
for(const s of SOURATES)S[s[0]]=s;
for(const [r,x,th] of lignes(VERSETS)){const [s,v]=r.split(':');ajoute({id:`v${s}-${v}`,cat:'coran',ref:`${S[s][2]} ${r}`,x,th,ar:ARABE[r],arn:S[s][3],s:+s,v:+v,url:`https://quran.com/fr/${s}/${v}`})}
for(const [r,who,x,th] of lignes(HADITHS)){const b=r[0]==='b',n=r.slice(1);ajoute({id:'h'+r,cat:'hadith',ref:`${b?'Al-Bukhari':'Muslim'} ${n}`,who,x,th,url:b?`https://sunnah.com/bukhari:${n}`:`https://sunnah.com/muslim:${n}${['55','91','2564','2577','2699'].includes(n)?'a':''}`})}
lignes(NOMS).forEach(([ar,t,x],i)=>ajoute({id:'n'+norm(t).replace(/[^a-z]/g,'')+(/ā/.test(t)?'2':''),cat:'noms',ref:`${i+1} sur 99`,nom:ar,t,x}));
for(const s of SOURATES)ajoute({id:'s'+s[0],cat:'sourates',ref:`Sourate ${s[0]}`,t:`${s[2]}, « ${s[3]} »`,x:`${s[5]} versets, sourate ${s[4]==='mec'?'mecquoise':'médinoise'}.`,nom:s[1],s:s[0]});
{const n={};for(const [cat,t,x] of lignes(FAITS)){n[cat]=(n[cat]||0)+1;ajoute({id:`f-${cat}-${n[cat]}`,cat,t,x})}}
lignes(QUIZ).forEach(([t,ok,a,b,c,x],i)=>ajoute({id:'q'+(i+1),cat:'quiz',t,x,ok,faux:[a,b,c]}));
for(const l of CAPITALES.trim().split('\n')){const k=l.indexOf(':'),cont=l.slice(0,k),ps=l.slice(k+1).split(';').map(p=>p.split('='));
 for(const [p,c] of ps)ajoute({id:'c-'+norm(p).replace(/[^a-z]+/g,'-'),cat:'quiz',t:`${p} : quelle est la capitale ?`,x:`${p} : ${c}.`,ok:c,pool:ps.map(z=>z[1]).filter(z=>z!==c),ref:cont})}

/* ---------- Hasard stable ---------- */
const graine=s=>{let h=1779033703;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const mele=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const jourN=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};

/* ---------- Mémoire : navigateur tout de suite, compte Claude dès que possible ---------- */
const DEF={nom:'Iqra',ac:'#dcb9a4',fond:'encre',police:'livre',fs:17,dense:'non',pause:'non',auto:'30',mix:{},cache:[]};
let docs={},pend={},db=null,base='',ecrit=false,synchro=false;
try{const o=JSON.parse(localStorage.getItem('iqra')||'{}');docs=o.docs||{};pend=o.pend||{}}catch{}
const local=()=>{try{localStorage.setItem('iqra',JSON.stringify({docs,pend}))}catch{}};
const prefs=()=>({...DEF,...(docs.prefs||{})});
const vus=()=>docs.vus?.j||{};
const met=(id,d)=>{docs[id]=d;pend[id]=1;local();envoie()};
const ote=id=>{delete docs[id];pend[id]=1;local();envoie()};
async function envoie(){
 if(!db||ecrit||!synchro)return;ecrit=true;
 try{for(let id;id=Object.keys(pend)[0];){const d=docs[id],s=JSON.stringify(d);const ref=db.doc(base+'/'+id);
  if(d)await ref.set(JSON.parse(s));else await ref.delete();
  if(JSON.stringify(docs[id])===s)delete pend[id];local()}}catch(e){setTimeout(envoie,30000)}
 ecrit=false}
async function relie(){
 const c=window.claude;if(!c?.use)return;
 c.use('sample').then(s=>{sample=s;$('#genBloc').hidden=$('#autoBloc').hidden=!s;finDeFil();autoSuite()}).catch(()=>{});
 const [d,u]=await Promise.all([c.use('db'),c.use('user')]);if(!d||!u)return;
 const id=await u.id();if(!id)return;base='data/users/'+id;db=d;
 db.collection(base).onSnapshot(s=>{if(s.metadata?.fromCache)return;
  const n={};s.docs.forEach(x=>n[x.id]=x.data());
  const lu={...(n.vus?.j||{})};let plus=false;for(const [k,v] of Object.entries(vus()))if(!(lu[k]>=v)&&!(docs.vus?.z<n.vus?.z)){lu[k]=v;plus=true}
  for(const k in pend){if(k==='vus')continue;if(docs[k])n[k]=docs[k];else delete n[k]}
  const z=Math.max(docs.vus?.z||0,n.vus?.z||0);
  if(docs.vus?.z>(n.vus?.z||0))n.vus=docs.vus;else if(Object.keys(lu).length)n.vus={j:lu,z};
  if(plus)pend.vus=1;
  const premiere=!synchro;docs=n;synchro=true;local();appliquePrefs();chargeGen();if(!$('#v-carnet').hidden)carnet();
  if(premiere&&scrollY<300&&vueNow==='fil')nouveauFil();
  envoie()},()=>{});
}

/* ---------- Apparence ---------- */
const COUL={'Rose des sables':'#dcb9a4','Perle':'#e4e1da','Menthe':'#9fd6bd','Azur':'#8fc1ec','Lilas':'#c3b4ee','Corail':'#f0907c','Citron':'#dfe07c','Rubis':'#e2657e'};
const CHOIX={fond:{encre:'Encre',noir:'Noir pur',nuit:'Bleu nuit',prune:'Prune',papier:'Papier clair'},police:{livre:'Livre',moderne:'Moderne'},dense:{non:'Aéré',oui:'Compact'},pause:{non:'Aucun',oui:'Toutes les 40 cartes'},auto:{'0':'Jamais','10':'10 par jour','30':'30 par jour','60':'60 par jour'}};
function appliquePrefs(){
 const p=prefs(),r=document.documentElement,ac=/^#[0-9a-f]{6}$/i.test(p.ac)?p.ac:DEF.ac;
 const L=[1,3,5].map(i=>parseInt(ac.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4),lum=.2126*L[0]+.7152*L[1]+.0722*L[2];
 r.dataset.fond=p.fond;r.dataset.police=p.police;r.dataset.dense=p.dense;
 r.style.setProperty('--fs',Math.min(22,Math.max(15,+p.fs||17))+'px');
 /* une couleur trop proche du fond est corrigée pour rester lisible */
 const clair=p.fond==='papier';let a=ac,l=lum;if(clair&&lum>.2){a=`color-mix(in srgb,${ac} 48%,#1a1208)`;l=0}if(!clair&&lum<.16){a=`color-mix(in srgb,${ac} 55%,#fff)`;l=.5}
 r.style.setProperty('--ac',a);r.style.setProperty('--on',l>.2?'#141012':'#fff');
 $('#nomApp').textContent=p.nom||'Iqra';document.title=p.nom||'Iqra';
}
function reglages(){
 const p=prefs();if(document.activeElement!==$('#pNom'))$('#pNom').value=p.nom;$('#pFs').value=p.fs;
 $('#pAc').innerHTML=Object.entries(COUL).map(([n,c])=>`<button style="--c:${c}" data-a="ac" data-v="${c}" aria-label="${n}" title="${n}" aria-pressed="${c===p.ac}"></button>`).join('')+`<label style="--c:conic-gradient(#f0907c,#dfe07c,#9fd6bd,#8fc1ec,#c3b4ee,#f0907c)" title="Ma couleur"><input type="color" id="pCol" value="${esc(p.ac)}" aria-label="Ma couleur"></label>`;
 for(const e of $$('[data-p]'))e.innerHTML=Object.entries(CHOIX[e.dataset.p]).map(([v,n])=>`<button data-a="opt" data-k="${e.dataset.p}" data-v="${v}" aria-pressed="${p[e.dataset.p]===v}">${n}</button>`).join('');
 $('#pMix').innerHTML=Object.keys(CATS).filter(c=>c!=='note').map(c=>`<div><label for="m-${c}">${CATS[c][0]}</label><input type="range" id="m-${c}" data-mix="${c}" min="0" max="4" step="1" value="${p.mix[c]??2}"></div>`).join('');
}
const regle=o=>{met('prefs',{...prefs(),...o});appliquePrefs()};

/* ---------- Rendu d'une carte ---------- */
const garde=id=>!!docs['s-'+id];
function carte(c,opt={}){
 const long=c.ar&&c.ar.length>230;
 let corps='';
 if(c.cat==='quiz'){const r=graine(c.id+jourN()),rep=mele([c.ok,...(c.faux||mele(c.pool,r).slice(0,3))],r);
  corps=`<h3>${esc(c.t)}</h3><div class="rep">${rep.map(x=>`<button data-a="rep" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div><p class="tx" hidden>${esc(c.x)}</p>`}
 else corps=(c.nom?`<div class="ar nom" lang="ar">${esc(c.nom)}</div>`:'')+(c.ar?`<div class="ar${long?' court':''}" lang="ar">${esc(c.ar)}</div>${long?'<button class="lien" data-a="long">Voir tout le verset en arabe</button>':''}`:'')+(c.t?`<h3>${esc(c.t)}</h3>`:'')+`<p class="tx">${esc(c.x)}</p>`;
 const g=garde(c.id),info=[c.ref,c.grade,c.who&&'rapporté par '+c.who,c.ia&&(relais?'écrit par une IA, à vérifier':'écrit par Claude, à vérifier'),c.date].filter(Boolean).join(' · ');
 const b=[];
 if(c.cat==='note')b.push(`<button data-a="delnote">${IC.del}Supprimer</button>`);
 else b.push(`<button data-a="save" class="${g?'on':''}" aria-pressed="${g}">${IC.save}<span>${g?'Gardé':'Garder'}</span></button>`);
 b.push(`<button data-a="copy">${IC.copy}Copier</button>`);
 if(c.url)b.push(`<a href="${esc(c.url)}" target="_blank" rel="noopener">${IC.src}${c.cat==='wiki'?'Article':'Source'}</a>`);
 if(c.expl)b.push(`<button data-a="expl">${IC.plus}Explication</button>`);
 if(relais&&!['coran','hadith','noms','sourates','quiz','note'].includes(c.cat))b.push(`<button data-a="savoir">${IC.plus}En savoir plus</button>`);
 if(c.s)b.push(`<button data-a="sourate" data-v="${c.s}" data-w="${c.v||''}">${IC.read}Lire</button>`);
 if(sample&&!['coran','hadith','noms','sourates','quiz','note'].includes(c.cat))b.push(`<button data-a="creuse">${IC.plus}Creuser</button>`);
 if(relais&&!['coran','hadith','noms','sourates','quiz','note','wiki'].includes(c.cat))b.push(`<a data-a="creuseLien" href="${esc(lienClaude(question(c)))}" target="_blank" rel="noopener">${IC.src}Claude</a>`);
 if(c.cat!=='note'&&!opt.fixe)b.push(`<button data-a="hide" aria-label="Ne plus voir" title="Ne plus voir">${IC.hide}</button>`);
 return `<article class="post" data-id="${esc(c.id)}"><div class="av">${ETOILE}${ico(CATS[c.cat][2])}</div><div><div class="hd"><b>${CATS[c.cat][0]}</b><span class="sub">${esc(info)}</span></div>${corps}<div class="acts">${b.join('')}</div></div></article>`}

/* ---------- Fil ---------- */
let sample=null,onglet='tout',file=null,tours=0,nb=0,vueNow='fil',fini=false;
const ONGLETS={tout:'Pour toi',islam:'Islam',monde:'Culture',quiz:'Quiz'};
function prepare(){
 const p=prefs(),v=vus(),cache=new Set(p.cache),r=graine(jourN()+onglet+Object.keys(v).length),neuf={},vieux=[];
 for(const c of cartes){if(cache.has(c.id)||onglet!=='tout'&&CATS[c.cat][1]!==onglet)continue;if((p.mix[c.cat]??2)==0&&onglet==='tout')continue;
  if(v[c.id])vieux.push(c);else(neuf[c.cat]??=[]).push(c)}
 for(const k in neuf)neuf[k]=mele(neuf[k],r);
 vieux.sort((a,b)=>v[a.id]-v[b.id]);
 file={neuf,vieux,r,avant:'',p};fini=false}
function suivante(){
 const {neuf,vieux,r,p}=file;let ks=Object.keys(neuf).filter(k=>neuf[k].length);
 if(!ks.length){const c=vieux.shift();return c&&{c,vieux:true}}
 if(ks.length>1)ks=ks.filter(k=>k!==file.avant);
 const w=ks.map(k=>({coran:2.2,hadith:2,quiz:.9}[k]||1.2)*(p.mix[k]??2)*Math.sqrt(neuf[k].length)+.001);
 let x=r()*w.reduce((a,b)=>a+b,0),i=0;while((x-=w[i])>0&&i<ks.length-1)i++;
 file.avant=ks[i];return{c:neuf[ks[i]].pop()}}
const reste=()=>Object.values(file.neuf).reduce((n,l)=>n+l.length,0);
function verse(){
 if(fini)return;
 if(webOk()&&reste()<14){if(!charge)recharge().then(()=>{if(vueNow==='fil')verse()});return}
 let h='';
 for(let i=0;i<12;i++){const s=suivante();if(!s){fini=true;break}
  if(s.vieux&&!file.dit){file.dit=1;h+=`<div class="sep"><p>Tu as vu toutes les cartes neuves de ce fil. La suite reprend les plus anciennes.</p>${sample?'<button class="btn" data-a="encore">Écrire 10 cartes nouvelles</button>':relais?'<button class="btn" data-a="plusCartes">Avoir de nouvelles cartes</button>':''}</div>`}
  h+=carte(s.c);nb++;
  if(prefs().pause==='oui'&&nb%40===0)h+=`<div class="sep"><p>40 cartes de plus dans la tête. Un verre d'eau, et tu reprends ?</p></div>`}
 $('#fil').insertAdjacentHTML('beforeend',h);$$('#fil .post:not([data-o])').forEach(e=>{e.dataset.o=1;oeil.observe(e)});finDeFil();autoSuite();
 if(webOk()&&!charge&&((file.neuf.wiki?.length||0)<8||(file.neuf.hadith?.length||0)<12))recharge()}
/* ---------- Cartes venues du web : le fil ne s'arrête pas ----------
   Wikipédia (articles « de qualité » et « bons articles », CC BY-SA) et HadeethEnc.com (hadiths traduits et expliqués, affichés sans modification). */
const relais=!window.claude?.use;
let charge=false,echecs=0,pauseWeb=0;
const veut=c=>(onglet==='tout'?(prefs().mix[c]??2)>0:CATS[c][1]===onglet);
const webOk=()=>relais&&navigator.onLine!==false&&Date.now()>pauseWeb&&(veut('wiki')||veut('hadith'));
const WP='https://fr.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&action=query&';
const EVITE=/porno|érotiq|sexuel|tueur en série|tueuse en série/i;
const connu=id=>parId.has(id)||vus()[id]||prefs().cache.includes(id);
const pioche=(l,n)=>mele(l,Math.random).slice(0,n);
const depuisWiki=p=>({id:'w'+p.pageid,cat:'wiki',t:p.title,x:(p.extract||'').trim(),ref:p.description||'',url:/^https:\/\/fr\.wikipedia\.org\//.test(p.fullurl)?p.fullurl:'',web:1,pid:p.pageid});
const bonWiki=p=>p&&!p.missing&&(p.extract||'').length>90&&!EVITE.test(p.extract+' '+(p.description||''));
async function wikiHasard(n){
 const L=()=>String.fromCharCode(65+Math.random()*26|0),liste=c=>appel(WP+`list=categorymembers&cmnamespace=0&cmtype=page&cmlimit=200&cmsort=sortkey&cmtitle=${encodeURIComponent('Catégorie:'+c)}&cmstartsortkeyprefix=${L()+L()}`);
 const ls=await Promise.all(['Article de qualité','Bon article'].map(liste));
 const ids=ls.flatMap(l=>pioche((l.query?.categorymembers||[]).filter(p=>!connu('w'+p.pageid)),n/2|0)).map(p=>p.pageid);
 /* les meilleurs articles sont presque tous lus : on élargit aux articles assez longs, tirés au hasard dans des thèmes choisis */
 if(ids.length<8){const q='articletopic:history|space|biology|physics|earth-and-environment|philosophy-and-religion|literature|technology';
  const g=await appel(WP+`list=search&srnamespace=0&srsort=random&srlimit=500&srprop=size&srsearch=${encodeURIComponent(q)}`);
  ids.push(...pioche((g.query?.search||[]).filter(p=>p.size>10000&&!/^(Liste|\(?\d)/.test(p.title)&&!connu('w'+p.pageid)),n-ids.length).map(p=>p.pageid))}
 if(!ids.length)return[];
 const d=await appel(WP+`prop=extracts|description|info&inprop=url&exintro=1&explaintext=1&exsentences=4&exlimit=max&pageids=${[...new Set(ids)].slice(0,20).join('|')}`);
 return(d.query?.pages||[]).filter(bonWiki).map(depuisWiki)}
async function wikiCherche(q,n,phrases=4){
 const d=await appel(WP+`generator=search&gsrnamespace=0&gsrlimit=${n}&gsrsearch=${encodeURIComponent(q)}&prop=extracts|description|info&inprop=url&exintro=1&explaintext=1&exsentences=${phrases}&exlimit=max`);
 return(d.query?.pages||[]).sort((a,b)=>a.index-b.index).filter(bonWiki).map(depuisWiki)}
async function hadithsWeb(n){
 const H='https://hadeethenc.com/api/v1/hadeeths/',C={1:55,3:364,5:527,7:179},k=pioche([1,3,5,5,5,7],1)[0];
 const l=await appel(H+`list/?language=fr&category_id=${k}&page=${1+(Math.random()*Math.ceil(C[k]/20)|0)}&per_page=20`);
 const ids=pioche((l.data||[]).filter(x=>!connu('e'+x.id)),n).map(x=>x.id);
 const r=await Promise.allSettled(ids.map(i=>appel(H+`one/?language=fr&id=${i}`)));
 return r.map(x=>x.value).filter(h=>h&&h.hadeeth&&/authentique|bon/i.test(h.grade||'')).map(h=>({id:'e'+h.id,cat:'hadith',x:h.hadeeth,ref:h.attribution||'',grade:h.grade,expl:[h.explanation,...(h.hints||[]).map(z=>'• '+z.trim())].filter(Boolean).join('\n\n'),url:'https://hadeethenc.com/fr/browse/hadith/'+h.id,web:1}))}
async function recharge(){
 if(charge)return;charge=true;const o=onglet,j=[];finDeFil();
 if(veut('wiki'))j.push(wikiHasard(20));if(veut('hadith'))j.push(hadithsWeb(6));
 const l=(await Promise.allSettled(j)).flatMap(x=>x.value||[]);
 for(const c of l){if(parId.has(c.id))continue;ajoute(c);if(file&&onglet===o)(file.neuf[c.cat]??=[]).unshift(c)}
 if(l.length){echecs=0;if(file&&onglet===o)fini=false}else if(++echecs>1){pauseWeb=Date.now()+60000;echecs=0}
 charge=false;finDeFil()}
addEventListener('online',()=>{pauseWeb=0});
function ouvrePlus(post,b){const a=post.querySelector('.plus');if(a){a.remove();return null}const d=document.createElement('div');d.className='plus';b.closest('.acts').before(d);return d}
async function savoir(c,post,b){
 const d=ouvrePlus(post,b);if(!d)return;d.textContent='Recherche…';
 try{
  if(c.pid){const r=await appel(WP+`prop=extracts&exintro=1&explaintext=1&pageids=${c.pid}`);d.textContent=(r.query.pages[0].extract||'').trim().replace(/\n+/g,'\n\n');return}
  const nom=(c.x.match(/(?<=[a-zéèà,;:] )(?:[A-ZÉÈÎ][\p{L}'’-]+)(?: (?:(?:al|ibn|de|du|la|von) ?-?)?[A-ZÉÈÎ][\p{L}'’-]+)*/u)||[])[0];
  const l=[],vu=new Set();for(const q of[c.t.replace(/[«»?!]/g,' '),nom])if(q&&l.length<3)for(const x of await wikiCherche(q,3,2))if(!vu.has(x.id)&&l.length<3){vu.add(x.id);l.push(x)}
  d.textContent=l.length?'Sur Wikipédia, autour de ce sujet :':'Rien trouvé sur Wikipédia. Essaie avec Claude.';
  for(const x of l){const a=document.createElement('a');a.href=x.url;a.target='_blank';a.rel='noopener';a.textContent=x.t;const p=document.createElement('div');p.textContent=x.x;d.append(a,p)}
 }catch{d.textContent="Wikipédia ne répond pas. Vérifie ta connexion et réessaie."}}

/* suite automatique : quand il reste moins de 40 cartes neuves (hors quiz), Claude en écrit 10, dans la limite du jour */
const LOT=10;let autoStop=false;
const catsAuto=()=>onglet==='islam'?['termes','islam','civ']:catsIA().filter(c=>onglet!=='tout'||(prefs().mix[c]??2)>0).filter(c=>onglet==='tout'||CATS[c][1]===onglet);
const autoFait=()=>docs.auto?.j===jourN()?docs.auto.n:0;
const autoMax=()=>Math.min(60,+prefs().auto||0);
async function autoSuite(){
 if(!sample||occupe||autoStop||!file||vueNow!=='fil'||onglet==='quiz'||document.hidden)return;
 if(db&&!synchro)return;
 const reste=Object.entries(file.neuf).reduce((n,[k,l])=>n+(k==='quiz'?0:l.length),0);
 if(reste>=40||autoFait()+LOT>autoMax())return;
 const cats=catsAuto();if(!cats.length)return;
 occupe=true;const o=onglet;finDeFil();
 try{const l=await ecris('',LOT,cats);met('auto',{j:jourN(),n:autoFait()+LOT});
  if(file&&onglet===o){const dans=new Set(Object.values(file.neuf).flat().map(c=>c.id));for(const c of l)if(!dans.has(c.id)&&!$(`#fil [data-id="${c.id}"]`))(file.neuf[c.cat]??=[]).push(c);fini=false}
 }catch(e){autoStop=true}
 occupe=false;finDeFil();
 if(!autoStop&&vueNow==='fil'&&$('#bas').getBoundingClientRect().top<innerHeight+1200)verse()}
function finDeFil(){$('#bas').innerHTML=fini&&occupe?'<span class="sub">Claude écrit la suite…</span>':charge&&!fini?'<span class="sub">Nouvelles cartes en route…</span>':fini?`<p>C'est tout pour ce fil.${sample&&autoMax()&&autoFait()+LOT>autoMax()?' Les cartes automatiques du jour sont déjà écrites, la suite arrive demain.':''}</p><div class="ligne" style="justify-content:center">${sample?'<button class="btn" data-a="encore">Écrire 10 cartes nouvelles</button>':relais?'<button class="btn" data-a="plusCartes">Avoir de nouvelles cartes</button>':''}<button class="btn b" data-a="refait">Remonter et remélanger</button></div>`:'<span class="sub">Chargement de la suite…</span>'}
function nouveauFil(){$('#fil').innerHTML='';nb=0;prepare();verse()}
/* une carte est « lue » après une seconde à l'écran */
const minut=new Map();let tVus;const lus={};
const oeil=new IntersectionObserver(es=>{for(const e of es){const id=e.target.dataset.id;
 if(e.isIntersecting)minut.set(id,setTimeout(()=>{lus[id]=jourN();oeil.unobserve(e.target);clearTimeout(tVus);tVus=setTimeout(noteVus,2500)},1000));
 else clearTimeout(minut.get(id))}},{threshold:.5});
function noteVus(){if(!Object.keys(lus).length)return;met('vus',{...(docs.vus||{}),j:{...vus(),...lus}});for(const k in lus)delete lus[k]}
addEventListener('pagehide',noteVus);document.addEventListener('visibilitychange',()=>document.hidden&&noteVus());
const sent=new IntersectionObserver(e=>{if(e[0].isIntersecting&&vueNow==='fil'&&file)verse()},{rootMargin:'1200px'});

/* ---------- Carte du jour ---------- */
const duJour=(cat,k=0,f=()=>true)=>{const l=mele(cartes.filter(c=>c.cat===cat&&!c.ia&&f(c)),graine('fixe'+cat));return l[(jourN()+k)%l.length]};
let leJour=0;
function hero(){
 leJour=jourN();const c=duJour('coran',0,c=>c.ar.length<150&&!/extrait/.test(c.x)&&!/,$/.test(c.x));
 let m='';for(let y=0;y<7;y++)for(let x=0;x<11;x++){const X=x*60,Y=y*60;m+=`<g transform="translate(${X} ${Y})"><path d="M-21-21h42v42h-42z"/><path d="M0-29.700L29.700 0 0 29.700-29.700 0z"/><circle r="8"/></g>`}
 const d=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
 $('#jour').innerHTML=`<svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true">${m}</svg><div data-id="${c.id}"><p class="sub">Verset du ${esc(d)}</p><div class="ar" lang="ar">${esc(c.ar)}</div><p class="fr">${esc(c.x)}</p><p class="sub">${esc(c.ref)}</p><div class="acts"><button data-a="save" class="${garde(c.id)?'on':''}" aria-pressed="${garde(c.id)}">${IC.save}<span>${garde(c.id)?'Gardé':'Garder'}</span></button><button data-a="copy">${IC.copy}Copier</button><button data-a="sourate" data-v="${c.s}" data-w="${c.v}">${IC.read}Lire la sourate</button></div></div>`;
 const h=duJour('hadith',0,c=>c.x.length<200),t=duJour('termes'),l=duJour('livre');
 $('#cote').innerHTML=[['Hadith du jour',h.x,h.ref],[`Le mot du jour : ${t.t}`,t.x,''],['À lire',l.t,l.x]].map(([a,b,c])=>`<div><h2>${esc(a)}</h2><p>${esc(b)}</p>${c?`<p class="sub" style="font:14px/1.45 'Instrument Sans',sans-serif;margin-top:6px">${esc(c)}</p>`:''}</div>`).join('')}

/* ---------- Explorer ---------- */
let sujet='',montre=30;
function cherche(){
 const q=norm($('#q').value).trim(),R=$('#res');$('#decouvre').hidden=!!q;
 $$('#sujets button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===sujet));
 if(!q&&!sujet){R.hidden=true;return}
 const m=q.split(/\s+/).filter(Boolean),l=cartes.filter(c=>(q||c.cat===sujet)&&m.every(x=>c.n.includes(x)));
 if(q)l.sort((a,b)=>norm(b.t||'').includes(q)-norm(a.t||'').includes(q));
 R.hidden=false;R.innerHTML=l.length?`<p class="sub" style="padding:14px 18px">${l.length} carte${l.length>1?'s':''}${q?'':' : '+CATS[sujet][0]}</p>`+l.slice(0,montre).map(c=>carte(c,{fixe:1})).join('')+(l.length>montre?'<div class="sep"><button class="btn b" data-a="plusres">Voir plus</button></div>':''):`<div class="sep"><p>Rien sur « ${esc($('#q').value)} ».</p>${sample?`<button class="btn" data-a="gensujet">Demander 8 cartes à Claude</button>`:'<button class="btn" data-a="wikiq">Chercher sur Wikipédia</button>'}</div>`;
 if(!q)$('#sujets').after(R);else $('#decouvre').after(R)}
function explorer(){
 $('#sujets').innerHTML=Object.keys(CATS).filter(c=>c!=='note'&&c!=='wiki').map(c=>`<button data-a="sujet" data-v="${c}" aria-pressed="${c===sujet}">${ico(CATS[c][2])}${CATS[c][0]}</button>`).join('');
 $('#sourates').innerHTML=SOURATES.map(s=>`<button data-a="sourate" data-v="${s[0]}"><span class="sub">${s[0]}</span><span>${esc(s[2])}<small>${esc(s[3])}, ${s[5]} versets</small></span><span class="ar" lang="ar">${esc(s[1])}</span></button>`).join('')}

/* ---------- Lecture d'une sourate ---------- */
let coran=null,dOu='explorer',pos={},lecture=0;const frSour={};
/* Traduction de Muhammad Hamidullah, lue telle quelle chez QuranEnc.com, sinon chez alquran.cloud. À afficher sans la modifier et en citant la source. */
const appel=async u=>{const a=new AbortController(),t=setTimeout(()=>a.abort(),9000);try{const r=await fetch(u,{signal:a.signal});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}};
async function hamidullah(n){
 if(frSour[n])return frSour[n];let o;
 try{const l=(await appel(`https://quranenc.com/api/v1/translation/sura/french_hameedullah/${n}`)).result;
  o={src:'QuranEnc.com',url:`https://quranenc.com/fr/browse/french_hameedullah/${n}`,m:new Map(l.map(x=>[+x.aya,{t:x.translation,n:x.footnotes||''}]))}}catch{}
 if(o?.m.size!==S[n][5]){const l=(await appel(`https://api.alquran.cloud/v1/surah/${n}/fr.hamidullah`)).data.ayahs;
  o={src:'alquran.cloud',url:'https://alquran.cloud',m:new Map(l.map(x=>[x.numberInSurah,{t:x.text,n:''}]))}}
 if(o.m.size!==S[n][5])throw 0;
 return frSour[n]=o}
async function sourate(n,v){
 const s=S[n],moi=++lecture;if(vueNow!=='sourate'){pos[vueNow]=scrollY;dOu=vueNow}montreVue('sourate');
 $('#sNom').textContent=`${s[2]}, « ${s[3]} »`;$('#sInfo').textContent=`Sourate ${n}, ${s[5]} versets`;
 const T=$('#sTexte');T.innerHTML='<p class="sub">Ouverture du texte…</p>';scrollTo(0,0);
 const quran=`<a class="lien" style="display:inline" href="https://quran.com/fr/${n}" target="_blank" rel="noopener">quran.com</a>`;
 const fr=hamidullah(n).catch(()=>null);
 try{coran??=await(await fetch('coran.json?v=4')).json()}catch{if(moi===lecture)T.innerHTML=`<p>Le texte n'a pas pu se charger. Lire sur ${quran}</p>`;return}
 if(moi!==lecture)return;
 const st='font:400 calc(var(--fs) + 1px)/1.55 var(--lect);margin-top:6px';
 T.innerHTML='<p class="sub" id="sCred">Chargement de la traduction…</p>'+coran.filter(x=>x[0]===n).map(x=>`<div id="a${x[1]}" style="padding:14px 0;border-bottom:1px solid var(--line)"><div class="ar" lang="ar" style="font-size:calc(var(--fs) + 12px)">${esc(x[2])} <span style="color:var(--ac);font-size:.7em">﴿${x[1].toLocaleString('ar-EG')}﴾</span></div><p class="fr" style="${st}" hidden></p><p class="sub nt" style="margin-top:4px;white-space:pre-line" hidden></p></div>`).join('')+(n<114?`<div class="sep" style="border:0"><button class="btn b" data-a="sourate" data-v="${n+1}">Sourate suivante : ${esc(S[n+1][2])}</button></div>`:'');
 const vise=()=>document.getElementById('a'+v)?.scrollIntoView({block:'center'});if(v)vise();const y=scrollY;
 const o=await fr;if(moi!==lecture)return;
 const miens=o?null:new Map(cartes.filter(c=>c.cat==='coran'&&c.s===n).map(c=>[c.v,{t:c.x,n:''}]));
 for(const [a,x] of o?o.m:miens){const d=document.getElementById('a'+a);if(!d||!x.t)continue;const p=d.querySelector('.fr');p.textContent=x.t;p.hidden=false;if(x.n){const q=d.querySelector('.nt');q.textContent=x.n;q.hidden=false}}
 $('#sCred').innerHTML=o?`Traduction du sens : Muhammad Hamidullah, <a class="lien" style="display:inline" href="${o.url}" target="_blank" rel="noopener">${o.src}</a>`:`La traduction complète n'a pas pu se charger ici. Elle est sur ${quran}. Seuls les versets du fil sont traduits ci-dessous.`;
 if(v&&Math.abs(scrollY-y)<60)vise()}

/* ---------- Carnet ---------- */
function carnet(){
 const j=jourN(),v=vus(),n=Object.values(v).filter(x=>x===j).length,tot=cartes.length;
 $('#stats').textContent=`${n} carte${n>1?'s':''} lue${n>1?'s':''} aujourd'hui, ${Object.keys(v).filter(k=>parId.has(k)).length} sur ${tot} en tout.`;
 const l=Object.entries(docs).filter(([k])=>/^[sn]-/.test(k)).sort((a,b)=>(b[1].d||0)-(a[1].d||0)).map(([k,d])=>k[0]==='n'?{id:k,cat:'note',x:d.x,date:new Date(d.d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}:parId.get(k.slice(2))).filter(Boolean);
 $('#saved').innerHTML=l.map(c=>carte(c,{fixe:1})).join('')||'<div class="sep"><p>Ton carnet est vide. Touche « Garder » sur une carte, ou écris ta première note.</p></div>'}

/* ---------- Claude ---------- */
function chargeGen(){for(const [k,d] of Object.entries(docs))if(k.startsWith('s-')&&d.c&&CATS[d.c.cat]&&typeof d.c.x==='string'&&/^https:\/\//.test(d.c.url))ajoute({...d.c,n:undefined});
 for(const [k,d] of Object.entries(docs))if(k.startsWith('g-')&&Array.isArray(d.l))d.l.forEach((x,i)=>x&&CATS[x.c]&&typeof x.x==='string'&&ajoute({id:`${k}-${i}`,cat:x.c,t:String(x.t||''),x:x.x,ia:1,th:d.q||''}))}
let occupe=false;
/* Hors de Claude, aucun compte n'est relié : on ouvre claude.ai avec la question prête, et on recolle la réponse ici. */
const lienClaude=t=>'https://claude.ai/new?q='+encodeURIComponent(t);
const question=c=>`Je veux en savoir plus sur cette carte.\nTitre : ${c.t}\nTexte : ${c.x}\nExplique en français, simplement, le contexte, le pourquoi et une chose étonnante. Vérifie avec des sources et corrige la carte si elle est inexacte. S'il s'agit d'islam : présente les avis reconnus et leurs divergences sans trancher.`;
function copieInvite(t){navigator.clipboard?.writeText(t).then(()=>toast("Question copiée. Si Claude s'ouvre vide, colle-la."),()=>{})}
function lisReponse(t){const a=t.indexOf('['),b=t.lastIndexOf(']');if(a<0||b<a)return[];const z=t.slice(a,b+1);for(const y of[z,z.replace(/[\u201c\u201d]/g,'"')])try{return trie(JSON.parse(y),catsIA())}catch{}return[]}
function versFil(neuves){
 onglet='tout';montreOnglets();if(location.hash!=='#fil')location.hash='fil';montreVue('fil');nouveauFil();
 for(const c of neuves)if(file.neuf[c.cat])file.neuf[c.cat]=file.neuf[c.cat].filter(x=>x!==c);
 neuves.forEach(c=>$(`#fil [data-id="${c.id}"]`)?.remove());
 $('#fil').insertAdjacentHTML('afterbegin',neuves.map(c=>carte(c)).join(''));$$('#fil .post:not([data-o])').forEach(e=>{e.dataset.o=1;oeil.observe(e)});
 setTimeout(()=>{$('#fil').scrollIntoView();scrollBy(0,-60)},60);toast(`${neuves.length} nouvelle${neuves.length>1?'s':''} carte${neuves.length>1?'s':''} dans ton fil`)}
const catsIA=()=>Object.keys(CATS).filter(c=>!['coran','hadith','noms','sourates','quiz','note','fiqh','wiki'].includes(c));
function invite(q,nbc,cats,max){
 const deja=mele(cartes.filter(c=>c.t&&cats.includes(c.cat)),Math.random).sort((a,b)=>(b.ia||0)-(a.ia||0)).slice(0,max).map(c=>c.t).join(' ; ');
 return `Écris ${nbc} cartes de culture générale en français pour un fil de lecture personnel. ${q?`Sujet demandé par le lecteur : ${JSON.stringify(q)}.`:'Sujets très variés et surprenants, dans des catégories différentes.'}
Règles : uniquement des faits établis dont tu es sûr ; si un fait est débattu, dis-le ; pas de chiffre incertain, pas d'actualité. Deux ou trois phrases simples et vivantes, qui apprennent vraiment quelque chose. Titre court. Pas de tiret long, pas d'émoji.
Religion : ne cite et ne paraphrase aucun verset ni hadith, ne donne aucun avis juridique. Tu peux parler d'histoire, de vocabulaire et de savants.
Ne reprends pas ces cartes existantes : ${deja}.
Catégories possibles pour "c" : ${cats.map(c=>c+' ('+CATS[c][0]+')').join(', ')}.
Réponds seulement avec un tableau JSON : [{"c":"categorie","t":"titre","x":"texte"}]`}
const trie=(r,cats)=>(Array.isArray(r)?r:[]).filter(x=>x&&cats.includes(x.c)&&typeof x.t==='string'&&typeof x.x==='string'&&x.x.length>20).slice(0,40).map(x=>({c:x.c,t:x.t.slice(0,140),x:x.x.slice(0,900)}));
async function ecris(q,nbc,cats){
 const r=await sample.json(invite(q,nbc,cats,250),{cache:false});
 const l=trie(r,cats);
  if(!l.length)throw{code:'vide'};
  const id='g-'+Date.now();met(id,{d:Date.now(),q:q||'',l});chargeGen();
  return l.map((_,i)=>parId.get(id+'-'+i));
}
async function genere(q,nbc,bouton){
 if(!sample||occupe)return;occupe=true;const txt=bouton?.textContent;if(bouton){bouton.disabled=true;bouton.textContent='Claude écrit…'}
 try{
  const neuves=await ecris(q,nbc,catsIA());
  versFil(neuves);
 }catch(e){toast(e?.code==='rate_limited'?'Limite atteinte pour le moment. Réessaie plus tard.':e?.code==='not_granted'?"Claude n'a pas l'autorisation d'écrire ici.":"Claude n'a pas réussi à écrire les cartes. Réessaie.")}
 occupe=false;if(bouton?.isConnected){bouton.disabled=false;bouton.textContent=txt}}
async function creuse(c,post,b){
 if(post.querySelector('.plus')){post.querySelector('.plus').remove();return}
 const d=document.createElement('div');d.className='plus';d.textContent='Claude cherche…';b.closest('.acts').before(d);b.disabled=true;
 try{let web=false;try{web=(await sample.limits()).webSearch}catch{}
  const r=await sample(`Un lecteur curieux veut en savoir plus sur cette carte.\nTitre : ${c.t}\nTexte : ${c.x}\nExplique en français, en 120 à 180 mots, sans titre, sans markdown et sans émoji : le contexte, le pourquoi, et une chose étonnante. Corrige la carte si elle est inexacte. S'il s'agit d'islam : présente les avis reconnus et leurs divergences, ne tranche pas, ne cite un verset ou un hadith que si une source trouvée le confirme.`,{...(web?{webSearch:true}:{}),onText:o=>{d.textContent=o.text}});
  d.textContent=r.text;(r.sources||[]).slice(0,4).forEach(s=>{if(!/^https?:\/\//.test(s.url))return;const a=document.createElement('a');a.href=s.url;a.target='_blank';a.rel='noopener';a.textContent=s.title||s.url;d.append(a)})
 }catch(e){d.textContent=e?.code==='rate_limited'?'Limite atteinte pour le moment. Réessaie plus tard.':"La réponse n'est pas arrivée. Referme et réessaie."}
 b.disabled=false}

/* ---------- Navigation et actions ---------- */
function montreVue(v){vueNow=v;for(const s of $$('main>section'))s.hidden=s.id!=='v-'+v;
 for(const a of $$('nav a'))a.toggleAttribute('aria-current',0),a.hash==='#'+(v==='sourate'?dOu:v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')}
function route(){let v=location.hash.slice(1);if(!['fil','explorer','carnet','style'].includes(v))v='fil';
 if(vueNow!==v)pos[vueNow]=scrollY;montreVue(v);if(v==='carnet')carnet();if(v==='style')reglages();if(v==='explorer')cherche();
 if(v==='fil'&&!file)nouveauFil();scrollTo(0,pos[v]||0)}
const montreOnglets=()=>$('#tabs').innerHTML=Object.entries(ONGLETS).map(([k,n])=>`<button data-a="onglet" data-v="${k}" aria-pressed="${k===onglet}">${n}</button>`).join('');
let tT;function toast(m,annule){const t=$('#toast');t.textContent=m;if(annule){const b=document.createElement('button');b.textContent='Annuler';b.onclick=()=>{annule();t.hidden=true};t.append(b)}t.hidden=false;clearTimeout(tT);tT=setTimeout(()=>t.hidden=true,annule?6000:2800)}
const A={
 onglet(b){onglet=b.dataset.v;montreOnglets();nouveauFil();scrollTo(0,0)},
 refait(){noteVus();nouveauFil();scrollTo(0,0)},
 encore(b){genere('',10,b)},
 save(b,c){const k='s-'+c.id;if(docs[k])ote(k);else met(k,c.web?{d:Date.now(),c:{id:c.id,cat:c.cat,t:c.t||'',x:c.x,ref:c.ref||'',grade:c.grade||'',expl:c.expl||'',url:c.url,web:1,...(c.pid?{pid:c.pid}:{})}}:{d:Date.now()});const g=garde(c.id);
  for(const x of $$(`[data-id="${CSS.escape(c.id)}"] [data-a=save]`)){x.classList.toggle('on',g);x.setAttribute('aria-pressed',g);x.querySelector('span').textContent=g?'Gardé':'Garder'}},
 async copy(b,c,p){const x=c||{x:p.querySelector('.tx').textContent};const t=[x.ar||x.nom,x.t,x.x,[x.cat&&CATS[x.cat][0],x.ref].filter(Boolean).join(', ')].filter(Boolean).join('\n\n');
  try{await navigator.clipboard.writeText(t);toast('Copié')}catch{toast('La copie est bloquée ici. Sélectionne le texte à la main.')}},
 hide(b,c,p){const v=prefs().cache;regle({cache:[...v,c.id]});p.hidden=true;toast('Tu ne verras plus cette carte',()=>{regle({cache:prefs().cache.filter(x=>x!==c.id)});p.hidden=false})},
 long(b,c,p){p.querySelector('.ar').classList.remove('court');b.remove()},
 rep(b,c,p){for(const x of p.querySelectorAll('.rep button')){x.disabled=true;if(x.dataset.v===c.ok)x.classList.add('ok');else if(x===b)x.classList.add('ko')}const t=p.querySelector('.tx');t.textContent=(b.dataset.v===c.ok?'Bien joué. ':'Raté. ')+c.x;t.hidden=false},
 creuse(b,c,p){creuse(c,p,b)},
 savoir(b,c,p){savoir(c,p,b)},
 expl(b,c,p){const d=ouvrePlus(p,b);if(d)d.textContent=c.expl+'\n\nSource : HadeethEnc.com'},
 wikiq(b){sujetWiki($('#q').value.trim(),b)},
 creuseLien(b,c){copieInvite(question(c))},
 plusCartes(){sujet='';$('#q').value='';location.hash='explorer';setTimeout(()=>{$('#relBloc').scrollIntoView({block:'center'});$('#relQ').focus()},80)},
 delnote(b,c,p){const k=p.dataset.id,d=docs[k];ote(k);carnet();toast('Note supprimée',()=>{met(k,d);carnet()})},
 sourate(b){sourate(+b.dataset.v,+b.dataset.w)},
 retour(){const v=dOu;montreVue(v);scrollTo(0,pos[v]||0)},
 sujet(b){sujet=sujet===b.dataset.v?'':b.dataset.v;montre=30;cherche()},
 plusres(){montre+=30;const y=scrollY;cherche();scrollTo(0,y)},
 gensujet(b){genere($('#q').value.trim(),8,b)},
 ac(b){regle({ac:b.dataset.v});reglages()},
 opt(b){regle({[b.dataset.k]:b.dataset.v});reglages()},
 raz(){const a=prefs();regle({...DEF,mix:a.mix,cache:a.cache});reglages();toast('Style remis à zéro',()=>{regle(a);reglages()})},
 revoir(){const a=docs.vus;for(const k in lus)delete lus[k];met('vus',{j:{},z:Date.now()});file=null;toast('Tout redevient neuf',()=>{if(a){met('vus',{...a,z:Date.now()});file=null}})}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const p=b.closest('[data-id]');A[b.dataset.a]?.(b,p&&parId.get(p.dataset.id),p)});
$('#q').addEventListener('input',()=>{montre=30;cherche()});
$('#genForm').addEventListener('submit',e=>{e.preventDefault();const q=$('#genQ').value.trim();if(!q){$('#genQ').focus();return}genere(q,8,$('#genB'))});
$('#noteForm').addEventListener('submit',e=>{e.preventDefault();const x=$('#note').value.trim();if(!x)return;met('n-'+Date.now(),{x,d:Date.now()});$('#note').value='';try{localStorage.removeItem('iqra-brouillon')}catch{}carnet()});
$('#note').addEventListener('input',e=>{try{localStorage.setItem('iqra-brouillon',e.target.value)}catch{}});try{$('#note').value=localStorage.getItem('iqra-brouillon')||''}catch{}
$('#pNom').addEventListener('input',e=>regle({nom:e.target.value}));
$('#pFs').addEventListener('input',e=>regle({fs:+e.target.value}));
$('#pAc').addEventListener('input',e=>regle({ac:e.target.value}));$('#pAc').addEventListener('change',reglages);
$('#pMix').addEventListener('change',e=>{const c=e.target.dataset.mix;if(c){regle({mix:{...prefs().mix,[c]:+e.target.value}});file=null}});
/* raccourcis clavier : j/k carte suivante/précédente, s garder, / chercher */
let vise=-1;document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName)||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='/'){e.preventDefault();location.hash='explorer';setTimeout(()=>$('#q').focus(),50)}
 if(vueNow!=='fil')return;const l=$$('#fil .post:not([hidden])');
 if(e.key==='j'||e.key==='k'){vise=Math.max(0,Math.min(l.length-1,vise+(e.key==='j'?1:-1)));l.forEach((x,i)=>x.classList.toggle('vise',i===vise));l[vise]?.scrollIntoView({block:'center'})}
 if(e.key==='s')l[vise]?.querySelector('[data-a=save]')?.click()});
$('#relBloc').hidden=!relais;
async function sujetWiki(q,b){
 if(b.disabled)return;const t=b.textContent;b.disabled=true;b.textContent='Recherche…';
 try{const l=(q?await wikiCherche(q,20):await wikiHasard(12)).filter(c=>!vus()[c.id]).slice(0,10);
  if(!l.length)toast(q?'Rien de neuf sur ce sujet. Essaie un autre mot.':'Rien trouvé. Réessaie.');
  else{l.forEach(ajoute);$('#q').value='';$('#relQ').value='';majLien();versFil(l.map(c=>parId.get(c.id)))}
 }catch{toast('Wikipédia ne répond pas. Vérifie ta connexion.')}
 b.disabled=false;b.textContent=t}
$('#wikForm').addEventListener('submit',e=>{e.preventDefault();sujetWiki($('#relQ').value.trim(),$('#wikB'))});
const majLien=()=>{$('#relLien').href=lienClaude(invite($('#relQ').value.trim(),10,catsIA(),50))};
$('#relQ').addEventListener('input',majLien);
$('#relLien').addEventListener('click',()=>{majLien();copieInvite(invite($('#relQ').value.trim(),10,catsIA(),50));$('#relSuite').hidden=false});
$('#relForm').addEventListener('submit',e=>{e.preventDefault();const l=lisReponse($('#relR').value),E=$('#relErr');E.hidden=!!l.length;if(!l.length)return;
 const id='g-'+Date.now();met(id,{d:Date.now(),q:$('#relQ').value.trim(),l});chargeGen();$('#relR').value='';$('#relQ').value='';$('#relSuite').hidden=true;majLien();versFil(l.map((_,i)=>parId.get(id+'-'+i)))});
addEventListener('hashchange',route);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&leJour!==jourN()){hero();if(vueNow==='fil'){nouveauFil();scrollTo(0,0)}else file=null}});

chargeGen();appliquePrefs();montreOnglets();hero();explorer();if(relais)majLien();route();sent.observe($('#bas'));relie().catch(()=>{});
}
