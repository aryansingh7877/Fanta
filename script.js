var tl1= gsap.timeline({scrollTrigger:{
    trigger:".slide-2",
    start:"0% 95%",
    end:"50% 50%",
    scrub:true,
    // markers:true
}})
window.addEventListener("DOMContentLoaded", () => {
  gsap.from(".img-fanta", { y: -100, opacity: 0, duration: 2 });
},"b");
window.addEventListener("DOMContentLoaded", () => {
  gsap.from(".Fanta-text", {
    x: -1800,
    opacity: 0,
    duration: 3,
    ease: "power2.out"
  });
});


tl1.to(".img-fanta",{
    top:"133%",
    left:"-5%",
    duration:5
},"a")

tl1.to(".orange2",{
    top:"133%",
    left:"0%",
    duration:5
},"a")

tl1.to(".orange-2",{
    top:"170%",
    left:"60%",
    duration:5
},"a")
tl1.to(".leaf",{
    top:"113%",
    left:"65%",
    rotate:"130deg",
    duration:5
},"a")
tl1.to(".leaf-2",{
    top:"113%",
    left:"15%",
    rotate:"-130deg",
    duration:5
},"a")
// gsap.from(".Fanta-text", {
//   x: -1800,         
//   opacity: 0,      
//   duration: 3,
//   ease: "power2.out"
// },"b");

var tl2=gsap.timeline({scrollTrigger:{
    trigger:".slide-3",
    start:"0% 95%",
    end:"50% 50%",
    scrub:true,
    // markers:true
}})

tl2.from(".lemon1",{
    rotate: "-90deg",
    left: "-100%",
    top: "110%"
}, 'ca')
tl2.from(".coca",{
    rotate: "-90deg",
    top: "110%",
    left: "-100%",
}, 'ca')

tl2.from(".lemon2",{
    rotate: "90deg",
    left: "100%",
    top: "110%"
}, 'ca')
tl2.from(".pepsi",{
    rotate: "90deg",
    top: "110%",
    left: "100%",
}, 'ca')

tl2.to("lemon3",{
    width:"18%",
    left: "42%",
    top: "204%"
}, 'ca')
tl2.to(".img-fanta",{
    width:"34%",
    height:"48%",
    top: "225%",
    left: "33%",
}, 'ca')
