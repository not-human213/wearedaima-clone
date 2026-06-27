gsap.registerPlugin(ScrollTrigger);

console.log

let tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".page1",
        start: "top top",
        end: "+=700",
        pin:true,
        markers: true,
    }       
})







let t2 = gsap.timeline({
    scrollTrigger: {
        trigger: "body",
        start: "30% top",
    }       
})

t2.to("header",{
    y: -100,
});


window.addEventListener("scroll", () => {
    let currentScroll = window.pageYOffset;
    if (currentScroll > 1) {
        if (currentScroll > lastscroll) {
            gsap.to("header", {y: -100});
        } else if(lastscroll - currentScroll > 3) {
            gsap.to("header", {y: 0});
        }
    }
    else{
        gsap.to("header", {y: 0});
    }
    lastscroll = currentScroll;
});
