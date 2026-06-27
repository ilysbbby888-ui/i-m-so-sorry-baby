const yesBtn=document.getElementById("yesBtn");
const noBtn=document.getElementById("noBtn");
const popup=document.getElementById("popup");

let yesScale=1;
let noScale=1;

noBtn.addEventListener("click",()=>{

yesScale+=0.2;
noScale-=0.1;

if(noScale<=0.2){
noBtn.style.display="none";
}

yesBtn.style.transform=`scale(${yesScale})`;
noBtn.style.transform=`scale(${noScale})`;

});

yesBtn.addEventListener("click",()=>{

popup.classList.add("active");

for(let i=0;i<20;i++){

const heart=document.createElement("div");

heart.className="heart";
heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";
heart.style.top="80vh";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},2000);

}

setTimeout(()=>{
popup.classList.remove("active");
},5000);

});
