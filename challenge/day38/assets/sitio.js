(function(){
  var d=document,h=d.documentElement,nav=d.getElementById('menu'),btn=d.querySelector('.abrir');
  h.classList.add('js');
  function aviso(b){d.dispatchEvent(new CustomEvent('bloqueo',{detail:b}));}
  // Menú móvil
  var fondo=[d.getElementById('contenido'),d.querySelector('.pie'),d.querySelector('.fija')],movil=matchMedia('(max-width:1100px)');
  function menu(a,foco){
    nav.classList.toggle('abierto',a); h.classList.toggle('bloq',a);
    btn.setAttribute('aria-expanded',a); aviso(a); d.querySelector('.abrir-t').textContent=a?'Cerrar':'Menú';
    fondo.forEach(function(x){x.inert=a;});
    if(foco) btn.focus();
  }
  btn.addEventListener('click',function(){menu(btn.getAttribute('aria-expanded')!=='true');});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false);});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('abierto'))menu(false,true);});
  movil.addEventListener('change',function(){menu(false);});
  // Año del copyright
  d.getElementById('anio').textContent=Math.max(2026,new Date().getFullYear());
  // Artículos
  function abrir(id){var x=d.getElementById(id); if(x&&x.showModal&&!x.open){x.showModal();x.scrollTop=0;h.style.overflow='hidden';aviso(true);}}
  d.querySelectorAll('[data-abre]').forEach(function(b){b.addEventListener('click',function(){abrir(b.dataset.abre);});});
  d.querySelectorAll('dialog').forEach(function(x){
    function cierra(){
      if(!h.classList.contains('anim')) return x.close();
      x.classList.add('sale'); setTimeout(function(){x.classList.remove('sale');x.close();},380);
    }
    x.addEventListener('click',function(e){if(e.target===x||e.target.closest('.cerrar'))cierra();});
    x.addEventListener('cancel',function(e){if(h.classList.contains('anim')&&!x.classList.contains('sale')){e.preventDefault();cierra();}});
    x.addEventListener('close',function(){x.classList.remove('sale');h.style.overflow='';aviso(false);});
  });
  if(/^#art-[a-z]+$/.test(location.hash)) abrir(location.hash.slice(1));
  // Formulario de contacto
  (function(){
    var f=d.getElementById('formulario'),envio=f.dataset.envio.trim(),correo='info@fisioterapiaestepona.com',ocupado=false;
    var boton=f.querySelector('.enviar'),estado=f.querySelector('.estado'),ok=f.elements.Consentimiento;
    f.noValidate=true;
    if(envio){ // envío directo: hace falta el consentimiento
      f.querySelector('.acepto').hidden=false; ok.disabled=false; ok.required=true;
      boton.textContent='Enviar mensaje'; f.querySelector('.nota').textContent='Te llamaremos al teléfono que nos dejes.';
    }
    function falla(c){
      var v=c.value.trim();
      if(c.name==='Nombre'&&!v) return 'Escribe tu nombre.';
      if(c.name==='Telefono'){ if(!v) return 'Escribe un teléfono para poder llamarte.'; var n=v.replace(/\D/g,'').length; if(n<9||n>15||/[^\d\s+().\-]/.test(v)) return 'Revisa el teléfono: debe tener al menos 9 cifras.'; }
      if(c.name==='Mensaje'&&!v) return 'Cuéntanos en una frase qué te duele.';
      if(c===ok&&!ok.disabled&&!ok.checked) return 'Marca la casilla para poder enviarlo.';
      return '';
    }
    function marca(c){var e=falla(c); d.getElementById(c.getAttribute('aria-describedby')).textContent=e; if(e)c.setAttribute('aria-invalid','true'); else c.removeAttribute('aria-invalid'); return !e;}
    var campos=[f.elements.Nombre,f.elements.Telefono,f.elements.Mensaje,ok];
    campos.forEach(function(c){c.addEventListener('input',function(){if(c.hasAttribute('aria-invalid'))marca(c);});});
    function p(t){var x=d.createElement('p');x.textContent=t;return x;}
    function di(){estado.textContent=''; [].forEach.call(arguments,function(x){estado.appendChild(typeof x==='string'?p(x):x);});}
    function texto(){return 'Nombre: '+f.elements.Nombre.value.trim()+'\r\nTeléfono: '+f.elements.Telefono.value.trim()+'\r\n\r\n'+f.elements.Mensaje.value.trim().replace(/\r?\n/g,'\r\n');}
    function copiar(){
      var b=d.createElement('button'); b.type='button'; b.className='copiar'; b.textContent='Copiar el mensaje';
      b.addEventListener('click',function(){
        function plan(){var t=d.createElement('textarea');t.value=texto();t.style.cssText='position:fixed;opacity:0';d.body.appendChild(t);t.select();var r=false;try{r=d.execCommand('copy');}catch(_){}t.remove();b.focus({preventScroll:true});b.textContent=r?'Mensaje copiado':'No se pudo copiar: llámanos al 952 79 01 80';}
        if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(texto()).then(function(){b.textContent='Mensaje copiado';},plan); else plan();
      });
      return b;
    }
    f.addEventListener('submit',function(e){
      e.preventDefault(); if(ocupado) return;
      var mal=campos.filter(function(c){return !marca(c);}); if(mal.length){mal[0].focus();return;}
      if(!envio){
        var a=d.createElement('a'); a.href='mailto:'+correo+'?subject='+encodeURIComponent('Cita: '+f.elements.Nombre.value.trim())+'&body='+encodeURIComponent(texto());
        d.body.appendChild(a); a.click(); a.remove();
        di('Tu mensaje está listo. Envíalo desde tu correo para que nos llegue.','¿No se ha abierto? Copia el mensaje y mándalo a '+correo+'.',copiar()); return;
      }
      if(f.elements._gotcha.value) return;
      ocupado=true; boton.setAttribute('aria-disabled','true'); boton.textContent='Enviando…'; estado.textContent='';
      var corta=new AbortController(),t=setTimeout(function(){corta.abort();},15000);
      fetch(envio,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'},signal:corta.signal}).then(function(r){
        if(!r.ok) throw 0; f.reset(); di('Mensaje recibido. Te llamaremos al teléfono que nos has dejado.'); estado.focus({preventScroll:true});
      }).catch(function(){di('No se ha podido enviar. Tu mensaje sigue aquí: inténtalo otra vez o llámanos al 952 79 01 80.');})
      .then(function(){clearTimeout(t); ocupado=false; boton.removeAttribute('aria-disabled'); boton.textContent='Enviar mensaje';});
    });
  })();
  if(!('IntersectionObserver' in window)) return;
  // Botón fijo: solo cuando no hay otro botón de llamada a la vista
  var fija=d.querySelector('.fija'),vistos=new Set();
  var io=new IntersectionObserver(function(es){es.forEach(function(e){vistos[e.isIntersecting?'add':'delete'](e.target);});fija.classList.toggle('fuera',vistos.size>0);});
  d.querySelectorAll('main .btn,.tel,.form').forEach(function(x){io.observe(x);});
  // Sección actual en el menú
  var links={}; nav.querySelectorAll('li a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a;});
  var act=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
    for(var k in links)links[k].removeAttribute('aria-current');
    var l=links[e.target.id||'inicio']; if(l)l.setAttribute('aria-current','true');});},{rootMargin:'-45% 0px -54% 0px'});
  d.querySelectorAll('main>section:not(.datos)').forEach(function(s){act.observe(s);});
  // La animación se carga al final, cuando la página ya se puede usar
  function fibra(){var s=d.createElement('script');s.src='assets/fibra.js';d.body.appendChild(s);}
  function luego(){(window.requestIdleCallback||setTimeout)(fibra);}
  if(d.readyState==='complete')luego(); else addEventListener('load',luego);
})();
