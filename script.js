// MOBILE MENU
function toggleMenu() {
  document.getElementById("nav").classList.toggle("active");
}

// SMOOTH SCROLL
document.querySelectorAll("nav a, .btn").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    window.scrollTo({
      top: target.offsetTop - 60,
      behavior: "smooth"
    });

    document.getElementById("nav").classList.remove("active");
  });
});

// SCROLL ANIMATION
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    if (sec.getBoundingClientRect().top < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});

const numbers = document.querySelectorAll(".stat-box h2");

numbers.forEach(num => {
  let target = parseInt(num.innerText);
  let count = 0;

  let interval = setInterval(() => {
    count += Math.ceil(target / 50);
    if (count >= target) {
      num.innerText = target + "+";
      clearInterval(interval);
    } else {
      num.innerText = count;
    }
  }, 30);
});

// ==========================
// COURSE SEARCH
// ==========================

const search = document.getElementById("courseSearch");
const cards = document.querySelectorAll(".course-card");

search.addEventListener("keyup", () => {

    let value = search.value.toLowerCase();

    cards.forEach(card => {

        let text = card.textContent.toLowerCase();

        if(text.includes(value)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

});


// ==========================
// COURSE FILTER
// ==========================

const filters =
document.querySelectorAll(".filter-btn");

filters.forEach(btn => {

    btn.addEventListener("click", () => {

        filters.forEach(button =>
            button.classList.remove("active"));

        btn.classList.add("active");

        const filter =
        btn.dataset.filter;

        cards.forEach(card => {

            if(
                filter === "all" ||
                card.classList.contains(filter)
            ){
                card.style.display = "block";
            }
            else{
                card.style.display = "none";
            }

        });

    });

});


// ==========================
// COURSE MODAL DATA
// ==========================

const courseData = {

cse: `
Computer Science Engineering focuses on:

• Software Development
• Full Stack Web Development
• Artificial Intelligence
• Cloud Computing
• Data Science

Career Opportunities:
Software Engineer, AI Engineer, Data Analyst, Full Stack Developer.
`,

ece: `
Electronics & Communication Engineering focuses on:

• Embedded Systems
• VLSI Design
• IoT Technologies
• Communication Systems
• Signal Processing

Career Opportunities:
Electronics Engineer, IoT Developer, Network Engineer.
`,

aids: `
Artificial Intelligence & Data Science focuses on:

• Machine Learning
• Deep Learning
• Data Analytics
• Neural Networks
• Big Data Technologies

Career Opportunities:
AI Engineer, Data Scientist, ML Engineer, Business Analyst.
`,

cyber: `
Cyber Security focuses on:

• Ethical Hacking
• Network Security
• Digital Forensics
• Information Security
• Penetration Testing

Career Opportunities:
Cyber Security Analyst, Ethical Hacker, Security Consultant.
`

};


// ==========================
// MODAL OPEN
// ==========================

const modal =
document.getElementById("courseModal");

const title =
document.getElementById("modalTitle");

const text =
document.getElementById("modalText");

const detailButtons =
document.querySelectorAll(".details-btn");

detailButtons.forEach(btn => {

    btn.addEventListener("click", () => {

        const course =
        btn.dataset.course;

        const courseTitle =
        btn.closest(".course-card")
        .querySelector("h3")
        .innerText;

        title.innerText = courseTitle;

        text.innerText =
        courseData[course];

        modal.style.display = "flex";

        document.body.style.overflow =
        "hidden";

    });

});


// ==========================
// MODAL CLOSE
// ==========================

const closeModal =
document.getElementById("closeModal");

closeModal.addEventListener("click", () => {

    modal.style.display = "none";

    document.body.style.overflow =
    "auto";

});

window.addEventListener("click", (e) => {

    if(e.target === modal){

        modal.style.display = "none";

        document.body.style.overflow =
        "auto";

    }

});


// ==========================
// COURSE CARD ANIMATION
// ==========================

const observer = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform =
"translateY(0)";

}

});

},
{
threshold:0.2
}

);

cards.forEach(card => {

card.style.opacity = "0";
card.style.transform =
"translateY(50px)";
card.style.transition =
"0.6s ease";

observer.observe(card);

});


// ==========================
// APPLY NOW BUTTON
// ==========================

const applyBtns =
document.querySelectorAll(".apply-btn");

applyBtns.forEach(btn => {

btn.addEventListener("click", () => {

console.log(
"Student clicked Apply Now"
);

});

});
// ==========================
// FACILITY CARD ANIMATION
// ==========================

const facilityCards =
document.querySelectorAll(".facility-card");

const facilityObserver =
new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

facilityCards.forEach(card => {

    facilityObserver.observe(card);

});

// ==========================
// COUNTER ANIMATION
// ==========================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = Math.ceil(target / 100);

        if(current < target){

            counter.innerText =
            Math.min(current + increment, target);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});

// ==========================
// START COUNTERS WHEN STATS
// ARE VISIBLE
// ==========================

const statsSection =
document.querySelector(".facility-stats");

if(statsSection){

    const statsObserver =
    new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                startCounters();

            }

        });

    },{
        threshold:0.3
    });

    statsObserver.observe(statsSection);

}


// ==========================
// CARD HOVER EFFECT
// ==========================

facilityCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
        "translateY(-12px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "";

    });

});


// ==========================
// CONSOLE MESSAGE
// ==========================

console.log(
"Facilities Section Loaded Successfully ✅"
);
// ==========================
// ADMISSION FORM
// ==========================

const form = document.getElementById("admissionForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e){

  e.preventDefault();

  successMessage.innerHTML =
  "✅ Application submitted successfully! Our admissions team will contact you soon.";

  form.reset();

});

// ==========================
// PROCESS CARD ANIMATION
// ==========================

const processCards =
document.querySelectorAll(".process-card");

const revealCards = () => {

  processCards.forEach(card => {

    const top =
    card.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }

  });

};

processCards.forEach(card => {

  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "0.6s";

});

window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);

// ==========================
// FILTER GALLERY
// ==========================

const filterBtns =
document.querySelectorAll(".filter-btn");

const galleryItems =
document.querySelectorAll(".gallery-item");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(b =>
            b.classList.remove("active"));

        btn.classList.add("active");

        const filter =
        btn.dataset.filter;

        galleryItems.forEach(item => {

            if(filter === "all"){

                item.style.display = "block";

            }else if(
                item.classList.contains(filter)
            ){

                item.style.display = "block";

            }else{

                item.style.display = "none";

            }

        });

    });

});


// ==========================
// LIGHTBOX
// ==========================

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightboxImg");

const closeLightbox =
document.getElementById("closeLightbox");

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const img =
        item.querySelector("img");

        lightbox.style.display = "flex";

        lightboxImg.src = img.src;

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.style.display = "none";

    }

});

// CONTACT FORM

const contactForm =
document.getElementById("contactForm");

const successMsg =
document.getElementById("successMsg");

contactForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    successMsg.innerHTML =
    "✅ Message sent successfully! We will contact you soon.";

    contactForm.reset();

});


// SCROLL ANIMATION

const cards =
document.querySelectorAll(
".info-card,.contact-form-box"
);

const observer =
new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform=
"translateY(0)";

}

});

},{threshold:0.2});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform=
"translateY(40px)";
card.style.transition=
"0.6s ease";

observer.observe(card);

});