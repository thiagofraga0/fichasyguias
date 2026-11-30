// Configuração do site Perro Educado. Preencha o checkoutUrl depois de criar o produto na Hotmart.
window.SITE = {
  pixelId: '1798472171083651',                // pixel/conjunto de dados do Meta
  checkoutUrl: 'https://pay.hotmart.com/X108699890J?checkoutMode=10',  // link de pagamento do produto principal na Hotmart
  supportEmail: 'soporte@fichasyguias.com',
  price: 'US$ 4,90',
  value: 4.9,
  product: 'Perro Educado en 21 Dias',
  // preços reais do checkout da Hotmart por país (conferidos em 28/11/2026; CO atualizado 30/11)
  prices: {
    MX: { main: '$118 MXN', bump: '$95 MXN', note: 'IVA incluido', name: 'México' },
    CO: { main: '$18.119 COP', bump: '$14.422 COP', note: '', name: 'Colombia' },
    PE: { main: 'S/ 19', bump: 'S/ 15', note: '', name: 'Perú' },
    CL: { main: '$6.357 CLP', bump: '$5.060 CLP', note: 'IVA incluido', name: 'Chile' },
    AR: { main: '$9.420 ARS', bump: '$7.497 ARS', note: '', name: 'Argentina' },
    EC: { main: 'US$ 4,90', bump: 'US$ 3,90', note: '', name: 'Ecuador' }
  },
  // título da página conforme o anúncio (?a=...)
  angles: {
    pis: { badge: 'Para cachorros y perros adultos', h1: '¿Encuentras pis en la casa? Que lo haga en su lugar en pocos días', lead: 'Un plan paso a paso de 10 minutos al día para terminar con los accidentes, y de paso que deje de morder, no salte sobre la gente y camine sin tirar de la correa. Sin gritos ni castigos.' },
    muerde: { badge: 'Para cachorros y perros adultos', h1: '¿Te muerde las manos, los zapatos y los muebles? Enséñale a parar', lead: 'Un plan paso a paso de 10 minutos al día para que deje de morder, haga pis en su lugar y camine sin tirar de la correa. Sin gritos ni castigos.' },
    correa: { badge: 'Para cachorros y perros adultos', h1: 'Pasear sin tirones: tu perro educado en 21 días', lead: 'Un plan paso a paso de 10 minutos al día para que camine a tu lado, venga cuando lo llamas, haga pis en su lugar y deje de morder. Sin gritos ni castigos.' },
    solo: { badge: 'Para cachorros y perros adultos', h1: '¿Llora o rompe cosas cuando se queda solo? Empieza hoy', lead: 'Un plan paso a paso de 10 minutos al día para que se quede tranquilo, haga pis en su lugar y deje de morder. Sin gritos ni castigos.' },
    cachorro: { badge: 'Ideal para cachorros nuevos', h1: '¿Llegó un cachorro a casa? Edúcalo bien desde el primer día', lead: 'Pis en su lugar, sin mordidas, sin saltar sobre la gente y paseos sin tirar. Un plan de 21 días con 10 minutos al día, sin gritos ni castigos.' },
    adulto: { badge: 'Perros adultos y adoptados', h1: 'Nunca es tarde: tu perro adulto educado en 21 días', lead: 'Aunque tenga malos hábitos hace años, aprende con el método correcto: pis en su lugar, sin saltar, sin tirar de la correa. 10 minutos al día, sin gritos ni castigos.' }
  }
};

(function () {
  var S = window.SITE;
  if (S.pixelId) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', S.pixelId);
    fbq('track', 'PageView');
  }
  window.track = function (ev, data) { try { if (window.fbq) fbq('track', ev, data || {}); } catch (e) {} };

  // leva UTMs e parâmetros do anúncio até o checkout (src/sck/utm_*)
  window.checkoutLink = function () {
    var u = new URL(S.checkoutUrl);
    var q = new URLSearchParams(location.search);
    q.forEach(function (v, k) { if (/^(utm_|src$|sck$|fbclid$)/.test(k)) u.searchParams.set(k, v); });
    if (!u.searchParams.get('src') && q.get('utm_source')) u.searchParams.set('src', q.get('utm_source'));
    if (!u.searchParams.get('sck') && (q.get('utm_content') || q.get('utm_campaign'))) u.searchParams.set('sck', q.get('utm_content') || q.get('utm_campaign'));
    return u.toString();
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-buy]').forEach(function (a) {
      a.href = window.checkoutLink();
      // clique em comprar = AddToCart (no máx. 1x por sessão). O InitiateCheckout fica só com o pixel da Hotmart.
      a.addEventListener('click', function () {
        try { if (sessionStorage.getItem('atc_sent_perro')) return; sessionStorage.setItem('atc_sent_perro', '1'); } catch (e) {}
        window.track('AddToCart', { content_name: S.product, value: S.value, currency: 'USD' });
      });
    });
    document.querySelectorAll('[data-email]').forEach(function (el) {
      el.textContent = S.supportEmail;
      if (el.tagName === 'A') el.href = 'mailto:' + S.supportEmail;
    });
    // país do visitante (fuso horário > idioma > ?pais=XX) e preço real em moeda local
    var cc = (new URLSearchParams(location.search).get('pais') || '').toUpperCase();
    if (!cc) {
      var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
      var map = { 'America/Bogota': 'CO', 'America/Lima': 'PE', 'America/Santiago': 'CL', 'America/Punta_Arenas': 'CL', 'America/Guayaquil': 'EC', 'Pacific/Galapagos': 'EC' };
      if (map[tz]) cc = map[tz];
      else if (/^America\/(Mexico_City|Cancun|Merida|Monterrey|Matamoros|Chihuahua|Ciudad_Juarez|Ojinaga|Mazatlan|Bahia_Banderas|Hermosillo|Tijuana)$/.test(tz)) cc = 'MX';
      else if (/^America\/(Argentina\/|Buenos_Aires|Cordoba|Mendoza)/.test(tz)) cc = 'AR';
      else { var m = (navigator.language || '').match(/-([A-Z]{2})$/i); if (m) cc = m[1].toUpperCase(); }
    }
    var P = S.prices[cc];
    document.querySelectorAll('[data-price]').forEach(function (el) { el.textContent = P ? P.main : S.price; });
    document.querySelectorAll('[data-bump-price]').forEach(function (el) { el.textContent = P ? P.bump : 'US$ 3,90'; });
    document.querySelectorAll('[data-price-note]').forEach(function (el) {
      el.textContent = P ? ('Precio final en ' + P.name + (P.note ? ' (' + P.note + ')' : '') + '. Es lo mismo que verás al pagar.') : 'En el pago verás el precio exacto en tu moneda.';
    });
    // título conforme o anúncio
    var A = S.angles[new URLSearchParams(location.search).get('a') || ''];
    if (A) {
      var b = document.getElementById('hero-badge'), h = document.getElementById('hero-h1'), l = document.getElementById('hero-lead');
      if (b) b.textContent = A.badge; if (h) h.textContent = A.h1; if (l) l.textContent = A.lead;
    }
  });
})();
