// <!-- video -->


  
  const videoModal = document.getElementById('videoModal');
  const myVideo = document.getElementById('myVideo');

  videoModal.addEventListener('show.bs.modal', function () {
    myVideo.play();
  });

  videoModal.addEventListener('hidden.bs.modal', function () {
    myVideo.pause();
    myVideo.currentTime = 0; 
  });


// <!-- Counter Animation -->

const counters = document.querySelectorAll('.counter-number');
let started = false;

function startCounter() {
const section = document.querySelector('.counter-section');
const sectionTop = section.offsetTop;
const sectionHeight = section.offsetHeight;

if (!started && window.scrollY + window.innerHeight > sectionTop + sectionHeight / 4) {
  counters.forEach(counter => {
    let target = +counter.getAttribute('data-target');
    let count = 0;

    let updateCounter = setInterval(() => {
      if (count < target) {
        count++;
        counter.textContent = count + "+";
      } else {
        clearInterval(updateCounter);
      }
    }, 40);
  });
  started = true;
}
}

window.addEventListener('scroll', startCounter);


// <!-- skills -->

// Animate bars when visible
function animateBars() {
  document.querySelectorAll(".progress-fill").forEach(bar => {
    let percent = bar.getAttribute("data-percent");
    bar.style.width = percent + "%";
  });
}

function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom >= 0;
}

let animated = false;
window.addEventListener("scroll", () => {
  const section = document.querySelector(".skills-bars");
  if (!animated && isInViewport(section)) {
    animateBars();
    animated = true;
  }
});

// <!-- footer -->

document.getElementById("scrollTopBtn").addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/********************************
 * service
*********************************/


  
