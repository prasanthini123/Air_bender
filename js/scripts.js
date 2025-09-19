// goals
  
const buttonss = document.querySelectorAll('.filter-btns button');
    const cardss = document.querySelectorAll('.cards .card');

    buttonss.forEach(btn => {
      btn.addEventListener('click', () => {
        buttonss.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const target = btn.getAttribute('data-target');
        cardss.forEach(card => {
          card.classList.remove('active');
          if(card.id === target) card.classList.add('active');
        });
      });
    });


// happy client
$('.testimonial_owlCarousel').owlCarousel({
    loop:true,
    margin:10,
    dots:false,
    nav:true,
    autoplay:false,   
    smartSpeed: 3000, 
    autoplayTimeout:4000,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:1
        },
        1000:{
            items:1
        }
    }
})

// footer topscroll

document.getElementById("scrollTopBtn").addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/********************about section************/

// video

const playBtn = document.getElementById("playBtn");
  const videoPopup = document.getElementById("videoPopup");
  const videoFrame = document.getElementById("videoFrame");
  const closePopup = document.getElementById("closePopup");

  // Open popup
  playBtn.addEventListener("click", () => {
    videoPopup.style.display = "flex";
    videoFrame.src = "https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1"; 
  });

  // Close popup with X button
  closePopup.addEventListener("click", () => {
    videoPopup.style.display = "none";
    videoFrame.src = "";
  });

  // Close popup when clicking outside video
  videoPopup.addEventListener("click", (e) => {
    if (e.target === videoPopup) {
      videoPopup.style.display = "none";
      videoFrame.src = "";
    }
  });

  // service

   