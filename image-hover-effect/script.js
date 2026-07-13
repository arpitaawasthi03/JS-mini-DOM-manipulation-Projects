// var elem1 = document.querySelector("#elem1");
// var elemImg1 = document.querySelector("#img1");

// elem1.addEventListener("mousemove", (dets)=>{
//     elemImg1.style.left = dets.x + "px"
//     elemImg1.style.top = dets.y + "px"
// })

// elem1.addEventListener("mouseenter", (dets)=>{
//     elemImg1.style.opacity = 1;
// })
// elem1.addEventListener("mouseleave", (dets)=>{
//     elemImg1.style.opacity = 0;
// })

// var elem2 = document.querySelector("#elem2");
// var elemImg2 = document.querySelector("#img2");

// elem2.addEventListener("mousemove", (dets)=>{
//     elemImg2.style.left = dets.x + "px"
//     elemImg2.style.top = dets.y + "px"
// })


var elem = document.querySelectorAll(".elem");

elem.forEach((val) => {

  val.addEventListener("mousemove", (dets) => {
    val.childNodes[3].style.left = dets.offsetX + "px";
    val.childNodes[3].style.top = dets.offsetY + "px";
  });

  val.addEventListener("mouseenter", (dets) => {
    val.childNodes[3].style.opacity = 1;
  });

  val.addEventListener("mouseleave", (dets) => {
    val.childNodes[3].style.opacity = 0;
  });

});
