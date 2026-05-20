function isInViewport(element) {
    var rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }


 
  function handleScroll() {
    var boxes = document.querySelectorAll('.box');
    var ftr = document.querySelector('.fuuter')
    boxes.forEach(function(box) {
      if (isInViewport(box)) {
        setTimeout(function(){box.style.opacity = "1";}, 70);
        // box.style.opacity = "1";
      } 
      else if (isInViewport(ftr)){
        box.style.opacity = "1";
      }
      else {
        box.style.opacity = "0";
      }
    });
  }

  
  window.addEventListener('scroll', handleScroll);
  
  

handleScroll();

dugmeUFuteru = document.getElementById('sabmit')
dugmeUFuteru.addEventListener('click', mail)

dugmeZaSlanje = document.querySelector('.sabmit')
dugmeZaSlanje.addEventListener('click', mail)

function mail(){
    window.open('mailto:ahv@beotel.net?subject=Poruka za AHV')
}

drugiMejl = document.getElementById('drugiMejl')
drugiMejl.addEventListener('click', drugimail)

function drugimail(){
  window.open('mailto:ahvbowling@gmail.com?subject=Poruka za AHV')
}