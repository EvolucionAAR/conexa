/* Conexa — versión de prueba (perfiles inventados). Todo se guarda en este navegador. */
(function(){
'use strict';

/* ================= Íconos ================= */
const I = {
  heart:'<path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  chat:'<path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4a8 8 0 1 1 16-4z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 4 0-3 0-5 0-7z"/>',
  chest:'<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M3 13h18M12 9v4M5 9a7 5 0 0 1 14 0"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  check:'<path d="M5 12l5 5 9-10"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  send:'<path d="M4 12l16-8-6 16-2-7z"/>',
  game:'<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 11v3M6.5 12.5h3M15 12h.01M17 14h.01"/>',
  pin:'<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 4a3 3 0 0 1 0 6M18 14a6 6 0 0 1 3 6"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h4M7 14h7"/>',
  play:'<path d="M8 5l11 7-11 7z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  radar:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  medal:'<circle cx="12" cy="14" r="6"/><path d="M8 3l4 5 4-5"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'
};
const ic = (n,s=20,w=2)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

/* ================= Datos de prueba ================= */
const INTENTS = {
  amistad:{label:'Amistad', color:'#7BE0B5', desc:'Conocer gente para salir, charlar y hacer planes.'},
  serio:{label:'Algo serio', color:'#FF6B8B', desc:'Buscar pareja, sin apuro pero con intención.'},
  casual:{label:'Sin compromiso', color:'#FFB86B', desc:'Encuentros casuales entre adultos, claro desde el inicio.'}
};
const PAL = [['#3B2A5C','#C9B8FF'],['#1F4A44','#7BE0B5'],['#4A2A33','#FF9DB1'],['#4A3A1F','#FFD08A'],['#1F3550','#9CC8FF'],['#3D2A4A','#E3B8FF']];
const PEOPLE = [
  // Algo serio
  {id:'martin',name:'Martín',g:'o',age:29,intent:'serio',barrio:'Palermo',km:3,compat:92,tags:['Rock nacional','Cocinar','Trekking'],bio:'Ingeniero de día, cocinero amateur de noche.',ans:['Con mi abuela, para que me pase la receta de los ñoquis.','Montaña, sin dudas.','Un asado con amigos un domingo largo.']},
  {id:'sofia',name:'Sofía',g:'a',age:31,intent:'serio',barrio:'Belgrano',km:6,compat:89,tags:['Teatro','Yoga','Vinos'],bio:'Me gustan las charlas largas y los planes simples.',ans:['Con Mercedes Sosa, aunque sea un café.','Playa al atardecer.','Teatro independiente y después pizza.']},
  {id:'joaquin',name:'Joaquín',g:'o',age:33,intent:'serio',barrio:'Villa Crespo',km:4,compat:87,tags:['Fotografía','Bici','Jazz'],bio:'Fotógrafo. Siempre con la cámara encima.',ans:['Con Cortázar, para preguntarle por la rayuela.','Bici por la costanera.','Un recital chico, de los que se escucha bien.']},
  {id:'valentina',name:'Valentina',g:'a',age:28,intent:'serio',barrio:'Núñez',km:9,compat:85,tags:['Running','Series','Mate'],bio:'Corro los domingos y miro series el resto de la semana.',ans:['Con mi viejo, que ya no está.','Montaña con nieve.','Correr 10 km y desayuno largo.']},
  {id:'tomas',name:'Tomás',g:'o',age:30,intent:'serio',barrio:'Almagro',km:2,compat:83,tags:['Libros','Café','Cine'],bio:'Librero. Te recomiendo algo según tu signo… mentira.',ans:['Con Borges, aunque me ponga nervioso.','Café de especialidad, siempre.','Cine de barrio y caminata.']},
  {id:'carla',name:'Carla',g:'a',age:32,intent:'serio',barrio:'Colegiales',km:18,compat:81,tags:['Cerámica','Plantas','Folk'],bio:'Hago tazas que nadie usa. Igual las regalo.',ans:['Con Frida Kahlo.','Playa tranquila.','Feria de diseño y almuerzo afuera.']},
  // Amistad
  {id:'lucas',name:'Lucas',g:'o',age:27,intent:'amistad',barrio:'Caballito',km:4,compat:91,tags:['Fútbol 5','Juegos de mesa','Asado'],bio:'Me falta uno para el fútbol de los jueves.',ans:['Con Messi, obvio.','Montaña.','Juegos de mesa hasta tarde.']},
  {id:'mica',name:'Micaela',g:'a',age:26,intent:'amistad',barrio:'Boedo',km:3,compat:90,tags:['Karaoke','Gatos','Anime'],bio:'Recién mudada, busco gente para salir.',ans:['Con Hayao Miyazaki.','Playa.','Karaoke con amigos.']},
  {id:'nico',name:'Nicolás',g:'o',age:30,intent:'amistad',barrio:'San Telmo',km:5,compat:86,tags:['Vinilos','Bares','Historia'],bio:'Colecciono discos y anécdotas.',ans:['Con Spinetta.','Montaña.','Feria de San Telmo un domingo.']},
  {id:'agus',name:'Agustina',g:'a',age:29,intent:'amistad',barrio:'Palermo',km:2,compat:84,tags:['Escalada','Viajes','Idiomas'],bio:'Practico idiomas y escalo paredes (literal).',ans:['Con Malala.','Montaña, para escalarla.','Muro de escalada y cerveza.']},
  {id:'fede',name:'Federico',g:'o',age:34,intent:'amistad',barrio:'Flores',km:22,compat:80,tags:['Pesca','Mate','Fierros'],bio:'Restauro un auto viejo hace tres años.',ans:['Con Fangio.','Río, para pescar.','Mate en la costanera.']},
  {id:'romi',name:'Romina',g:'a',age:31,intent:'amistad',barrio:'Saavedra',km:8,compat:82,tags:['Cocina','Podcasts','Perros'],bio:'Mi perro elige a mis amigos.',ans:['Con Julia Child.','Playa con mi perro.','Cocinar algo nuevo entre varios.']},
  // Sin compromiso
  {id:'bruno',name:'Bruno',g:'o',age:32,intent:'casual',barrio:'Recoleta',km:4,compat:88,tags:['Gimnasio','Bares','Música'],bio:'Directo y respetuoso. Sin vueltas.',ans:['Con Freddie Mercury.','Playa.','Un bar con buena música.']},
  {id:'juli',name:'Julieta',g:'a',age:28,intent:'casual',barrio:'Palermo',km:2,compat:87,tags:['Baile','Tragos','Viajes'],bio:'Sé lo que busco y lo digo de entrada.',ans:['Con Beyoncé.','Playa en verano.','Salir a bailar.']},
  {id:'diego',name:'Diego',g:'o',age:35,intent:'casual',barrio:'Villa Urquiza',km:11,compat:84,tags:['Cine','Cocina','Moto'],bio:'Buena charla primero, el resto se ve.',ans:['Con Tarantino.','Ruta en moto.','Cena tranquila.']},
  {id:'lara',name:'Lara',g:'a',age:30,intent:'casual',barrio:'Chacarita',km:5,compat:83,tags:['Arte','Vinos','Noche'],bio:'Artista. Noctámbula.',ans:['Con Marta Minujín.','Montaña.','Inauguración de muestra y después bar.']},
  {id:'mateo',name:'Mateo',g:'o',age:27,intent:'casual',barrio:'Almagro',km:3,compat:81,tags:['Skate','Música','Tatuajes'],bio:'Tranquilo, sincero, sin dramas.',ans:['Con Tony Hawk.','Playa.','Un recital.']},
  {id:'paula',name:'Paula',g:'a',age:33,intent:'casual',barrio:'Belgrano',km:30,compat:80,tags:['Yoga','Viajes','Café'],bio:'Me mudo seguido. Disfruto el momento.',ans:['Con Frida.','Playa.','Café y paseo.']},
  {id:'ignacio',name:'Ignacio',g:'o',age:31,intent:'serio',barrio:'Caballito',km:5,compat:86,tags:['Natación','Asado','Viajes'],bio:'Planifico viajes que después improviso.',ans:['Con Favaloro.','Playa con libro.','Asado largo con amigos.']},
  {id:'luciana',name:'Luciana',g:'a',age:29,intent:'serio',barrio:'Palermo',km:2,compat:84,tags:['Pilates','Brunch','Podcasts'],bio:'Fan de los domingos lentos.',ans:['Con Quino.','Montaña en otoño.','Brunch y museo.']},
  {id:'santi',name:'Santiago',g:'o',age:34,intent:'serio',barrio:'Villa Urquiza',km:8,compat:82,tags:['Guitarra','Perros','Cerveza'],bio:'Toco la guitarra mal pero con ganas.',ans:['Con Charly García.','Montaña.','Tocar con amigos.']},
  {id:'eze',name:'Ezequiel',g:'o',age:28,intent:'amistad',barrio:'Almagro',km:3,compat:88,tags:['Videojuegos','Cine','Pizza'],bio:'Busco gente para el cine de los martes.',ans:['Con Kojima.','Playa.','Maratón de pelis.']},
  {id:'flor',name:'Florencia',g:'a',age:32,intent:'amistad',barrio:'Belgrano',km:7,compat:85,tags:['Teatro','Café','Fotografía'],bio:'Hago teatro y me faltan amigas para el después.',ans:['Con Norma Aleandro.','Montaña.','Teatro y café.']},
  {id:'gonza',name:'Gonzalo',g:'o',age:29,intent:'amistad',barrio:'Palermo',km:2,compat:83,tags:['Running','Mate','Música'],bio:'Grupo de running los sábados, sumate.',ans:['Con Spinetta.','Playa.','Correr y mate.']},
  {id:'cami',name:'Camila',g:'a',age:27,intent:'casual',barrio:'Caballito',km:5,compat:86,tags:['Música','Cine','Tragos'],bio:'Charla primero, siempre con respeto.',ans:['Con Cerati.','Playa.','Bar con amigas.']},
  {id:'ramiro',name:'Ramiro',g:'o',age:30,intent:'casual',barrio:'Palermo',km:3,compat:85,tags:['Gimnasio','Cocina','Viajes'],bio:'Claro y sincero desde el primer mensaje.',ans:['Con Messi.','Playa.','Cena y vino.']},
  {id:'sol',name:'Sol',g:'a',age:31,intent:'casual',barrio:'Villa Crespo',km:4,compat:82,tags:['Yoga','Arte','Noche'],bio:'Libre, tranquila y sin vueltas.',ans:['Con Frida.','Montaña.','Muestra de arte.']}
];
PEOPLE.forEach((p,i)=>{p.c=PAL[i%PAL.length];});
const byId = id=>PEOPLE.find(p=>p.id===id);

const QUESTIONS = [
  'Si pudieras cenar con cualquier persona del mundo, ¿quién sería?',
  '¿Playa o montaña? ¿Por qué?',
  '¿Cuál es tu plan ideal para un domingo?',
  '¿Qué canción te pone de buen humor siempre?',
  '¿Qué es algo que aprendiste este año?',
  '¿Cuál es la comida que nunca dirías que no?',
  '¿Qué lugar de la ciudad le recomendarías a alguien que recién llega?'
];
const GAME = [['Playa','Montaña'],['Café','Mate'],['Perros','Gatos'],['Madrugar','Trasnochar'],['Pelis','Series']];
const STAGES = ['Charla','Audio','Foto mutua','Plan'];
const CLOSES = [
  'Me gustó mucho charlar con vos, pero siento que no conectamos de la forma que busco. Te deseo lo mejor, de verdad.',
  'Estoy en un momento en el que no puedo dedicarle tiempo a conocer a alguien. Gracias por la buena onda y por la charla.',
  'Siento que buscamos cosas distintas. Gracias por tu sinceridad, ojalá encuentres lo que buscás.',
  'Prefiero no seguir la charla, pero quiero que sepas que no es por algo que hayas hecho. ¡Éxitos!',
  'Me caíste bien, pero no siento que vaya a funcionar. Gracias por tu tiempo y tu respeto.'
];
const REPORTS = ['Faltó el respeto','Contenido inapropiado','Perfil falso','Me pidió dinero','Otro motivo'];
const REPLIES = ['Jaja, sí, me pasa lo mismo','¿En serio? Contame más','Me encanta eso','Qué bueno, yo también','Jajaja no puedo','Uh, buenísimo. ¿Y vos qué hacés los findes?','Tal cual','Me hiciste reír'];
const PLANS = [
  {id:'p1',icon:'💿',title:'Feria de vinilos y café',when:'Sáb · 16:00',wk:'finde',place:'San Telmo',by:'nico',spots:6,taken:4,price:0,kind:'comunidad',feat:true,intents:['amistad','serio']},
  {id:'p2',icon:'☕',title:'Café de los jueves para conocer gente',when:'Hoy · 19:30',wk:'hoy',place:'Café Las Flores · Palermo',by:'agus',spots:8,taken:5,price:0,kind:'asociado',perk:'10% de descuento mostrando Conexa en el local',intents:['amistad','serio','casual']},
  {id:'p3',icon:'🎲',title:'Noche de juegos de mesa',when:'Vie · 21:00',wk:'semana',place:'Bar El Dado · Almagro',by:null,spots:30,taken:22,price:3500,kind:'evento',intents:['amistad','serio']},
  {id:'p4',icon:'🌿',title:'Caminata por la Reserva Ecológica',when:'Dom · 10:00',wk:'finde',place:'Costanera Sur',by:'valentina',spots:10,taken:3,price:0,kind:'comunidad',intents:['serio','amistad']},
  {id:'p5',icon:'🍷',title:'Cata de vinos para principiantes',when:'Sáb · 20:00',wk:'finde',place:'Vinoteca Malbec · Belgrano',by:null,spots:16,taken:9,price:6000,kind:'evento',intents:['serio','casual']},
  {id:'p6',icon:'🎤',title:'Karaoke de miércoles',when:'Hoy · 22:00',wk:'hoy',place:'Bar La Nota · Boedo',by:'mica',spots:12,taken:7,price:0,kind:'comunidad',intents:['amistad','casual']},
  {id:'p7',icon:'💃',title:'Clase abierta de salsa',when:'Vie · 20:30',wk:'semana',place:'Estudio Ritmo · Palermo',by:null,spots:20,taken:11,price:2500,kind:'asociado',perk:'Primera clase con 2x1 para usuarios de Conexa',intents:['casual','amistad','serio']},
  {id:'p8',icon:'⚽',title:'Fútbol 5 mixto, falta gente',when:'Jue · 20:00',wk:'semana',place:'Canchas Caballito',by:'lucas',spots:10,taken:8,price:0,kind:'comunidad',intents:['amistad']}
];
const PLAN_ICONS = ['☕','🍕','🍷','🎬','🎤','🎲','🌿','🚲','⚽','📚','🎨','🎶'];
const FRAMES = [
  {id:'base',name:'Básico',css:'#3A2E45',req:'free'},
  {id:'neon',name:'Neón',css:'conic-gradient(#FF6B8B,#C9B8FF,#7BE0B5,#FF6B8B)',req:'chispas',cost:120},
  {id:'aurora',name:'Aurora',css:'linear-gradient(135deg,#7BE0B5,#9CC8FF,#C9B8FF)',req:'premium'},
  {id:'fiestas',name:'Fiestas',css:'repeating-conic-gradient(#FF6B8B 0 20deg,#FFD08A 20deg 40deg)',req:'season'}
];
const MEDALS = [
  {id:'hola',name:'Primer saludo',icon:'heart',c:'#FF6B8B'},
  {id:'racha7',name:'Racha de 7 días',icon:'flame',c:'#FFB86B'},
  {id:'cierre',name:'Cierre respetuoso',icon:'shield',c:'#7BE0B5'},
  {id:'charla',name:'Buena charla',icon:'chat',c:'#C9B8FF'},
  {id:'plan',name:'Se sumó a un plan',icon:'cal',c:'#9CC8FF'},
  {id:'amigo',name:'Nueva amistad',icon:'people',c:'#7BE0B5'},
  {id:'juego',name:'Jugador/a',icon:'game',c:'#C9B8FF'},
  {id:'pregunta',name:'Curiosidad',icon:'star',c:'#FFD08A'}
];
const RANGES = [5,10,25,50];
const PRICE_PREMIUM = 4990, PRICE_FEATURE = 1500;

/* ================= Estado ================= */
const KEY = 'conexa.v1';
let S = load();
let UI = {ptsOpen:null, filter:'todos', typing:{}};
function load(){ try{ const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null; }catch(e){ return null; } }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }

function today(){ const d = new Date(Date.now() + (S?S.dayOffset:0)*864e5); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function now(){ return Date.now() + (S?S.dayOffset:0)*864e5; }
function daysBetween(a,b){ return Math.round((new Date(b) - new Date(a))/864e5); }
function hash(s){ let h=2166136261; for(const ch of s){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619);} return h>>>0; }
function seeded(arr, seed){ const a=arr.slice(); let x=hash(seed)||1; for(let i=a.length-1;i>0;i--){ x^=x<<13;x^=x>>>17;x^=x<<5; const j=(x>>>0)%(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function esc(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function money(n){ return '$ ' + Number(n).toLocaleString('es-AR'); }
function hhmm(t){ const d=new Date(t); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }
function pron(p){ return p.g==='a' ? 'ella' : 'él'; }
function amigx(p){ return p.g==='a' ? 'amiga' : 'amigo'; }

function newState(name, intent){
  return {v:1,name,intent,intentAt:null,range:25,dayOffset:0,
    streak:{n:1,last:null},chestDay:null,chispas:40,
    qDay:null,qAns:'',qCount:0,
    passed:{},lastPassed:null,extraBack:{},
    chats:{},order:[],joined:[],myPlans:[],featPaid:[],
    premium:false,frame:'base',frames:['base'],
    medals:{},stats:{greet:0,plans:0,friends:0,closes:0,games:0},
    notifs:[],created:now()};
}
function seedChats(){
  const pool = PEOPLE.filter(p=>p.intent===S.intent);
  const [a,b,c] = pool;
  const t = now();
  S.chats[a.id] = {stage:2,msgs:[
    {f:'sys',k:'info',t:t-3*864e5,x:'Empezaron a charlar. En Conexa los números se comparten recién en la etapa Plan.'},
    {f:'me',t:t-3*864e5,x:'¡Hola! Vi tu respuesta de la pregunta del día y me hizo reír mucho'},
    {f:'ot',t:t-3*864e5+6e5,x:a.ans[0]+' Jaja, es verdad. ¿Y vos?'},
    {f:'me',t:t-2*864e5,x:'Yo elegiría a alguien que cocine bien, así que estamos parecidos'},
    {f:'sys',k:'ok',t:t-864e5,x:'Pasaron a la etapa Audio. Ya pueden mandarse audios.'},
    {f:'ot',t:t-36e5,x:'¿Y al final hiciste algo rico el finde?'}
  ],pts:{a:4,m:6},ptsDay:{},theirM:7,theirA:5,closed:null,last:t-36e5,unread:1};
  S.chats[b.id] = {stage:1,msgs:[
    {f:'sys',k:'info',t:t-3*864e5,x:'Empezaron a charlar.'},
    {f:'ot',t:t-2*864e5,x:'¡Hola! Me gustó tu respuesta de la pregunta del día. ¿Sos de por acá?'}
  ],pts:{a:1,m:0},ptsDay:{},theirM:2,theirA:3,closed:null,last:t-2*864e5,unread:1};
  S.chats[c.id] = {stage:1,msgs:[
    {f:'sys',k:'info',t:t-5*864e5,x:'Empezaron a charlar.'},
    {f:'me',t:t-5*864e5,x:'¡Hola! ¿Cómo va tu semana?'},
    {f:'ot',t:t-4*864e5,x:'Bien, a mil con el trabajo. ¿Vos?'}
  ],pts:{a:0,m:0},ptsDay:{},theirM:0,theirA:0,last:t-4*864e5+1,unread:0,
    closed:{by:'ot',at:t-4*864e5+1,msg:CLOSES[1]}};
  S.order = [a.id,b.id,c.id];
  notify('Tus perfiles de hoy ya están listos.');
  notify(a.name+' te escribió.');
}
function notify(x){ S.notifs.unshift({x,t:now(),r:false}); S.notifs = S.notifs.slice(0,30); }
function medal(id){ if(!S.medals[id]){ S.medals[id]=today(); const m=MEDALS.find(m=>m.id===id); notify('Ganaste la medalla "'+m.name+'".'); toast('Nueva medalla: '+m.name); } }

function dailyTick(){
  const d = today();
  if(S.streak.last!==d){
    if(S.streak.last && daysBetween(S.streak.last,d)===1) S.streak.n++;
    else if(S.streak.last) S.streak.n = 1;
    S.streak.last = d;
    if(S.streak.n>=7) medal('racha7');
  }
}

/* ================= Derivados ================= */
function daily(){
  const d = today();
  const limit = S.premium ? 8 : 5;
  const pool = PEOPLE.filter(p=>p.intent===S.intent && p.km<=S.range && !S.chats[p.id]);
  const pick = seeded(pool, d+S.intent).slice(0, limit);
  const passed = S.passed[d]||[];
  return {all:pick, show:pick.filter(p=>!passed.includes(p.id))};
}
function intentWait(){ if(!S.intentAt) return 0; const left = 7 - daysBetween(S.intentAt, today()); return left>0?left:0; }
function unreadChats(){ return S.order.filter(id=>S.chats[id] && S.chats[id].unread && !S.chats[id].closed).length; }
function unreadNotifs(){ return S.notifs.filter(n=>!n.r).length; }
function hoursToMidnight(){ const n=new Date(now()); const m=new Date(n); m.setHours(24,0,0,0); return Math.max(1,Math.ceil((m-n)/36e5)); }
function rep(){ return 40 + Object.keys(S.medals).length*12 + S.stats.closes*4 + S.stats.plans*5; }
function level(){ const r=rep(); return {n:Math.floor(r/25)+1, pct:Math.round((r%25)/25*100), r}; }
function frameCss(id){ return (FRAMES.find(f=>f.id===id)||FRAMES[0]).css; }
function seasonGoals(){
  return [
    {x:'Saludá a 3 personas',n:Math.min(S.stats.greet,3),of:3},
    {x:'Respondé 5 preguntas del día',n:Math.min(S.qCount,5),of:5},
    {x:'Sumate a 1 plan',n:Math.min(S.stats.plans,1),of:1}
  ];
}
function seasonDone(){ return seasonGoals().every(g=>g.n>=g.of); }

/* ================= Render base ================= */
const root = document.getElementById('app');
function route(){ const h=(location.hash||'#hoy').slice(1).split('/'); return {p:h[0]||'hoy',id:h[1]}; }
function go(h){ if(location.hash==='#'+h) render(); else location.hash = h; }

function render(){
  if(!S){ root.innerHTML = onboarding(); return; }
  dailyTick(); save();
  const r = route();
  let body='';
  if(r.p==='hoy') body = vHoy();
  else if(r.p==='chats' || r.p==='chat') body = vChats(r.id);
  else if(r.p==='cierre') body = vCierre(r.id);
  else if(r.p==='planes') body = vPlanes();
  else if(r.p==='perfil') body = vPerfil();
  else body = vHoy();
  const tab = r.p==='chat'||r.p==='cierre' ? 'chats' : r.p;
  const uc = unreadChats();
  const nav = [['hoy','heart','Hoy'],['planes','cal','Planes'],['chats','chat','Chats'],['perfil','user','Perfil']];
  root.innerHTML = `<div class="app">
    <aside class="side"><div class="logo">Cone<span>xa</span></div>
      <nav>${nav.map(([k,i,l])=>`<a href="#${k}" class="${tab===k?'on':''}">${ic(i,20)}${l}${k==='chats'&&uc?`<span class="badge">${uc}</span>`:''}</a>`).join('')}</nav>
      <div class="foot">
        <button class="btn ghost full" data-a="notifs">${ic('bell',18)}Avisos${unreadNotifs()?` <span class="chip" style="background:var(--pink);color:#120F17;padding:2px 8px">${unreadNotifs()}</span>`:''}</button>
        <div class="muted" style="padding:0 4px">${S.premium?'Conexa Plus activo':'Plan gratuito'} · ${S.chispas} chispas</div>
      </div>
    </aside>
    <main class="main" id="main">${body}</main>
    <nav class="bnav">${nav.map(([k,i,l])=>`<a href="#${k}" class="${tab===k?'on':''}">${ic(i,22)}${l}${k==='chats'&&uc?`<span class="badge">${uc}</span>`:''}</a>`).join('')}</nav>
  </div>`;
  const ms = document.querySelector('.msgs'); if(ms) ms.scrollTop = ms.scrollHeight;
}
function topBar(sub,title,extra=''){
  return `<div class="top"><div><div class="sub">${sub}</div><h1>${title}</h1></div>
    <div class="row">${extra}<button class="ibtn mob" data-a="notifs" aria-label="Avisos">${ic('bell',20)}${unreadNotifs()?`<span class="badge">${unreadNotifs()}</span>`:''}</button></div></div>`;
}

/* ================= Onboarding ================= */
let OB = {intent:null};
function onboarding(){
  return `<div class="onb"><div class="box">
    <div class="logo">Cone<span>xa</span></div>
    <p style="margin:0;color:var(--tx2);line-height:1.5">Pocas personas por día, compatibles con vos, y sin desapariciones: acá las charlas se cierran con respeto.</p>
    <label class="field"><span>¿Cómo te llamás?</span><input id="obName" maxlength="20" placeholder="Tu nombre"></label>
    <div class="field"><span>¿Qué buscás? Solo vas a ver gente que busca lo mismo.</span>
      ${Object.entries(INTENTS).map(([k,v])=>`<div class="opt ${OB.intent===k?'on':''}" data-a="obIntent" data-v="${k}" role="radio" aria-checked="${OB.intent===k}" tabindex="0"><span class="rd"></span><span><b style="color:${v.color}">${v.label}</b><br><span style="font-size:13px">${v.desc}</span></span></div>`).join('')}
    </div>
    <div class="err" id="obErr"></div>
    <button class="btn pri full" data-a="obGo">Empezar</button>
    <div class="muted" style="text-align:center">Versión de prueba: las personas son inventadas y todo se guarda en este navegador.</div>
  </div></div>`;
}

/* ================= Hoy ================= */
function vHoy(){
  const d = today(), dl = daily(), q = QUESTIONS[hash(d)%QUESTIONS.length];
  const answered = S.qDay===d;
  const wait = intentWait();
  const it = INTENTS[S.intent];
  const chestOpen = S.chestDay===d;
  const canBack = S.lastPassed && S.lastPassed.d===d;
  const cards = dl.show.map(p=>pCard(p, answered)).join('');
  return `${topBar('CONEXA','Hola, '+esc(S.name),`
      <span class="chip" style="background:#2A1F33;color:var(--amber)">${ic('flame',14)}${S.streak.n} ${S.streak.n===1?'día':'días'}</span>
      <button class="ibtn" data-a="chest" aria-label="Cofre diario" style="color:${chestOpen?'var(--tx3)':'var(--amber)'}">${ic('chest',20)}${chestOpen?'':'<span class="badge" style="background:var(--amber)">1</span>'}</button>`)}
  <div class="hoy">
    <div class="colL">
      <div class="intent"><span>Buscás: <b style="color:${it.color}">${it.label}</b> · hasta ${S.range} km</span><span class="muted">${wait?`Podés cambiarla en ${wait} ${wait===1?'día':'días'}`:'<a href="#perfil" style="color:var(--tx2);text-decoration:underline">Cambiar</a>'}</span></div>
      <div class="card qday">
        <span class="chip" style="background:var(--pink);color:#120F17;align-self:flex-start">Pregunta del día</span>
        <div class="q">${q}</div>
        ${answered?`<div style="font-size:13px;color:var(--tx2);line-height:1.45;padding:10px 12px;border-radius:12px;background:#1E1325">Tu respuesta: “${esc(S.qAns)}”</div>
          <div class="muted" style="color:var(--tx2)">Ya podés ver qué respondieron tus perfiles de hoy.</div>`
        :`<div class="row" style="justify-content:space-between"><span style="font-size:12px;color:var(--tx2)">Respondé para ver qué dijeron los demás</span><button class="btn light sm" data-a="answerQ">Responder</button></div>`}
      </div>
      ${!S.premium?`<div class="card desk prem" style="display:flex;flex-direction:column;gap:10px"><b>Conexa Plus</b><span class="muted" style="color:var(--tx2)">8 perfiles por día, volver atrás y la pista “está cerca” en amistad.</span><button class="btn lav sm" data-a="premium">Ver beneficios</button></div>`:''}
    </div>
    <div class="colR">
      <div class="sec" style="margin:0"><h2>Tus perfiles de hoy</h2><span class="muted">${dl.show.length} de ${S.premium?8:5} · nuevos en ${hoursToMidnight()} h</span></div>
      ${canBack?`<button class="btn ghost sm" data-a="back" style="align-self:flex-start">${ic('undo',16)}Volver a ver a ${esc(byId(S.lastPassed.id).name)}${S.premium?'':' · Plus'}</button>`:''}
      ${cards?`<div class="profiles">${cards}</div>`:`<div class="card empty">${dl.all.length?'Ya viste todos tus perfiles de hoy.<br>Mañana llegan nuevos.':'No hay más personas compatibles en tu rango de distancia.<br>Podés ampliar el rango en Perfil.'}</div>`}
    </div>
  </div>`;
}
function pCard(p, answered){
  return `<div class="card pcard">
    <div class="row" style="gap:12px">
      <div class="av" style="background:${p.c[0]};color:${p.c[1]}" aria-hidden="true">${p.name[0]}</div>
      <div style="flex:1;min-width:0"><div class="who">${p.name}, ${p.age} <span style="font-size:11px;color:var(--mint);font-weight:700">· Verificado</span></div><div class="muted">${p.barrio} · ${p.km} km</div></div>
      <div><div class="pct" style="color:var(--pink)">${p.compat}%</div><div class="muted" style="font-size:10px">compatibles</div></div>
    </div>
    <div style="font-size:13px;color:var(--tx2);line-height:1.45">${p.bio}</div>
    <div class="quote">${answered?'“'+esc(p.ans[hash(today())%p.ans.length])+'”':`<span class="row" style="gap:6px;color:var(--tx3)">${ic('lock',14)}Respondé la pregunta del día para ver su respuesta</span>`}</div>
    <div class="row" style="flex-wrap:wrap;gap:6px">${p.tags.map(t=>`<span class="chip tag">${t}</span>`).join('')}</div>
    <div class="acts"><button class="btn ghost" data-a="pass" data-id="${p.id}">Pasar</button><button class="btn pri" data-a="greet" data-id="${p.id}">Saludar</button></div>
  </div>`;
}

/* ================= Chats ================= */
function vChats(id){
  const desk = matchMedia('(min-width:900px)').matches;
  if(!id && desk && S.order.length) id = S.order[0];
  const list = S.order.map(cid=>{
    const c=S.chats[cid], p=byId(cid), last=c.msgs.filter(m=>m.f!=='sys').slice(-1)[0];
    const waiting = !c.closed && last && last.f==='ot' && daysBetween(new Date(last.t).toISOString().slice(0,10), today())>=2;
    let sub = c.closed ? 'Charla cerrada con respeto' : last ? (last.f==='me'?'Vos: ':'')+(last.k==='audio'?'Audio':last.k==='card'?'Tarjeta de contacto':last.k==='game'?'Juego de a dos':last.x) : 'Empiecen a charlar';
    return `<a class="citem ${cid===id?'on':''}" href="#chat/${cid}">
      <div class="av ${c.stage>=3?'ph':''}" style="background:${p.c[0]};color:${p.c[1]}" aria-hidden="true">${p.name[0]}</div>
      <div style="flex:1;min-width:0"><div class="nm">${p.name}${c.closed?'':` <span class="muted" style="font-weight:700">· ${STAGES[c.stage-1]}</span>`}</div>
        <div class="last" style="${waiting?'color:var(--amber)':''}">${waiting?'Esperando tu respuesta':esc(sub)}</div></div>
      ${c.unread&&!c.closed?'<span class="chip" style="background:var(--pink);color:#120F17;padding:3px 8px">'+c.unread+'</span>':''}
    </a>`;
  }).join('');
  const listHtml = `<div class="list">${S.order.length?list:`<div class="empty">Todavía no tenés charlas.<br>Saludá a alguien desde <a href="#hoy" style="color:var(--pink)">Hoy</a>.</div>`}</div>`;
  if(desk) return `${topBar('CONEXA','Chats')}<div class="chats">${listHtml}${id&&S.chats[id]?vConv(id):`<div class="empty" style="align-self:center">Elegí una charla</div>`}</div>`;
  return `${topBar('CONEXA','Chats')}<div class="card" style="padding:0;overflow:hidden">${listHtml}</div>${id&&S.chats[id]?vConv(id):''}`;
}
function vConv(id){
  const c=S.chats[id], p=byId(id), d=today();
  if(c.unread){ c.unread=0; save(); }
  const desk = matchMedia('(min-width:900px)').matches;
  const open = UI.ptsOpen===null ? desk : UI.ptsOpen;
  const near = S.intent==='amistad' && c.pts.a>=7;
  const stages = STAGES.map((s,i)=>{const n=i+1, st=n<c.stage?'done':n===c.stage?'cur':''; return (i?`<div class="sline ${n<=c.stage?'done':''}"></div>`:'')+`<div class="stage ${st}"><span class="d">${n<c.stage?ic('check',12,3):n}</span>${s}</div>`;}).join('');
  const votedA = c.ptsDay.a===d, votedM = c.ptsDay.m===d;
  const nextLabel = ['Proponer pasar a Audio','Proponer foto mutua','Proponer un plan'][c.stage-1];
  const msgs = c.msgs.map((m,i)=>msgHtml(m,i,id,p)).join('');
  const last = c.msgs.filter(m=>m.f!=='sys').slice(-1)[0];
  const waiting = !c.closed && last && last.f==='ot' && daysBetween(new Date(last.t).toISOString().slice(0,10), d)>=2;
  return `<section class="conv">
    <div class="chead">
      <a class="ibtn mob" href="#chats" aria-label="Volver" style="border:0;background:transparent">${ic('back',22)}</a>
      <div class="av ${c.stage>=3?'ph':''}" style="background:${p.c[0]};color:${p.c[1]};width:40px;height:40px;font-size:15px" aria-hidden="true">${p.name[0]}</div>
      <div style="flex:1;min-width:0"><div class="nm">${p.name}, ${p.age}</div>
        <div style="font-size:12px;color:${near&&S.premium?'var(--mint)':'var(--tx3)'}">${near?(S.premium?'Está cerca tuyo ahora':'<button data-a="premium" style="background:none;border:0;padding:0;color:var(--lav);font-weight:700;font-size:12px">Ver si está cerca · Plus</button>'):c.stage>=3?'Fotos desbloqueadas':p.barrio}</div></div>
      ${c.closed?'':`<a class="btn ghost sm" href="#cierre/${id}">Terminar</a>`}
    </div>
    ${c.closed?'':`<div class="stages">${stages}</div>
    <div class="pts">
      <button class="hd" data-a="togglePts" aria-expanded="${open}"><span style="font-size:13px;font-weight:800">Tus puntos para ${p.name}</span>
        <span class="muted">${open?'Solo los ves vos · 1 por día':`Amistad ${c.pts.a}/10 · Algo más ${c.pts.m}/10`}</span></button>
      ${open?`<div class="bd">
        ${ptsBox('a','Amistad','var(--mint)',c.pts.a,votedA,id)}
        ${ptsBox('m','Algo más','var(--pink)',c.pts.m,votedM,id)}
        <div class="muted" style="grid-column:1/-1;line-height:1.45">Votar es opcional. A los 10 de Amistad le avisamos a ${p.name}. “Algo más” solo se avisa si los dos llegan a 10.</div>
      </div>`:''}
    </div>`}
    <div class="msgs">${msgs}
      ${waiting?`<div class="sys warn">${ic('clock',16)}<span>${p.name} te escribió hace días. En Conexa nadie desaparece: respondé o <a href="#cierre/${id}" style="text-decoration:underline">cerrá la charla con respeto</a>.</span></div>`:''}
      ${UI.typing[id]?`<div class="m ot" style="color:var(--tx3)">escribiendo…</div>`:''}
    </div>
    ${c.closed?`<div class="closedbar">Esta charla está cerrada. ${c.closed.by==='me'?'La cerraste vos con un mensaje amable.':'Gracias por tu respeto durante la charla.'}</div>`:
    `<div style="display:flex;gap:8px;padding:0 12px 8px;flex-wrap:wrap">
      ${c.stage<4?`<button class="btn ghost sm" data-a="advance" data-id="${id}">${nextLabel}</button>`:`<a class="btn ghost sm" href="#planes">Ver planes</a><button class="btn ghost sm" data-a="contact" data-id="${id}">${ic('card',16)}Tarjeta de contacto</button>`}
    </div>
    <form class="cinput" data-f="send" data-id="${id}">
      <button type="button" class="ibtn" data-a="game" data-id="${id}" aria-label="Juego de a dos" style="color:var(--lav)">${ic('game',20)}</button>
      <label class="sr" for="msgIn">Mensaje</label><input id="msgIn" autocomplete="off" placeholder="Escribí un mensaje…" maxlength="400">
      <button type="button" class="ibtn" data-a="audio" data-id="${id}" aria-label="Mandar audio" style="${c.stage>=2?'background:var(--pink);color:#120F17;border:0':'color:var(--tx3)'}">${ic(c.stage>=2?'mic':'lock',20)}</button>
      <button type="submit" class="ibtn" aria-label="Enviar" style="background:var(--tx);color:#120F17;border:0">${ic('send',18)}</button>
    </form>`}
  </section>`;
}
function ptsBox(k,label,color,val,voted,id){
  return `<div class="pbox">
    <div class="row" style="justify-content:space-between;font-size:12px;font-weight:800"><span style="color:${color}">${label}</span><span>${val} / 10</span></div>
    <div class="bar"><i style="width:${val*10}%;background:${color}"></i></div>
    ${val>=10?`<button class="btn sm" disabled style="background:transparent;border:1px solid var(--line2);color:${color}">Completo</button>`:
    voted?`<button class="btn sm" disabled style="background:transparent;border:1px solid var(--line2);color:var(--tx3)">Ya votaste hoy</button>`:
    `<button class="btn sm" data-a="vote" data-k="${k}" data-id="${id}" style="background:${color};color:#120F17">+1 hoy</button>`}
  </div>`;
}
function msgHtml(m,i,id,p){
  if(m.f==='sys') return `<div class="sys ${m.k==='warn'?'warn':m.k==='ok'?'ok':''}">${ic(m.k==='warn'?'lock':m.k==='ok'?'check':'spark',16)}<span>${esc(m.x)}</span></div>`;
  const cls = m.f==='me'?'me':'ot';
  if(m.k==='audio') return `<div class="m ${cls}"><div class="audio">${ic('play',16)}<span class="wave"></span><b style="font-size:12px">0:${String(m.sec).padStart(2,'0')}</b></div><span class="tm">${hhmm(m.t)}</span></div>`;
  if(m.k==='game'){
    const r = m.r, done = r>=GAME.length;
    const hits = m.mine.filter((x,j)=>x===m.theirs[j]).length;
    return `<div class="gcard">
      <div class="row" style="justify-content:space-between"><span class="chip" style="background:var(--lav);color:#120F17">Juego de a dos · ¿Esto o aquello?</span><span style="font-size:11px;color:var(--tx2)">${done?'Terminado':'Ronda '+(r+1)+' de '+GAME.length}</span></div>
      ${done?`<div style="font-size:15px;font-weight:800">Coincidieron en ${hits} de ${GAME.length}</div><div style="font-size:12px;color:var(--tx2)">${hits>=3?'¡Tienen mucho en común!':'Los opuestos también se atraen.'}</div>`:
      `<div style="font-size:15px;font-weight:800">${GAME[r][0]} o ${GAME[r][1]}</div>
       <div class="opts">${GAME[r].map(o=>`<button class="btn sm ${'ghost'}" data-a="gpick" data-id="${id}" data-i="${i}" data-v="${o}" style="color:var(--tx);border-color:#4A3A6A">${o}</button>`).join('')}</div>
       <div style="font-size:11px;color:var(--tx2)">${p.name} ya eligió. Se revela cuando respondas.</div>`}
      ${r>0?`<div style="font-size:12px;color:var(--tx2);line-height:1.5">${m.mine.map((x,j)=>`${GAME[j][0]}/${GAME[j][1]}: vos <b>${x}</b>, ${p.name} <b>${m.theirs[j]}</b>${x===m.theirs[j]?' ✓':''}`).join('<br>')}</div>`:''}
    </div>`;
  }
  if(m.k==='card'){
    if(m.f==='me') return `<div class="ccard" style="align-self:flex-end"><div class="row">${ic('card',18)}<b>Tarjeta de contacto enviada</b></div><div style="font-size:12px;color:var(--tx2)">Nivel de confianza: ${m.lvl}. ${p.name} la puede ver una sola vez y no queda guardada.</div></div>`;
    return `<div class="ccard"><div class="row">${ic('card',18)}<b>${p.name} te mandó su tarjeta</b></div><div style="font-size:12px;color:var(--tx2)">Nivel de confianza: ${m.lvl}. Se ve una sola vez.</div>${m.seen?`<div class="muted">Ya la viste.</div>`:`<button class="btn pri sm" data-a="seeCard" data-id="${id}" data-i="${i}">${ic('eye',16)}Ver una sola vez</button>`}</div>`;
  }
  return `<div class="m ${cls}">${esc(m.x)}<span class="tm">${hhmm(m.t)}</span></div>`;
}

/* ================= Cierre ================= */
let CL = {sel:null, rep:false, why:null};
function vCierre(id){
  const c=S.chats[id], p=byId(id);
  if(!c||c.closed){ return `<div class="empty">Esta charla ya está cerrada. <a href="#chats" style="color:var(--pink)">Volver a chats</a></div>`; }
  return `<div style="max-width:560px;margin:0 auto;display:flex;flex-direction:column;gap:14px">
    <div class="row"><a class="ibtn" href="#chat/${id}" aria-label="Volver al chat">${ic('back',20)}</a><div><div class="sub muted" style="font-weight:700">CERRAR CON RESPETO</div><h1 style="font-size:22px;font-weight:800">Terminar la charla con ${p.name}</h1></div></div>
    <div class="card" style="display:flex;gap:12px;align-items:flex-start;background:#16302A;border-color:#1F4A44">${ic('shield',22)}<div style="font-size:14px;line-height:1.5;color:var(--tx)">En Conexa nadie desaparece. Elegí un mensaje y la charla se cierra de forma amable. ${p.name} no va a ver los puntos que le diste.</div></div>
    <div class="field"><span>Elegí cómo despedirte</span>
      <div style="display:flex;flex-direction:column;gap:8px" role="radiogroup">
        ${CLOSES.map((m,i)=>`<div class="opt ${CL.sel===i?'on':''}" role="radio" tabindex="0" aria-checked="${CL.sel===i}" data-a="clSel" data-i="${i}"><span class="rd"></span><span>${m}</span></div>`).join('')}
      </div>
    </div>
    ${CL.sel!==null?`<div class="card" style="display:flex;flex-direction:column;gap:8px"><span class="muted" style="font-weight:700">Así lo va a ver ${p.name}</span><div class="m ot" style="max-width:100%">${CLOSES[CL.sel]}</div></div>`:''}
    <div class="check ${CL.rep?'on':''}" data-a="clRep" role="checkbox" tabindex="0" aria-checked="${CL.rep}"><span class="bx">${CL.rep?ic('check',14,3):''}</span>También quiero hacer una denuncia (es privada)</div>
    ${CL.rep?`<div class="field"><span>Motivo de la denuncia</span><div class="row" style="flex-wrap:wrap">${REPORTS.map(r=>`<button class="fchip ${CL.why===r?'on':''}" data-a="clWhy" data-v="${r}">${r}</button>`).join('')}</div><span class="muted">Solo lo ve el equipo de Conexa. Es lo único que puede bajar la reputación de alguien.</span></div>`:''}
    <div class="err" id="clErr"></div>
    <div class="row"><a class="btn ghost" style="flex:1" href="#chat/${id}">Volver al chat</a><button class="btn pri" style="flex:2" data-a="clSend" data-id="${id}">Enviar y cerrar</button></div>
  </div>`;
}

/* ================= Planes ================= */
function vPlanes(){
  const f = UI.filter;
  const all = S.myPlans.concat(PLANS).filter(p=>p.intents.includes(S.intent));
  const list = all.filter(p=> f==='todos' || (f==='hoy'&&p.wk==='hoy') || (f==='finde'&&p.wk==='finde') || (f==='gratis'&&!p.price) || (f==='eventos'&&p.kind==='evento') || (f==='mios'&&(p.mine||S.joined.includes(p.id))))
    .sort((a,b)=>((b.feat||S.featPaid.includes(b.id))?1:0)-((a.feat||S.featPaid.includes(a.id))?1:0));
  const fl = [['todos','Todos'],['hoy','Hoy'],['finde','Fin de semana'],['gratis','Gratis'],['eventos','Eventos'],['mios','Mis planes']];
  return `${topBar('COMUNIDAD','Planes',`<button class="btn pri sm" data-a="newPlan">${ic('plus',16)}Publicar</button>`)}
  <div class="muted" style="margin:-8px 0 12px">Ves planes de gente que busca <b style="color:${INTENTS[S.intent].color}">${INTENTS[S.intent].label}</b>, como vos.</div>
  <div class="filters">${fl.map(([k,l])=>`<button class="fchip ${f===k?'on':''}" data-a="filter" data-v="${k}">${l}</button>`).join('')}</div>
  ${list.length?`<div class="plans">${list.map(planCard).join('')}</div>`:`<div class="card empty">No hay planes acá todavía.<br>¡Publicá el primero!</div>`}`;
}
function planCard(p){
  const feat = p.feat || S.featPaid.includes(p.id);
  const joined = S.joined.includes(p.id);
  const host = p.mine ? 'Vos' : p.by ? byId(p.by).name : 'Conexa';
  const taken = p.taken+(joined&&!p.mine?1:0);
  const full = taken>=p.spots && !joined;
  const kindChip = p.kind==='asociado'?'<span class="chip" style="background:#16302A;color:var(--mint)">Lugar asociado</span>':p.kind==='evento'?'<span class="chip" style="background:#22183A;color:var(--lav)">Evento</span>':'';
  return `<div class="card plan ${feat?'feat':''}">
    <div class="row" style="gap:12px;align-items:flex-start">
      <div class="ic" aria-hidden="true">${p.icon}</div>
      <div style="flex:1;min-width:0"><div class="tt">${esc(p.title)}</div><div class="muted">Organiza ${esc(host)}</div></div>
      ${feat?'<span class="chip" style="background:var(--amber);color:#120F17">Destacado</span>':''}
    </div>
    <div class="meta"><span>${ic('clock',14)}${esc(p.when)}</span><span>${ic('pin',14)}${esc(p.place)}</span><span>${ic('people',14)}${taken} de ${p.spots} lugares</span></div>
    ${kindChip?`<div class="row">${kindChip}</div>`:''}
    ${p.perk?`<div class="perk">${esc(p.perk)}</div>`:''}
    <div class="foot">
      <b style="font-size:15px">${p.price?money(p.price):'Gratis'}</b>
      ${p.mine?(feat?'<span class="muted">Tu plan</span>':`<button class="btn ghost sm" data-a="feature" data-id="${p.id}">Destacar · ${money(PRICE_FEATURE)}</button>`):
        joined?`<button class="btn mint sm" data-a="leave" data-id="${p.id}">${ic('check',16,3)}Te sumaste</button>`:
        full?`<button class="btn ghost sm" disabled>Completo</button>`:
        `<button class="btn pri sm" data-a="join" data-id="${p.id}">${p.price?'Comprar entrada':'Me sumo'}</button>`}
    </div>
  </div>`;
}

/* ================= Perfil ================= */
function vPerfil(){
  const L = level(), it = INTENTS[S.intent], wait = intentWait();
  const goals = seasonGoals();
  const earned = Object.keys(S.medals).length;
  const friends = S.order.filter(id=>S.chats[id].pts.a>=10).length;
  return `${topBar('MI PERFIL',esc(S.name))}
  <div class="perfil">
    <div class="pcol">
      <div class="card" style="display:flex;flex-direction:column;gap:14px">
        <div class="row" style="gap:14px">
          <div class="bigav" style="background:${frameCss(S.frame)}"><div>${esc(S.name[0]||'?')}</div></div>
          <div style="flex:1;min-width:0">
            <div style="font-size:20px;font-weight:800">${esc(S.name)}</div>
            <div class="row" style="margin-top:6px;flex-wrap:wrap"><span class="chip" style="background:${it.color};color:#120F17">${it.label}</span>${S.premium?'<span class="chip" style="background:var(--lav);color:#120F17">Plus</span>':''}</div>
          </div>
        </div>
        <div class="row" style="justify-content:space-between;gap:10px">
          <span class="muted">${wait?`Podés cambiar lo que buscás en ${wait} ${wait===1?'día':'días'}`:'Si cambiás lo que buscás, hay que esperar 7 días para volver a cambiarlo.'}</span>
          <button class="btn ghost sm" data-a="changeIntent" ${wait?'disabled':''}>Cambiar</button>
        </div>
        <div class="field"><span>Distancia máxima para conocer gente</span>
          <div class="seg" style="grid-template-columns:repeat(4,1fr)">${RANGES.map(r=>`<button class="${S.range===r?'on':''}" data-a="range" data-v="${r}">${r} km</button>`).join('')}</div>
        </div>
      </div>
      <div class="card" style="display:flex;flex-direction:column;gap:10px">
        <div class="row" style="justify-content:space-between"><b style="font-size:16px">Nivel ${L.n}</b><span class="chip" style="background:#16302A;color:var(--mint)">${ic('shield',14)}Reputación positiva</span></div>
        <div class="bar"><i style="width:${L.pct}%;background:var(--mint)"></i></div>
        <div class="muted" style="line-height:1.45">Subís de nivel con medallas, cierres respetuosos y planes cumplidos. Lo negativo solo cuenta si hay una denuncia revisada.</div>
      </div>
      <div class="card">
        <div class="sec" style="margin-top:0"><h2>Medallas</h2><span class="muted">${earned} de ${MEDALS.length}</span></div>
        <div class="medals">${MEDALS.map(m=>{const on=!!S.medals[m.id];return `<div class="medal ${on?'':'off'}"><span class="mi" style="background:${on?m.c:'var(--panel3)'};color:${on?'#120F17':'var(--tx3)'}">${ic(on?m.icon:'lock',20)}</span>${m.name}</div>`;}).join('')}</div>
      </div>
    </div>
    <div class="pcol">
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div><b style="font-size:16px">Temporada de diciembre</b><div class="muted" style="margin-top:2px">Completá los 3 objetivos y ganás el marco Fiestas.</div></div>
        ${goals.map(g=>`<div class="goal ${g.n>=g.of?'done':''}"><span class="ck">${g.n>=g.of?ic('check',12,3):''}</span>${g.x}<span class="n">${g.n}/${g.of}</span></div>`).join('')}
        ${seasonDone()&&!S.frames.includes('fiestas')?`<button class="btn mint sm" data-a="claimSeason">Reclamar marco Fiestas</button>`:''}
      </div>
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div class="row" style="justify-content:space-between"><b style="font-size:16px">Tu resumen del mes</b><button class="btn ghost sm" data-a="shareMonth">${ic('share',16)}Compartir</button></div>
        <div class="stats"><div class="stat"><b>${S.stats.greet+S.order.length}</b><span>Charlas</span></div><div class="stat"><b>${S.stats.plans}</b><span>Planes</span></div><div class="stat"><b>${friends}</b><span>Amistades</span></div><div class="stat"><b>${earned}</b><span>Medallas</span></div></div>
      </div>
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div class="row" style="justify-content:space-between"><b style="font-size:16px">Marcos de perfil</b><span class="muted">${S.chispas} chispas</span></div>
        <div class="frames">${FRAMES.map(f=>{const own=S.frames.includes(f.id)||(f.req==='premium'&&S.premium);const lab=own?(S.frame===f.id?'En uso':'Usar'):f.req==='chispas'?f.cost+' chispas':f.req==='premium'?'Plus':'Temporada';
          return `<button class="frame ${S.frame===f.id?'on':''}" data-a="frame" data-v="${f.id}"><span class="fv" style="background:${f.css}"><i></i></span>${f.name}<small>${lab}</small></button>`;}).join('')}</div>
      </div>
      <div class="card prem" style="display:flex;flex-direction:column;gap:12px">
        <div class="row" style="justify-content:space-between"><b style="font-size:16px">Conexa Plus</b><span style="font-weight:800">${money(PRICE_PREMIUM)} <span class="muted">por mes</span></span></div>
        ${premiumList()}
        <button class="btn ${S.premium?'ghost':'lav'} full" data-a="togglePremium">${S.premium?'Desactivar Plus de prueba':'Activar Plus de prueba (gratis)'}</button>
      </div>
      <div class="card" style="display:flex;gap:12px;align-items:center">${ic('shield',22)}<div style="flex:1"><b>Verificación con DNI y selfie</b><div class="muted">Próximamente, para que todos sean mayores de edad y reales.</div></div></div>
      <div class="card" style="display:flex;flex-direction:column;gap:10px">
        <b>Herramientas de prueba</b>
        <div class="muted">Para probar rachas, cofres y puntos sin esperar.</div>
        <div class="row"><button class="btn ghost sm" style="flex:1" data-a="nextDay">Avanzar un día</button><button class="btn ghost sm" style="flex:1" data-a="reset">Empezar de cero</button></div>
      </div>
    </div>
  </div>`;
}
function premiumList(){
  return `<ul>${['8 perfiles compatibles por día (en vez de 5)','Volver a ver a alguien que pasaste','Pista “está cerca” en Amistad, desde 7 puntos','Destacar tus planes en la comunidad','Marcos y estilos exclusivos'].map(x=>`<li>${ic('check',16,3)}${x}</li>`).join('')}</ul>`;
}

/* ================= Modales y avisos ================= */
function modal(html){ closeModal(); const o=document.createElement('div'); o.className='ov'; o.id='ov'; o.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${html}</div>`; o.addEventListener('click',e=>{if(e.target===o) closeModal();}); document.body.appendChild(o); const f=o.querySelector('input,textarea'); if(f) setTimeout(()=>f.focus(),30); }
function closeModal(){ const o=document.getElementById('ov'); if(o) o.remove(); }
let tt; function toast(x){ let t=document.getElementById('toast'); if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t);} t.textContent=x; t.style.display='block'; clearTimeout(tt); tt=setTimeout(()=>t.style.display='none',2600); }
function confirmBox(title,text,okLabel,onOk){
  modal(`<h3>${title}</h3><p>${text}</p><div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" id="okBtn">${okLabel}</button></div>`);
  document.getElementById('okBtn').onclick=()=>{closeModal();onOk();};
}
function premiumModal(){
  modal(`<h3>Conexa Plus</h3><p>Más chances de conocer a la persona indicada, sin perder la esencia de pocos perfiles y buenos.</p>${premiumList()}
  <div class="row" style="justify-content:space-between"><span class="muted">Precio de ejemplo</span><b>${money(PRICE_PREMIUM)} por mes</b></div>
  <div class="acts"><button class="btn ghost" data-a="close">Ahora no</button><button class="btn lav" data-a="togglePremium">${S.premium?'Desactivar':'Activar prueba gratis'}</button></div>`);
}

/* ================= Simulación de la otra persona ================= */
function reply(id, text, delay=1600){
  UI.typing[id]=true; render();
  setTimeout(()=>{
    UI.typing[id]=false;
    const c=S.chats[id]; if(!c||c.closed) return render();
    c.msgs.push({f:'ot',t:now(),x:text}); c.last=now();
    if(route().id!==id){ c.unread=(c.unread||0)+1; notify(byId(id).name+' te respondió.'); }
    save(); render();
  }, delay);
}
function sysMsg(id,x,k='info'){ S.chats[id].msgs.push({f:'sys',k,t:now(),x}); }
function trustLevel(c){ const t=c.pts.a+c.pts.m+c.stage*2; return t>=16?'Alto':t>=10?'Medio':'Inicial'; }

/* ================= Acciones ================= */
const A = {
  obIntent(el){ OB.intent=el.dataset.v; const n=document.getElementById('obName').value; root.innerHTML=onboarding(); document.getElementById('obName').value=n; },
  obGo(){ const n=document.getElementById('obName').value.trim(); const e=document.getElementById('obErr');
    if(!n){ e.textContent='Escribí tu nombre para empezar.'; return; }
    if(!OB.intent){ e.textContent='Elegí qué buscás.'; return; }
    S=newState(n,OB.intent); seedChats(); save(); go('hoy'); },
  close(){ closeModal(); },
  notifs(){ S.notifs.forEach(n=>n.r=true); save(); render();
    modal(`<h3>Avisos</h3><div class="nlist">${S.notifs.length?S.notifs.slice(0,15).map((n,i)=>`<div class="nitem ${i<3?'new':''}">${esc(n.x)}<small>${new Date(n.t).toLocaleDateString('es-AR',{day:'numeric',month:'short'})} · ${hhmm(n.t)}</small></div>`).join(''):'<div class="empty">No tenés avisos.</div>'}</div><button class="btn ghost full" data-a="close">Cerrar</button>`); },
  chest(){ const d=today();
    if(S.chestDay===d){ toast('Ya abriste el cofre de hoy. Volvé mañana.'); return; }
    const opts=[[15,'15 chispas'],[25,'25 chispas'],[40,'40 chispas'],[60,'60 chispas']]; const [n,l]=opts[hash(d)%opts.length];
    S.chestDay=d; S.chispas+=n; save(); render();
    modal(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;padding:8px 0"><span style="width:72px;height:72px;border-radius:20px;background:#2A1F33;color:var(--amber);display:flex;align-items:center;justify-content:center">${ic('chest',38)}</span><h3>¡Cofre del día!</h3><p>Ganaste <b style="color:var(--amber)">${l}</b>. Usalas para desbloquear marcos de perfil.</p></div><button class="btn pri full" data-a="close">Genial</button>`); },
  answerQ(){ modal(`<h3>Pregunta del día</h3><p>${QUESTIONS[hash(today())%QUESTIONS.length]}</p><label class="field"><span>Tu respuesta</span><textarea id="qIn" rows="3" maxlength="160" placeholder="Escribí algo corto y sincero"></textarea></label><div class="err" id="qErr"></div><div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="saveQ">Responder</button></div>`); },
  saveQ(){ const v=document.getElementById('qIn').value.trim(); if(v.length<2){ document.getElementById('qErr').textContent='Escribí tu respuesta.'; return; }
    S.qDay=today(); S.qAns=v; S.qCount++; if(S.qCount>=3) medal('pregunta'); closeModal(); save(); render(); toast('¡Listo! Ya ves lo que respondieron.'); },
  pass(el){ const d=today(); (S.passed[d]=S.passed[d]||[]).push(el.dataset.id); S.lastPassed={d,id:el.dataset.id}; save(); render(); },
  back(){ if(!S.premium){ premiumModal(); return; } const d=today(); S.passed[d]=(S.passed[d]||[]).filter(x=>x!==S.lastPassed.id); S.lastPassed=null; save(); render(); toast('Listo, volvió a tu lista.'); },
  greet(el){ const id=el.dataset.id, p=byId(id);
    S.chats[id]={stage:1,msgs:[{f:'sys',k:'info',t:now(),x:'Empezaron a charlar. Los números se comparten recién en la etapa Plan.'},{f:'me',t:now(),x:'¡Hola '+p.name+'! Me gustó tu perfil. ¿Cómo va tu día?'}],pts:{a:0,m:0},ptsDay:{},theirM:0,theirA:0,closed:null,last:now(),unread:0};
    S.order.unshift(id); S.stats.greet++; medal('hola'); save(); go('chat/'+id);
    reply(id,'¡Hola! Bien, por suerte. ¿Y el tuyo?',2200); },
  togglePts(){ const desk=matchMedia('(min-width:900px)').matches; UI.ptsOpen = !(UI.ptsOpen===null?desk:UI.ptsOpen); render(); },
  vote(el){ const id=el.dataset.id,k=el.dataset.k,c=S.chats[id],p=byId(id),d=today();
    if(c.ptsDay[k]===d) return; c.ptsDay[k]=d; c.pts[k]=Math.min(10,c.pts[k]+1);
    if(k==='m' && c.theirM<10 && hash(d+id)%10<7) c.theirM++;
    if(k==='a' && c.pts.a===10){ sysMsg(id,'Le avisamos a '+p.name+' que querés ser su '+amigx(p)+'.','ok'); S.stats.friends++; medal('amigo'); notify(p.name+' recibió tu aviso de amistad.'); }
    if(k==='m' && c.pts.m===10){ if(c.theirM>=10){ sysMsg(id,'¡Es mutuo! Los dos quieren algo más.','ok'); notify('¡Con '+p.name+' es mutuo!'); }
      else sysMsg(id,'Llegaste a 10 en “Algo más”. Si '+p.name+' también llega, les avisamos a los dos.','info'); }
    save(); render(); toast('+1 a '+(k==='a'?'Amistad':'Algo más')+' para '+p.name); },
  advance(el){ const id=el.dataset.id,c=S.chats[id],p=byId(id);
    const need=[4,6,8][c.stage-1]; const n=c.msgs.filter(m=>m.f!=='sys').length;
    if(n<need){ toast('Charlen un poco más antes ('+n+' de '+need+' mensajes).'); return; }
    if(c.pending) return; c.pending=true;
    sysMsg(id,'Propusiste pasar a la etapa '+STAGES[c.stage]+'. Esperando a '+p.name+'…'); save(); render();
    setTimeout(()=>{ c.pending=false; c.stage++;
      sysMsg(id,[null,'¡'+p.name+' aceptó! Ya pueden mandarse audios.','¡Fotos desbloqueadas! Ya se pueden ver.','¡Etapa Plan! Pueden armar una salida y compartir la tarjeta de contacto.'][c.stage-1],'ok');
      if(c.stage===4) medal('charla'); save(); render(); },1800); },
  audio(el){ const id=el.dataset.id,c=S.chats[id];
    if(c.stage<2){ toast('Los audios se desbloquean en la etapa Audio.'); return; }
    c.msgs.push({f:'me',k:'audio',t:now(),sec:5+hash(String(now()))%40}); save(); render();
    setTimeout(()=>{ c.msgs.push({f:'ot',k:'audio',t:now(),sec:8+hash(id+now())%30}); save(); render(); },2200); },
  game(el){ const id=el.dataset.id,c=S.chats[id];
    if(c.msgs.some(m=>m.k==='game'&&m.r<GAME.length)){ toast('Ya tienen un juego en curso. ¡Terminalo!'); return; }
    c.msgs.push({f:'me',k:'game',t:now(),r:0,mine:[],theirs:GAME.map((g,j)=>g[hash(id+j+c.msgs.length)%2])}); save(); render(); },
  gpick(el){ const c=S.chats[el.dataset.id], m=c.msgs[+el.dataset.i]; m.mine.push(el.dataset.v); m.r++;
    if(m.r>=GAME.length){ S.stats.games++; medal('juego'); } save(); render(); },
  contact(el){ const id=el.dataset.id,c=S.chats[id],p=byId(id);
    if(c.msgs.some(m=>m.k==='card'&&m.f==='me')){ toast('Ya le mandaste tu tarjeta.'); return; }
    modal(`<h3>Tarjeta de contacto</h3><p>${p.name} la va a poder ver <b>una sola vez</b>. Tu número no queda guardado en Conexa.</p>
      <div class="row" style="justify-content:space-between"><span class="muted">Nivel de confianza</span><span class="chip" style="background:#16302A;color:var(--mint)">${trustLevel(c)}</span></div>
      <label class="field"><span>Tu número o forma de contacto</span><input id="cIn" inputmode="tel" maxlength="30" placeholder="Ej.: 11 2345 6789"></label><div class="err" id="cErr"></div>
      <div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="sendCard" data-id="${id}">Enviar tarjeta</button></div>`); },
  sendCard(el){ const id=el.dataset.id,c=S.chats[id],v=document.getElementById('cIn').value.trim();
    if(v.length<6){ document.getElementById('cErr').textContent='Escribí un número o contacto válido.'; return; }
    c.msgs.push({f:'me',k:'card',t:now(),lvl:trustLevel(c)}); closeModal(); save(); render(); toast('Tarjeta enviada');
    setTimeout(()=>{ c.msgs.push({f:'ot',k:'card',t:now(),lvl:trustLevel(c),seen:false}); notify(byId(id).name+' te mandó su tarjeta de contacto.'); save(); render(); },2400); },
  seeCard(el){ const id=el.dataset.id,c=S.chats[id],m=c.msgs[+el.dataset.i],p=byId(id);
    if(m.seen) return; m.seen=true; save(); render();
    modal(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center">${ic('card',36)}<h3>Contacto de ${p.name}</h3><div style="font-size:24px;font-weight:800;letter-spacing:1px">11 ${String(4000+hash(id)%5999)} ${String(1000+hash(id+'x')%8999)}</div><p>Anotalo ahora: cuando cierres esto no se puede volver a ver.</p></div><button class="btn pri full" data-a="close">Ya lo anoté</button>`); },
  clSel(el){ CL.sel=+el.dataset.i; render(); },
  clRep(){ CL.rep=!CL.rep; if(!CL.rep) CL.why=null; render(); },
  clWhy(el){ CL.why=el.dataset.v; render(); },
  clSend(el){ const id=el.dataset.id,e=document.getElementById('clErr');
    if(CL.sel===null){ e.textContent='Elegí un mensaje de despedida.'; return; }
    if(CL.rep&&!CL.why){ e.textContent='Elegí el motivo de la denuncia.'; return; }
    const c=S.chats[id]; c.msgs.push({f:'me',t:now(),x:CLOSES[CL.sel]}); c.closed={by:'me',at:now(),msg:CLOSES[CL.sel]};
    S.stats.closes++; medal('cierre'); if(CL.rep) notify('Recibimos tu denuncia. La vamos a revisar en privado.');
    CL={sel:null,rep:false,why:null}; save(); go('chats'); toast('Charla cerrada con respeto'); },
  filter(el){ UI.filter=el.dataset.v; render(); },
  join(el){ const p=PLANS.concat(S.myPlans).find(x=>x.id===el.dataset.id);
    const doJoin=()=>{ S.joined.push(p.id); S.stats.plans++; medal('plan'); notify('Te sumaste a "'+p.title+'".'); save(); render(); toast('¡Te sumaste al plan!'); };
    if(p.price) payModal('Entrada: '+p.title, p.price, doJoin); else doJoin(); },
  leave(el){ const p=PLANS.concat(S.myPlans).find(x=>x.id===el.dataset.id);
    confirmBox('¿Salir del plan?','Vas a liberar tu lugar en "'+esc(p.title)+'".','Salir',()=>{ S.joined=S.joined.filter(x=>x!==p.id); S.stats.plans=Math.max(0,S.stats.plans-1); save(); render(); }); },
  feature(el){ const id=el.dataset.id; payModal('Destacar plan por 24 horas', PRICE_FEATURE, ()=>{ S.featPaid.push(id); save(); render(); toast('Tu plan está destacado'); }); },
  newPlan(){ NP={icon:'☕',wk:'hoy',spots:4,feat:false}; planModal(); },
  npIcon(el){ NP.icon=el.dataset.v; keepPlanInputs(); },
  npWk(el){ NP.wk=el.dataset.v; keepPlanInputs(); },
  npSp(el){ NP.spots=Math.max(2,Math.min(30,NP.spots+(+el.dataset.v))); keepPlanInputs(); },
  npFeat(){ NP.feat=!NP.feat; keepPlanInputs(); },
  npSave(){ const t=document.getElementById('npT').value.trim(), pl=document.getElementById('npP').value.trim(), e=document.getElementById('npErr');
    if(t.length<4){ e.textContent='Poné un título de al menos 4 letras.'; return; }
    if(pl.length<3){ e.textContent='Escribí dónde es el plan.'; return; }
    const id='m'+now(); const when={hoy:'Hoy',manana:'Mañana',finde:'Fin de semana'}[NP.wk];
    S.myPlans.unshift({id,icon:NP.icon,title:t,when,wk:NP.wk==='manana'?'semana':NP.wk,place:pl,by:null,mine:true,spots:NP.spots,taken:1,price:0,kind:'comunidad',intents:[S.intent]});
    closeModal(); save(); UI.filter='todos';
    if(NP.feat) payModal('Destacar plan por 24 horas', PRICE_FEATURE, ()=>{ S.featPaid.push(id); save(); render(); toast('Plan publicado y destacado'); });
    else { render(); toast('Plan publicado'); } },
  changeIntent(){ if(intentWait()) return;
    modal(`<h3>¿Qué buscás ahora?</h3><p>Después de cambiarlo vas a tener que esperar 7 días para volver a cambiarlo.</p>
      ${Object.entries(INTENTS).map(([k,v])=>`<div class="opt ${S.intent===k?'on':''}" data-a="setIntent" data-v="${k}" role="radio" tabindex="0" aria-checked="${S.intent===k}"><span class="rd"></span><span><b style="color:${v.color}">${v.label}</b><br><span style="font-size:13px">${v.desc}</span></span></div>`).join('')}
      <button class="btn ghost full" data-a="close">Cancelar</button>`); },
  setIntent(el){ const k=el.dataset.v; if(k===S.intent){ closeModal(); return; }
    closeModal(); confirmBox('Cambiar a '+INTENTS[k].label,'Vas a ver solo personas y planes de '+INTENTS[k].label+'. Tus charlas actuales se mantienen.','Cambiar',()=>{ S.intent=k; S.intentAt=today(); save(); render(); toast('Ahora buscás: '+INTENTS[k].label); }); },
  range(el){ S.range=+el.dataset.v; save(); render(); toast('Vas a ver gente hasta '+S.range+' km'); },
  frame(el){ const f=FRAMES.find(x=>x.id===el.dataset.v);
    const own=S.frames.includes(f.id)||(f.req==='premium'&&S.premium);
    if(own){ S.frame=f.id; save(); render(); return; }
    if(f.req==='premium'){ premiumModal(); return; }
    if(f.req==='season'){ toast('Completá la temporada de diciembre para ganarlo.'); return; }
    if(S.chispas<f.cost){ toast('Te faltan '+(f.cost-S.chispas)+' chispas. Abrí el cofre diario.'); return; }
    confirmBox('Desbloquear marco '+f.name,'Cuesta '+f.cost+' chispas. Tenés '+S.chispas+'.','Desbloquear',()=>{ S.chispas-=f.cost; S.frames.push(f.id); S.frame=f.id; save(); render(); toast('Marco desbloqueado'); }); },
  claimSeason(){ S.frames.push('fiestas'); S.frame='fiestas'; notify('Ganaste el marco Fiestas.'); save(); render(); toast('¡Marco Fiestas desbloqueado!'); },
  shareMonth(){ const friends=S.order.filter(id=>S.chats[id].pts.a>=10).length;
    const t=`Mi mes en Conexa: ${S.stats.greet+S.order.length} charlas, ${S.stats.plans} planes, ${friends} amistades y ${Object.keys(S.medals).length} medallas. Racha de ${S.streak.n} días.`;
    try{ navigator.clipboard.writeText(t).then(()=>toast('Resumen copiado para compartir'),()=>toast('No se pudo copiar')); }catch(e){ toast('No se pudo copiar'); } },
  premium(){ premiumModal(); },
  togglePremium(){ S.premium=!S.premium; closeModal(); save(); render(); toast(S.premium?'Conexa Plus activado (prueba)':'Conexa Plus desactivado'); },
  nextDay(){ S.dayOffset++; save(); render(); toast('Avanzaste al '+new Date(now()).toLocaleDateString('es-AR',{weekday:'long',day:'numeric'})); },
  reset(){ confirmBox('Empezar de cero','Se borran tus datos de prueba de este navegador.','Borrar todo',()=>{ try{localStorage.removeItem(KEY);}catch(e){} S=null; OB={intent:null}; location.hash=''; render(); }); }
};
let NP = {};
function planModal(t='',pl=''){
  modal(`<h3>Publicar un plan</h3>
    <label class="field"><span>¿Qué plan proponés?</span><input id="npT" maxlength="60" placeholder="Ej.: Café y caminata por Palermo" value="${esc(t)}"></label>
    <div class="field"><span>Ícono</span><div class="egrid">${PLAN_ICONS.map(x=>`<button class="${NP.icon===x?'on':''}" data-a="npIcon" data-v="${x}" aria-label="Ícono ${x}">${x}</button>`).join('')}</div></div>
    <div class="field"><span>¿Cuándo?</span><div class="seg">${[['hoy','Hoy'],['manana','Mañana'],['finde','Fin de semana']].map(([k,l])=>`<button class="${NP.wk===k?'on':''}" data-a="npWk" data-v="${k}">${l}</button>`).join('')}</div></div>
    <label class="field"><span>¿Dónde?</span><input id="npP" maxlength="60" placeholder="Lugar o barrio" value="${esc(pl)}"></label>
    <div class="field"><span>Lugares (contándote)</span><div class="stepper"><button data-a="npSp" data-v="-1" aria-label="Menos">−</button><b>${NP.spots}</b><button data-a="npSp" data-v="1" aria-label="Más">+</button></div></div>
    <div class="check ${NP.feat?'on':''}" data-a="npFeat" role="checkbox" tabindex="0" aria-checked="${NP.feat}"><span class="bx">${NP.feat?ic('check',14,3):''}</span>Destacarlo 24 horas · ${money(PRICE_FEATURE)}</div>
    <div class="err" id="npErr"></div>
    <div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="npSave">Publicar</button></div>`);
}
function keepPlanInputs(){ const t=document.getElementById('npT').value, p=document.getElementById('npP').value; planModal(t,p); }
function payModal(title, amount, onOk){
  modal(`<h3>${esc(title)}</h3><div class="row" style="justify-content:space-between;padding:14px;border-radius:14px;background:var(--panel2)"><span class="muted" style="font-size:14px">Total</span><b style="font-size:22px">${money(amount)}</b></div>
    <p>Esta es una versión de prueba: no se cobra nada.</p>
    <div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" id="payOk">Pagar (prueba)</button></div>`);
  document.getElementById('payOk').onclick=()=>{ closeModal(); onOk(); };
}

/* ================= Eventos ================= */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]'); if(!el) return;
  const fn=A[el.dataset.a]; if(fn){ e.preventDefault(); fn(el); }
});
document.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ') && e.target.matches('[role=radio],[role=checkbox]')){ e.preventDefault(); e.target.click(); }
  if(e.key==='Escape') closeModal();
});
document.addEventListener('submit',e=>{
  const f=e.target.closest('[data-f=send]'); if(!f) return; e.preventDefault();
  const id=f.dataset.id, inp=f.querySelector('input'), v=inp.value.trim(); if(!v) return;
  const c=S.chats[id];
  const digits=(v.match(/\d/g)||[]).length;
  if(digits>=7 && c.stage<4){ sysMsg(id,'No se pueden mandar números antes de la etapa Plan. Ahí van a poder usar la Tarjeta de contacto.','warn'); save(); render(); return; }
  c.msgs.push({f:'me',t:now(),x:v}); c.last=now(); save(); render();
  const nm=c.msgs.filter(m=>m.f!=='sys').length; if(nm>=10) medal('charla');
  reply(id, REPLIES[hash(v+nm)%REPLIES.length]);
  setTimeout(()=>{const i=document.getElementById('msgIn'); if(i) i.focus();},20);
});
window.addEventListener('hashchange',()=>{ if(route().p!=='cierre') CL={sel:null,rep:false,why:null}; render(); window.scrollTo(0,0); });
let rw; window.addEventListener('resize',()=>{ clearTimeout(rw); rw=setTimeout(()=>{ if(!document.getElementById('ov') && document.activeElement?.id!=='msgIn') render(); },200); });
render();
})();
