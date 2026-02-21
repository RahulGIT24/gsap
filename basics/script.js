gsap.to("#box", {
  x: 200,
  duration: 10, // in seconds
  delay: 2, // in seconds
  rotate:360
});

gsap.from("#box1", {
  x: 100,
  duration: 3, // in seconds
  delay: 2, // in seconds
  backgroundColor:"yellow",
  borderRadius:"50%",
  scale:0.5
});

gsap.from("h1",{
    opacity:0,
    duration:1,
    delay:1,
    y:20,
    stagger:0.3
})

// gsap.to("#box2",{
//     x:500,
//     rotate:360,
//     duration:1.5,
//     delay:1
// })
// gsap.to("#box3",{
//     x:500,
//     duration:1.5,
//     delay:2.5
// })
// gsap.to('#box4',{
//     x:500,
//     scale:0.5,
//     borderRadius:"50%",
//     duration:1.5,
//     delay:4
// })

var tl = gsap.timeline()
tl.to("#box2",{
    x:800,
    rotate:360,
    duration:1.5,
    delay:1
})
tl.to("#box3",{
    x:800,
    duration:1.5,
})
tl.to("#box4",{
    x:800,
    scale:0.5,
    borderRadius:"50%",
    duration:1.5,
})