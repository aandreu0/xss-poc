// poc.js — prueba inofensiva
(function(){
  console.log('POC JSDELIVR LOADED');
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
  d.innerText = 'POC LOADED FROM JSDELIVR';
  document.documentElement.appendChild(d);
})();
