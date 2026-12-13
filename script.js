
var busca=document.getElementById('busca');
var chips=[].slice.call(document.querySelectorAll('.chip[data-filter]'));
var lojaChips=[].slice.call(document.querySelectorAll('.loja-chip'));
var cats=[].slice.call(document.querySelectorAll('.cat'));
var vazio=document.getElementById('vazio');
var resultado=document.getElementById('resultado');
var filtro='todos', loja='todas';
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function aplicar(){
  var termo=norm(busca.value.trim());
  var visiveis=0;
  cats.forEach(function(cat){
    var mostrarCat=(filtro==='todos'||cat.getAttribute('data-cat')===filtro);
    var algum=false;
    [].slice.call(cat.querySelectorAll('.card')).forEach(function(card){
      var ok=mostrarCat
        &&(loja==='todas'||card.getAttribute('data-loja')===loja)
        &&(!termo||card.getAttribute('data-name').indexOf(termo)>-1);
      card.style.display=ok?'':'none';
      if(ok){algum=true;visiveis++;}
    });
    cat.style.display=algum?'':'none';
  });
  vazio.style.display=visiveis?'none':'block';
  resultado.textContent=visiveis===1?'1 produto':visiveis+' produtos';
}
chips.forEach(function(chip){chip.addEventListener('click',function(){
  chips.forEach(function(c){c.classList.remove('active');});
  chip.classList.add('active');
  filtro=chip.getAttribute('data-filter');
  aplicar();
});});
lojaChips.forEach(function(chip){chip.addEventListener('click',function(){
  lojaChips.forEach(function(c){c.classList.remove('active');});
  chip.classList.add('active');
  loja=chip.getAttribute('data-loja');
  aplicar();
});});
busca.addEventListener('input',aplicar);
aplicar();
