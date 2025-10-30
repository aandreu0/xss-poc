// poc.js — prueba inofensiva
(function(){
  var d = document.createElement('div');
  d.id = 'XSS_POCTest';
  d.style.position = 'fixed';
  d.style.bottom = '10px';
  d.style.right = '10px';
  d.style.padding = '6px 10px';
  d.style.background = 'crimson';
  d.style.color = 'white';
  d.style.zIndex = 99999;
  d.style.fontFamily = 'Arial, sans-serif';
  d.innerText = 'XSS Inyectado';
  document.documentElement.appendChild(d);
})();
