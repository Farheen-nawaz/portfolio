
gsap.from("#about .left-container h1,#about .left-container  h3", {
  y: -100, 
  opacity: 0,
  duration: 3,
  // repeat:-1,
//   delay: 1.5,        // after main text appears
  // ease: "linear"
})
gsap.from(".right-container img ",{
   y: -100, 
  opacity: 0,
  duration: 3,
})
gsap.from("#about .left-container",{
  x:-100,
  opacity:0,
  duration:3
})

gsap.from(".project-item img",{
   x:-100,
   opacity:0,
   duration:3.5,
   delay:.5
})
// gsap.from(" h2",{
//   y:-100,
//   opacity:0,
//   duration:3
// })
var menu = document.querySelector("#nav i")
var cross = document.querySelector("#full i")


var tl =  gsap.timeline()
tl.to("#full",{
    right:0,
    duration:0.4

})
tl.from("#full h4",{
    x:100,
    duration:0.4,
    stagger:0.2,
    opacity:0
})
 tl.from("#full i",{
    opacity:0
 })

tl.pause()
menu.addEventListener("click",function(){
    tl.play()
})

cross.addEventListener("click",function(){
    tl.reverse()
})