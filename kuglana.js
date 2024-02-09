


// Function to check if an element is in viewport
function isInViewport(element) {
    var rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }


  // Function to handle scroll event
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

  // Attach scroll event listener
  window.addEventListener('scroll', handleScroll);
  
  // Initial check for elements in viewport on page load

handleScroll();

dugmeZaSlanje = document.querySelector('.sabmit')
dugmeZaSlanje.addEventListener('click', mail)

function mail(){
    window.open('mailto:velickovicaleksa555@gmail.com?subject=Poruka za AHV')
}