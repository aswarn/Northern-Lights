const green=document.getElementById("green");
const exp=document.getElementById("exp");
const quiz=document.getElementById("quiz");
const cherry_div=document.getElementById("intro");
const head=document.getElementById("heading");

let grey=document.createElement("img");
let canvas=document.createElement("canvas");
grey.id="grey"
grey.src="grey-lights.png"
// let cir=canvas.getContext("2d");
// ctx.beginPath();
// ctx.arc(95, 50, 40, 0, 2 * Math.PI);
// ctx.stroke();
// head.append(ctx);
green.addEventListener("click",()=>{
  exp.append(grey);
});

let correct_option=document.getElementById("correct-option");
let heart=document.createElement("img");
heart.id="heart"
heart.src="heart.png"
let info=document.createElement("div");
info.innerText="48.23% of Couples\ntravelled to visit the\n Northern Lights in 2023";
info.id="info"
correct_option.addEventListener("click",()=>{
  
  quiz.append(heart);
  quiz.append(info);
  heart.addEventListener("animationend", () => {
    heart.remove();
  });
  
});



