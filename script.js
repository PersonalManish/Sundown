

// const scroll = new LocomotiveScroll({
//     el: document.querySelector('#main'),
//     smooth: true
// });

var elemC = document.querySelector("#elem-container");
var fix = document.querySelector("#fixed-image")
elemC.addEventListener("mouseenter",function(){
    fix.style.display = "block"

})
elemC.addEventListener("mouseleave",function(){
    fix.style.display = "none"

})


var elems = document.querySelectorAll(".elem")
elems.forEach(function(e){
    e.addEventListener("mouseenter",function(){
        var image = e.getAttribute("data-image")
        console.log(image)
        fix.style.backgroundImage = `url(${image})`
    })
})


const contentMap = {
  "Design": "This is the Design description. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Focus on aesthetics and user experience.",
  "Project": "This is the Project description. Strategic planning, resource management, and setting milestones happen here.",
  "Execution": "This is the Execution description. Bringing the designs and plans to life with high-quality development and deployment."
};

const headings = document.querySelectorAll('.tab-btn');
const paragraph = document.getElementById('change');
const imgge = document.querySelector('#imgge')

headings.forEach(heading => {
  heading.addEventListener('click', () => {
    
    // 1. RESET: Remove the active styles from ALL headings first
    headings.forEach(h => {
      h.style.color = "";        // Resets to original CSS color
      h.style.marginLeft = "";   // Resets to original CSS margin
      h.style.fontSize = "";     // Resets to original CSS font size
    });

    const headingText = heading.textContent.trim();
    
    if (contentMap[headingText]) {
      paragraph.textContent = contentMap[headingText];
    }
        
    // 2. APPLY: Add active styles to the currently clicked heading
    heading.style.color = "white";
    heading.style.marginLeft = "-22px";
    heading.style.fontSize = "7.6vw";
  });
});

// 3. INITIALIZE: Automatically click the first heading ("Design") on page load
if (headings.length > 0) {
  headings[0].click();
}





    function swipwerAnimation(){
     var swiper = new Swiper(".mySwiper", {
      slidesPerView: "auto",
      centeredSlides: true,
      spaceBetween: 100,
      pagination: {
      
        clickable: true,
      },
    });
    }


    swipwerAnimation()


    var menu = document.querySelector('.nav h3')
    var full = document.querySelector("#fullser")
    var navimg = document.querySelector(".nav img")
    var flag =0
    menu.addEventListener("click",function(){
      if (flag == 0){
           full.style.top = "0"
           navimg.style.opacity = "0"
          flag=1
      }
      else{
           full.style.top = "-100%"
           navimg.style.opacity = "1"
            flag=0
      }
   
    })



    