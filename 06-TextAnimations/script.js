const h1 = document.querySelector("h1")
var h1Text = h1.textContent;

var splittedText = h1Text.split("")

var combined = ""
splittedText.forEach((a)=>{
    combined += `<span>${a}</span>`
})

h1.innerHTML = combined

gsap.from("h1 span",{
    y:100,
    stagger:-0.5,
    scale:1.5,
    opacity:0,
    delay:1,
    duration:1
})