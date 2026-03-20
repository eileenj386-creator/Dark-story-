let pages = document.querySelectorAll(".page");
let current = 0;

function show(i){
  pages.forEach(p=>{
    p.classList.remove("active");
    let text = p.querySelector(".text");
    text.style.animation = "none";
    text.offsetHeight;
    text.style.animation = "";
  });

  pages[i].classList.add("active");
}

function next(){
  if(current < pages.length-1){
    current++;
    show(current);
  }
}

function prev(){
  if(current > 0){
    current--;
    show(current);
  }
}
