/* Aviso de cookies de ElhyAi. Google Analytics se descarga solo si la persona acepta.
   La elección se guarda en su navegador y puede cambiarse con cualquier botón [data-cookies]. */
(function(){
  var GA='G-7J1Q2ZTYS3',CLAVE='elhy-cookies',cargado=false,aviso,volver;
  function leer(){try{return localStorage.getItem(CLAVE);}catch(e){return null;}}
  function guardar(v){try{localStorage.setItem(CLAVE,v);}catch(e){}}
  var eleccion=leer();

  function cargar(){
    window['ga-disable-'+GA]=false;
    if(cargado)return;cargado=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments);};
    window.gtag('js',new Date());
    window.gtag('config',GA);
    var s=document.createElement('script');s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(s);
  }
  function quitar(){
    window['ga-disable-'+GA]=true;
    var d=location.hostname,dominios=['',d,'.'+d,'.'+d.split('.').slice(-2).join('.')];
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();if(n.indexOf('_ga')!==0)return;
      dominios.forEach(function(x){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(x?'; domain='+x:'');});
    });
  }
  /* Eventos de medición: no hacen nada sin consentimiento. */
  window.elhyMedir=function(nombre,datos){if(eleccion==='si'&&window.gtag)window.gtag('event',nombre,datos||{});};

  function elegir(v){
    eleccion=v;guardar(v);v==='si'?cargar():quitar();
    aviso.hidden=true;document.documentElement.classList.remove('con-aviso');
    if(volver&&volver.focus)volver.focus({preventScroll:true});volver=null;
  }
  function abrir(){
    var t=eleccion==='si'?' Ahora están aceptadas.':eleccion==='no'?' Ahora están rechazadas.':'';
    aviso.querySelector('[data-estado]').textContent=t;
    aviso.hidden=false;document.documentElement.classList.add('con-aviso');
  }
  function iniciar(){
    var css=document.createElement('style');
    css.textContent='.ck{position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:10001;max-width:760px;margin:0 auto;display:flex;align-items:center;gap:1.2rem;padding:1.1rem 1.3rem;border-radius:20px;background:#0c1426;border:1px solid rgba(255,255,255,.18);box-shadow:0 24px 60px -20px #000;color:#f4f6fa;font:500 .94rem/1.55 Manrope,system-ui,sans-serif}'
      +'.ck[hidden]{display:none}.ck p{margin:0;flex:1}.ck a{color:#e6cb8f;text-underline-offset:3px}.ck div{display:flex;gap:.6rem;flex:none}'
      +'.ck button{min-height:46px;min-width:112px;padding:0 1.2rem;border-radius:999px;border:1px solid #d4b063;background:transparent;color:#f4f6fa;font:600 .94rem Manrope,system-ui,sans-serif;cursor:pointer}.ck button:hover{background:#d4b063;color:#070b16}'
      +'.ck :focus-visible{outline:3px solid #54b8ee;outline-offset:3px}.con-aviso .wa-float,.con-aviso #elhy-chat-fab{opacity:0;visibility:hidden}'
      +'@media(max-width:640px){.ck{flex-direction:column;align-items:stretch;gap:.9rem;padding:1rem 1.1rem;font-size:.9rem}.ck button{flex:1}}';
    document.head.appendChild(css);
    aviso=document.createElement('section');aviso.className='ck';aviso.hidden=true;aviso.setAttribute('aria-label','Aviso de cookies');
    aviso.innerHTML='<p>Usamos cookies de Google Analytics para saber cómo se usa esta página. Solo se activan si usted las acepta. <a href="privacidad.html#cookies">Más información</a>.<span data-estado></span></p><div><button type="button" data-v="no">Rechazar</button><button type="button" data-v="si">Aceptar</button></div>';
    document.body.appendChild(aviso);
    aviso.addEventListener('click',function(e){var b=e.target.closest('[data-v]');if(b)elegir(b.getAttribute('data-v'));});
    document.addEventListener('click',function(e){var b=e.target.closest('[data-cookies]');if(!b)return;volver=b;abrir();aviso.querySelector('button').focus({preventScroll:true});});
    if(eleccion==='si')cargar();else if(eleccion!=='no')abrir();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();
