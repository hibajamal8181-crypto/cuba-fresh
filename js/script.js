// ======================================
// CUBA FRESH WEBSITE
// script.js
// ======================================

// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "#111";
        navbar.style.padding = "12px 8%";

    }

    else {

        navbar.style.background = "rgba(0,0,0,.45)";
        navbar.style.padding = "16px 8%";

    }

});

// ===============================
// SMOOTH ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===============================
// SCROLL REVEAL
// ===============================

const revealElements = document.querySelectorAll(

    ".about,.why-card,.product-card,.contact-container div"

);

function revealOnScroll() {

    revealElements.forEach(item => {

        const windowHeight = window.innerHeight;

        const revealTop = item.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        const rect = btn.getBoundingClientRect();

        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;

        btn.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

// ===============================
// HERO TEXT ANIMATION
// ===============================

window.addEventListener("load", () => {

    const hero = document.querySelector(".hero-content");

    hero.style.opacity = "1";
    hero.style.transform = "translateY(0)";

});

// ======================================
// IMAGE LIGHTBOX
// ======================================

const galleryImages = document.querySelectorAll(".gallery img, .product-details img");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeLightbox = document.querySelector(".close-lightbox");

galleryImages.forEach((image)=>{

    image.addEventListener("click",()=>{

        lightbox.classList.add("active");

        lightboxImg.src = image.src;

    });

});

closeLightbox.addEventListener("click",()=>{

    lightbox.classList.remove("active");

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.classList.remove("active");

    }

});

/* ==========================================
   PRODUCT GALLERY DATA
========================================== */

const galleries = {

    chicken: {
        title: "🐔 Chicken",
        sections: [
            {
                title: "Country Chicken",
                images: [
                    "images/chicken/country1.jpeg",
                    "images/chicken/country2.jpeg"
                ]
            },
            {
                title: "Kadaknath Black Chicken",
                images: [
                    "images/chicken/kadaknath1.jpeg",
                    "images/chicken/kadaknath2.jpeg"
                ]
            },
            {
                title: "Kaada Kozhi",
                images: [
                    "images/chicken/quail1.jpeg",
                    "images/chicken/quail2.jpeg"
                ]
            }
        ]
    },

    beef: {
        title: "🥩 Beef",
        sections: [
            {
                title: "Premium Fresh Beef",
                images: [
                    "images/beef/beef1.jpeg",
                    "images/beef/beef2.jpeg"
                ]
            }
        ]
    },

    mutton: {
        title: "🐑 Mutton",
        sections: [
            {
                title: "Premium Fresh Mutton",
                images: [
                    "images/mutton/mutton1.jpeg",
                    "images/mutton/mutton2.jpeg"
                ]
            }
        ]
    },

    duck: {
        title: "🦆 Duck",
        sections: [
            {
                title: "Naadan Kuttanadan Duck",
                images: [
                    "images/duck/naadan1.jpeg",
                    "images/duck/naadan2.jpeg"
                ]
            },
            {
                title: "Broiler Duck",
                images: [
                    "images/duck/broiler1.jpeg",
                    "images/duck/broiler2.jpeg"
                ]
            }
        ]
    },

    eggs: {
        title: "🥚 Eggs",
        sections: [
            {
                title: "Chicken Eggs",
                images: [
                    "images/eggs/chicken.jpeg"
                ]
            },
            {
                title: "Duck Eggs",
                images: [
                    "images/eggs/duck.jpeg"
                ]
            },
            {
                title: "Quail Eggs",
                images: [
                    "images/eggs/quail.jpeg"
                ]
            }
        ]
    }

};

/* ==========================================
   OPEN GALLERY
========================================== */

const galleryButtons = document.querySelectorAll(".gallery-btn");

const galleryModal = document.getElementById("galleryModal");

const galleryTitle = document.getElementById("galleryTitle");

const galleryContent = document.getElementById("galleryContent");

const closeGallery = document.querySelector(".close-gallery");

galleryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const product = galleries[button.dataset.gallery];

        galleryTitle.textContent = product.title;

        galleryContent.innerHTML = "";

        product.sections.forEach(section => {

            let html = `
                <div class="gallery-section">
                    <h3>${section.title}</h3>
                    <div class="gallery-images">
            `;

            section.images.forEach(image => {

                html += `<img src="${image}" alt="${section.title}">`;

            });

            html += `
                    </div>
                </div>
            `;

            galleryContent.innerHTML += html;

        });

        galleryModal.classList.add("show");

    });

});

/* ==========================================
   CLOSE GALLERY
========================================== */

closeGallery.addEventListener("click", () => {

    galleryModal.classList.remove("show");

});

galleryModal.addEventListener("click", (e) => {

    if (e.target === galleryModal) {

        galleryModal.classList.remove("show");

    }

});