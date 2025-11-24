

const color = document.querySelectorAll(".color")
const img = document.querySelector("main>img")

color.forEach((item,index)=>{
  item.addEventListener("click",(e)=>{
     
    if(item.classList.contains("yellow")){
      img.setAttribute("src","./assets/yellow.png")
    }
    else if(item.classList.contains("cyan")){
        img.setAttribute("src","./assets/cyan.png")
    }
    else if(item.classList.contains("orange")){
      img.setAttribute("src","./assets/orange.png")
    }
    else if(item.classList.contains("black")){
      img.setAttribute("src","./assets/black.png")
    }

  })
})


const arrow = document.querySelector("#arrow")
const section_3_left = document.querySelector("#section-3-left");
section_3_left.addEventListener("mouseenter",(e)=>{
  arrow.style.left = "40%";
  arrow.style.opacity = 1;
})
section_3_left.addEventListener("mouseleave",(e)=>{
  arrow.style.left = "-10%";
     arrow.style.opacity = 0;
})




const section_3_love_button = document.querySelector("#section-3-love>button");
const btn_arrow = document.querySelector(".btn-arrow");
section_3_love_button.addEventListener("mouseenter",(e)=>{
  btn_arrow.style.rotate = "180deg"
})
section_3_love_button.addEventListener("mouseleave",(e)=>{
    btn_arrow.style.rotate = "0deg"
})





const love = document.querySelector("#love");
const heart = document.querySelector(".heart");

love.addEventListener("dblclick", () => {
  heart.style.transform = "translate(-50%, -50%) scale(1)";
  heart.style.opacity = 0.6;

  setTimeout(() => {
    heart.style.opacity = 0;
  }, 1500);
  
  setTimeout(() => {
    heart.style.transform = "translate(-50%, -50%) scale(0)";
  }, 1700);
});
