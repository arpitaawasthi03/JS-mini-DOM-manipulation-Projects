let btn = document.getElementById("btn");
let tag = document.querySelector("#tag");

var check = 0;

btn.addEventListener("click", function () {
  if (check === 0) {
    tag.textContent = "Mitr ❤️";
    tag.style.color = "hotpink";
    btn.innerHTML = "Remove Friend";
    btn.style.backgroundColor = "grey";
    btn.style.color = "black";
    check = 1;
  }else{
    tag.textContent = "Stranger";
    tag.style.color = "red";
    btn.innerHTML = "Add Friend";
    btn.style.backgroundColor = "palevioletred";
    btn.style.color = "white";
    check = 0;
  }

});
