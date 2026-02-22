var timeline = gsap.timeline()

timeline.to("#full",{
    right:0,
    duration:0.8
})

timeline.from("#full h4",{
    x:150,
    duration:0.7,
    stagger:0.5,
    opacity:0
})

timeline.from("#full button",{
    opacity:0
})

timeline.pause();

var menu = document.querySelector("#nav button")
var cross = document.querySelector("#cross")

menu.addEventListener("click",()=>{
    timeline.play();
})

cross.addEventListener("click",()=>{
    timeline.reverse();
})
