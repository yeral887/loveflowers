const CFG={tel:'527220000000',cap:8,libre:600,
bank:{b:'BBVA',clabe:'012 180 0123 4567 8901',t:'Love Flowers'},
est:['Recibido','Confirmado','En diseño','En camino','Entregado'],
sizes:{c:['Chico · 12 tallos',12,.6],m:['Mediano · 24 tallos',24,1],g:['Grande · 50 tallos',50,1.8],l:['Gran lujo · 100+ tallos',100,3.5]},
zonas:{'Recoger en tienda':0,'San Felipe del Progreso':40,'Atlacomulco':80,'Alrededores':120},
hor:['Mañana 9:00–13:00','Tarde 13:00–18:00','Noche 18:00–21:00'],
papel:['Blanco','Rosa','Fucsia','Lila','Negro','Periódico'],
banda:[['rojo','#d62839'],['rosa','#f48fb1'],['lila','#9b7bd1'],['dorado','#d4a017'],['negro','#222'],['blanco','#fff'],['guinda','#7a1f3d']],
ex:{tarjeta:['Tarjeta con dedicatoria',0],globo:['Globo metálico',60],choc:['Chocolates',90],pel:['Peluche',150],foto:['Foto o estampa impresa',70],mono:['Moño extra grande',40]},
oca:{'Cumpleaños':['Edad que cumple','number'],'Aniversario':['Años de aniversario','number'],'14 de febrero':['Nombre de tu pareja','text'],'10 de mayo':['Nombre de mamá','text'],'Graduación':['Nombre del graduado','text'],'Agradecimiento':['Para quién es','text'],'Solo porque sí':['Para quién es','text']},
prod:[{id:'guada',n:'Ramo Guadalupano',c:'Ramos',p:1450,img:'guada.jpg',d:'Rosas rojas y blancas con nube y estampa de la Virgen.'},
{id:'prim',n:'Ramo Primavera',c:'Ramos',p:780,img:'primavera.jpg',d:'Liliums, gerberas y crisantemos en tonos rosa.'},
{id:'pasion',n:'Ramo Pasión',c:'Ramos',p:950,img:'pasion.jpg',d:'Rosas rojas, gerberas blancas y eucalipto.'},
{id:'lujo',n:'Gran Lujo',c:'Arreglos',p:3800,img:'lujo.jpg',d:'Cientos de rosas y liliums con banda personalizada.'},
{id:'letra',n:'Letra floral',c:'Letras',p:1200,img:'letra.jpg',d:'Tu inicial hecha con rosas, claveles y liliums.'},
{id:'lila',n:'Ramo Jardín Lila',c:'Ramos',p:720,img:'lila.jpg',d:'Crisantemos, claveles y rosas en lila y blanco.'},
{id:'otono',n:'Ramo Otoño',c:'Temporada',p:850,img:'otono.jpg',d:'Gerberas naranja y rojas con mensaje.'},
{id:'fucsia',n:'Ramo Fucsia',c:'Ramos',p:1100,img:'fucsia.jpg',d:'Gerberas fucsia, liliums, lisianthus y hortensia.'},
{id:'libre',n:'Diseño a tu gusto',c:'Personalizado',p:600,img:'logo.jpg',d:'Cuéntanos tus flores y colores y lo armamos.'}]};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>'$'+Math.round(n).toLocaleString('es-MX');
const ad=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const fd=s=>new Date(s+'T12:00').toLocaleDateString('es-MX',{weekday:'short',day:'numeric',month:'short'});
const ld=(k,f)=>{try{const d=JSON.parse(localStorage[k]);if(d)return d}catch(e){}const d=f();sv(k,d);return d};
const sv=(k,d)=>{try{localStorage[k]=JSON.stringify(d)}catch(e){}};
const orders=()=>ld('lf_o',seedO),inv=()=>ld('lf_i',seedI),sO=d=>sv('lf_o',d),sI=d=>sv('lf_i',d);
const cls=e=>e.split(' ').pop();
const price=o=>Math.round(CFG.prod.find(x=>x.id==o.prod).p*CFG.sizes[o.tam][2])+o.extras.reduce((s,k)=>s+CFG.ex[k][1],0)+CFG.zonas[o.zona];
function seedI(){return[['rosa-r','Rosa roja',120,40],['rosa-b','Rosa blanca',90,40],['rosa-p','Rosa rosa',70,40],['gerb','Gerbera',60,20],['lilium','Lilium',30,12],['crisan','Crisantemo',80,30],['clavel','Clavel',60,30],['alstro','Alstroemeria',40,20],['nube','Nube',25,10],['euca','Eucalipto',40,15],['perro','Perrito',20,10],['hort','Hortensia',5,6]].map(([id,n,s,m])=>({id,n,s,m}))}
function seedO(){const o=(i,nombre,prod,tam,flores,fecha,hor,zona,est,pg,ocasion,dato)=>{const x={id:i,folio:'LF-'+(1000+i),nombre,tel:'7221234567',prod,tam,flores,papel:'Rosa',banda:'rojo',extras:['tarjeta'],ocasion,dato,dedic:'Con mucho cariño',zona,fecha,hor,dir:zona=='Recoger en tienda'?'':'Calle Hidalgo 12, centro',ref:'',pago:'Transferencia',pagado:0,est,creada:'2026-12-12',desc:est=='En camino'||est=='Entregado'};x.total=price(x);x.pagado=Math.round(x.total*pg);return x};
const a=[o(1,'Mariana López','guada','m',['rosa-r','rosa-b','nube'],'2026-12-15',0,'San Felipe del Progreso','Confirmado',.5,'Solo porque sí',''),o(2,'Carlos Pérez','pasion','g',['rosa-r','gerb','euca'],'2026-12-15',1,'Atlacomulco','En diseño',.5,'Aniversario','5'),o(3,'Ana Torres','lujo','l',['rosa-p','rosa-b','lilium'],'2026-12-18',2,'Atlacomulco','Recibido',0,'Cumpleaños','40'),o(4,'Familia Núñez','letra','m',['rosa-p','clavel','lilium'],'2026-12-20',0,'Recoger en tienda','Confirmado',.5,'Graduación','Valeria'),o(5,'Luis Mendoza','fucsia','m',['gerb','lilium','hort'],'2026-12-24',1,'Alrededores','Recibido',0,'Agradecimiento','Mi mamá'),o(6,'Sofía Ramírez','prim','c',['lilium','gerb','crisan'],'2026-12-13',0,'San Felipe del Progreso','Entregado',1,'Cumpleaños','25')];return a}
const TH=['light','dark','rose'];
function theme(s){let t=localStorage.lf_t||'light';if(s)t=TH[(TH.indexOf(t)+1)%3];try{localStorage.lf_t=t}catch(e){}document.documentElement.dataset.theme=t}
theme();addEventListener('DOMContentLoaded',()=>{const b=$('#tb');if(b)b.onclick=()=>theme(1);const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.1});$$('.rv').forEach(x=>io.observe(x))});
function cal(el,occ,pick,adm){const n=new Date();let y=n.getFullYear(),m=n.getMonth();const t=n.toISOString().slice(0,10);
const dr=()=>{const f=new Date(y,m,1),dn=new Date(y,m+1,0).getDate();let h=`<div class=ch0><button type=button data-d=-1 aria-label=Anterior>‹</button><b>${f.toLocaleDateString('es-MX',{month:'long',year:'numeric'})}</b><button type=button data-d=1 aria-label=Siguiente>›</button></div><div class=cg>`+[...'LMMJVSD'].map(x=>`<i>${x}</i>`).join('')+'<span></span>'.repeat((f.getDay()+6)%7);
for(let d=1;d<=dn;d++){const s=`${y}-${String(m+1).padStart(2,0)}-${String(d).padStart(2,0)}`,o=occ[s];h+=`<button type=button data-s=${s} class="${o||''}${s==el._s?' sel':''}" ${!adm&&(o=='Full'||s<t)?'disabled':''}>${d}</button>`}el.innerHTML=h+'</div>'};
el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d){m+=+b.dataset.d;if(m>11){m=0;y++}if(m<0){m=11;y--}}else if(b.dataset.s){el._s=b.dataset.s;pick&&pick(b.dataset.s)}dr()};dr()}
const occ=()=>{const c={},o={};orders().forEach(r=>r.est!='Cancelado'&&(c[r.fecha]=(c[r.fecha]||0)+1));for(const k in c)o[k]=c[k]>=CFG.cap?'Full':c[k]>=CFG.cap-3?'Busy':'';return o};
