/* ==========================================
   PREMIUM JAVASCRIPT
   Birthday Website - Ali 💙
========================================== */

// Gift Button

const giftBtn = document.getElementById("giftBtn");

giftBtn.addEventListener("click", () => {

alert("🎁 Happy Birthday Ali! 💙🦋");

document.querySelector(".flipbook-section")
.scrollIntoView({
behavior:"smooth"
});

confettiBlast();

});


// Floating Hearts

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="💙";

heart.className="floating-heart";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*25)+"px";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},7000);

}

setInterval(createHeart,350);


// CSS For Hearts

const style=document.createElement("style");

style.innerHTML=`

.floating-heart{

position:fixed;

bottom:-50px;

z-index:999;

animation:floatHeart 7s linear forwards;

pointer-events:none;

}

@keyframes floatHeart{

0%{

transform:translateY(0) rotate(0deg);

opacity:1;

}

100%{

transform:translateY(-120vh) rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style);


// Confetti

function confettiBlast(){

for(let i=0;i<120;i++){

let c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.animationDuration=(2+Math.random()*2)+"s";

c.style.background=
["#00c3ff","#87e8ff","#ffffff","#6dd5ff","#33bfff"]
[Math.floor(Math.random()*5)];

document.body.appendChild(c);

setTimeout(()=>{
c.remove();
},4000);

}

}


// Confetti CSS

const confettiStyle=document.createElement("style");

confettiStyle.innerHTML=`

.confetti{

position:fixed;

top:-20px;

width:10px;

height:10px;

border-radius:2px;

animation:fall linear forwards;

z-index:999;

}

@keyframes fall{

0%{

transform:translateY(-20px) rotate(0deg);

opacity:1;

}

100%{

transform:translateY(110vh) rotate(720deg);

opacity:0;

}

}

`;

document.head.appendChild(confettiStyle);


// Music Auto Play (browser may block)

const music=document.getElementById("music");

giftBtn.addEventListener("click",()=>{

music.play().catch(()=>{});

});


// Page Animation

const pages=document.querySelectorAll(".page");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

pages.forEach(page=>{

page.style.opacity="0";

page.style.transform="translateY(60px)";

page.style.transition=".8s";

observer.observe(page);

});


// Letter Animation

const letter=document.querySelector(".letter");

const observer2=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

letter.style.opacity="1";

letter.style.transform="scale(1)";

}

});

});

letter.style.opacity="0";

letter.style.transform="scale(.8)";

letter.style.transition="1s";

observer2.observe(letter);


// Ending Glow

setInterval(()=>{

document.querySelector(".end-design").animate([

{transform:"scale(1)"},

{transform:"scale(1.08)"},

{transform:"scale(1)"}

],{

duration:2000

});

},2000);

console.log("Happy Birthday Ali 💙");
