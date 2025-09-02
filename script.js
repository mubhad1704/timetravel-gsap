
var menu = document.querySelector("nav i")
var cross = document.querySelector(".full i")

var tl = gsap.timeline()

tl.to(".full", {
    right: 0,
    duration: 0.5,

})
tl.from(".full h4", {
    opacity: 0,
    x: 100,
    stagger: 0.2,
    duration: 0.5,
})
tl.from(".full i", {
    opacity: 0,

})

tl.pause()

menu.addEventListener("click", function () {
    tl.play()
})
cross.addEventListener("click", function () {
    tl.reverse()
})

var tl1 = gsap.timeline()

tl1.from(".main", {
    y: -40,
    opacity: 0,
    duration: 1,
    delay: 0.5,
})




tl1.from(".text h2", {
    opacity: 0,
    y: 55,
    duration: 0.7,
})
tl1.from(".text h3", {
    duration: 3,
    opacity: 0,
    y: 5,
    duration: 0.7,
    repeat: -1,
    yoyo: true,
    scrub: true
})
gsap.from(".light", {
    opacity: 0,
    duration: 1,
    delay: 1,
    ease: "power.out",
    repeat: -1,
})
gsap.from(".ri1", {

    rotate: 360,
    duration: 4,
    delay: 1,
    ease: "none",
    repeat: -1,
})

var tl2 = gsap.timeline()

tl2.from(".overlay h1", {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".overlay h1",
        scroller: "body",
        // markers:true,
        start: "top 80%",
        end: "top 50%",
        scrub: 2,
    }
})

tl2.from(".overlay h2", {
    delay: 1,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".overlay h2",
        scroller: "body",
        // markers:true,
        start: "top 80%",
        end: "top 60%",
        scrub: 4,
    }
})

tl2.from(".para", {
    x: -50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".overlay h1",
        scroller: "body",
        // markers:true,
        start: "top 50%",
        end: "top 30%",
        scrub: 2,
    }
}, "tog")

tl2.from(".images img", {
    x: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".images img",
        scroller: "body",
        //  markers:true,
        start: "top 70%",
        end: "top 30%",
        scrub: 2,
    }
}, "tog")

tl2.from(".overlay p", {

    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".overlay h1",
        scroller: "body",
        // markers:true,
        start: "top 20%",
        end: "top 10%",
        scrub: 2,
    }
})

var tl3 = gsap.timeline()
tl3.from(".heading h1", {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".heading h1",
        scroller: "body",
        // markers:true,
        start: "top 80%",
        end: "top 60%",
        scrub: 4,
    }
})
tl3.from(".paragraph", {
    x: -50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: "#page3",
        scroller: "body",
        // markers:true,
        start: "top 40%",
        end: "top 20%",
        scrub: 2,
    }
}, "toge")

tl3.from(".imag img", {
    x: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: "#page3",
        scroller: "body",
        //  markers:true,
        start: "top 40%",
        end: "top 20%",
        scrub: 2,
    }
}, "toge")


tl3.from(".paragraph p", {

    opacity: 0,
    duration: 2,
    scrollTrigger: {
        trigger: "#page3",
        scroller: "body",
        // markers:true,
        start: "top 15%",
        end: "top 10%",
        scrub: 2,
    }
})



var tl4 = gsap.timeline()

tl4.from(".topic h1", {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".topic h1",
        scroller: "body",
        // markers:true,
        start: "top 80%",
        end: "top 50%",
        scrub: 2,
    }
})
tl4.from(".topic h2", {

    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".topic h2",
        scroller: "body",
        // markers:true,
        start: "top 50%",
        end: "top 20%",
        scrub: 2,
    }
})


tl4.from(".parag", {
    x: -50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".parag",
        scroller: "body",
        // markers:true,
        start: "top 50%",
        end: "top 30%",
        scrub: 2,
    }
}, "toget")

tl4.from(".ims img", {
    x: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".ims img",
        scroller: "body",
        //  markers:true,
        start: "top 70%",
        end: "top 30%",
        scrub: 2,
    }
}, "tog")

tl4.from(".topic p", {

    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".topic p",
        scroller: "body",
        // markers:true,
        start: "top 20%",
        end: "top 10%",
        scrub: 2,
    }
})

// page5

window.addEventListener("wheel", function (dets) {
    if (dets.deltaY > 0) {
        gsap.to(".texter h1", {
            transform: "translate(-350%)",
            ease: "none",
            repeat: -1,
            duration: 4,
            scrub: 2,
        })


    }
    else {
        gsap.to(".texter h1", {
            transform: "translate(0%)",
            ease: "none",
            repeat: -1,
            duration: 4,
            scrub: 2,
        })

    }
}
)

var paraClone = document.querySelector(".short-para-clone p")

var para = document.querySelector(".short-para-clone")

gsap.from(paraClone, {
    y: 3,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: paraClone,
        scroller: "body",
        start: "top 60%",
        end: "top 40%",
        // markers:true,
        scrub: 1,
    }
})


gsap.from(para, {
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: para,
        scroller: "body",
        start: "top 60%",
        end: "top 40%",
        // markers:true,
        scrub: 1,
    }
})

// Space Age Animations
const future = document.querySelector("#future");
const cursor = document.querySelector("#future-cursor");

// follow only while active
future.addEventListener("pointermove", (e) => {
    if (!cursor.classList.contains("is-active")) return;
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
});

// turn on when entering the section
future.addEventListener("pointerenter", () => {
    cursor.classList.add("is-active");
});

// turn off when leaving the section
future.addEventListener("pointerleave", () => {
    cursor.classList.remove("is-active");
});

gsap.to(".rocket", {
    y: "-120vh",
    opacity: 1,
    duration: 3,
    scrollTrigger: {
        trigger: "#future",
        start: "top center",
        end: "top top",
        scrub: 2
    }
});

gsap.to(".astronaut", {
    x: -150,
    opacity: 1,
    duration: 3,
    scrollTrigger: {
        trigger: "#future",
        start: "top center",
        end: "top top",
        scrub: 2
    }
});

gsap.to(".earth", {
    opacity: 1,
    duration: 2,
    scrollTrigger: {
        trigger: "#future",
        start: "top bottom",
        scrub: true
    }
});

// Cyberpunk Animations
gsap.to(".city", {
    opacity: 1,
    duration: 2,
    scrollTrigger: {
        trigger: "#future",
        start: "top 30% center",
        scrub: true,
        // markers:true
    }
});

// gsap.to(".flyingcar", {
//   x: "120vw",
//   opacity: 1,
//   duration: 1,
//   repeat: -1,
//   yoyo: true,
//   ease: "power1.inOut",
//   scrollTrigger: {
//     trigger: "#future",
//     start: "center center",
//     scrub: true
//   }
// });

gsap.to(".neon", {
    opacity: 1,
    duration: 2,
    repeat: -1,
    yoyo: true,
    scrollTrigger: {
        trigger: "#future",
        start: "center bottom",
        scrub: true
    }
});

// Intergalactic Animations
gsap.to(".spaceship", {
    x: "140vw",
    opacity: 1,
    duration: 5,
    scrollTrigger: {
        trigger: "#future",
        start: "bottom center",
        scrub: true
    }
});

gsap.to(".aliencity", {
    opacity: 1,
    duration: 2,
    scrollTrigger: {
        trigger: "#future",
        start: "center center",
        scrub: true
    }
});

gsap.to(".wormhole", {
    width: 500,
    height: 500,
    opacity: 1,
    duration: 4,
    scrollTrigger: {
        trigger: "#future",
        start: "bottom center",
        end: "bottom top",
        scrub: true
    }
});

gsap.to(".future-dot", {
    scale: 1.5,
    opacity: 0.4,
    duration: 1.5,
    repeat: -1,
    yoyo: true
});

// Gentle floating + rotation for Earth
gsap.to(".earth", {
    y: -20,
    rotation: 15,
    duration: 6,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
});


// end

gsap.registerPlugin(ScrollToPlugin);
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}


document.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('restartBtn');
    if (!btn) {
        console.warn('restartBtn not found in DOM');
        return;
    }

    btn.addEventListener('click', function (e) {
        console.log('Restart button clicked — scrolling to top');

        // Simple native scroll
        window.scrollTo({ top: 0, behavior: 'smooth' });


        gsap.to(window, { duration: 1, scrollTo: { y: 0, autoKill: true } });
    });
});


var futHead = document.querySelector(".scene h1")
var futpara = document.querySelector(".scene p")

gsap.from(".scene h1", {
    opacity: 0,
    scrollTrigger: {
        trigger: ".scene h1",
        scroller: "body",
        // markers:true,
        start: "top 90%",
        end: "top 70%",
        scrub: true
    }
})
gsap.from(".scene p", {
    opacity: 0,
    scrollTrigger: {
        trigger: ".scene p",
        scroller: "body",
        // markers:true,
        start: "top 90%",
        end: "top 70%",
        scrub: true
    }
})
gsap.from(".end-subtitle", {
    opacity: 0,
    y: 10,
    scrollTrigger: {
        trigger: ".end-subtitle",
        scroller: "body",
        // markers:true,
        start: "top 90%",
        end: "top 70%",
        scrub: true
    }
})
gsap.from(".end-title", {
    opacity: 0,
    y: 20,
    scrollTrigger: {
        trigger: ".end-title",
        scroller: "body",
        // markers:true,
        start: "top 90%",
        end: "top 70%",
        scrub: true
    }
})
gsap.from("#restartBtn", {
    opacity: 0,

    // y:10,
    scrollTrigger: {
        trigger: "#restartBtn",
        scroller: "body",
        // markers:true,
        start: "top 90%",
        end: "top 80%",
        scrub: true
    }
})
