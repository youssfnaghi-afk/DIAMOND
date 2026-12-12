
/* ========================================
   DIAMOND - INTERACTIVE LIGHT
========================================*/

const contHead = document.querySelector(".cont-head");

if (contHead) {

    contHead.addEventListener("mousemove", (e) => {

        const rect = contHead.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        contHead.style.setProperty("--mouse-x", `${x}px`);
        contHead.style.setProperty("--mouse-y", `${y}px`);

    });

    contHead.addEventListener("mouseleave", () => {

        contHead.style.setProperty("--mouse-x", "50%");
        contHead.style.setProperty("--mouse-y", "50%");

    });

}



/* =========================================
   SECTION 2 - JavaScript | DIAMOND
========================================= */


document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. ELEMENTS
    ===================================== */

    const section = document.querySelector(".sec2");

    if (!section) return;

    const heading = section.querySelector(".products-heading");
    const title = section.querySelector(".products-title");
    const filtersBox = section.querySelector(".products-filters");
    const filters = section.querySelectorAll(".filter-item");
    const cards = section.querySelectorAll(".product-card");

    const lightbox = document.getElementById("s2Lightbox");
    const lightboxImg = document.getElementById("s2LightboxImg");
    const lightboxCaption = document.getElementById("s2Caption");
    const closeBtn = document.getElementById("s2Close");


    /* =====================================
       2. HEADING ANIMATION
    ===================================== */

    let titleStarted = false;

    function typeTitle() {

        if (titleStarted) return;

        titleStarted = true;

        const fullText = title.dataset.title || "";
        
        title.innerHTML = `
            <span class="tw-text"></span>
            <span class="tw-caret"></span>
        `;

        const textElement = title.querySelector(".tw-text");
        const cursor = title.querySelector(".tw-caret");

        let index = 0;

        function writeLetter() {

            textElement.textContent = fullText.slice(0, index + 1);

            index++;

            if (index < fullText.length) {

                setTimeout(writeLetter, 170);

            } else {

                setTimeout(function () {
                    cursor.classList.add("off");
                }, 1500);

            }

        }

        writeLetter();

    }


    /* =====================================
       3. SCROLL REVEAL
    ===================================== */

    const revealObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                if (entry.target === heading) {
                    setTimeout(typeTitle, 400);
                }

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.2
    });


    revealObserver.observe(heading);
    revealObserver.observe(filtersBox);


    /* =====================================
       4. PRODUCTS REVEAL
    ===================================== */

    cards.forEach(function (card, index) {

        card.style.setProperty(
            "--sd",
            (index * 1.3) + "s"
        );

    });


    const cardObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("in");

                cardObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -35px 0px"
    });


    cards.forEach(function (card) {
        cardObserver.observe(card);
    });


    /* =====================================
       5. PRODUCT FILTERS
    ===================================== */

    filters.forEach(function (filter) {

        filter.addEventListener("click", function () {

            // Remove active from all filters

            filters.forEach(function (item) {
                item.classList.remove("active");
            });

            // Activate clicked filter

            filter.classList.add("active");

            const selectedCategory = filter.dataset.filter;

            cards.forEach(function (card, index) {

                const category = card.dataset.category;

                const isVisible =
                    selectedCategory === "all" ||
                    category === selectedCategory;

                if (isVisible) {

                    card.style.display = "";

                    card.classList.remove("in");

                    card.style.setProperty(
                        "--d",
                        (index * 0.12) + "s"
                    );

                    // Restart animation

                    void card.offsetWidth;

                    card.classList.add("in");

                } else {

                    card.classList.remove("in");

                    card.style.display = "none";

                }

            });

        });

    });


    /* =====================================
       6. IMAGE LIGHTBOX OPEN
    ===================================== */

    function openLightbox(card) {

        const image = card.querySelector(".product-image img");
        const productTitle = card.querySelector("h3");

        if (!image || !lightbox || !lightboxImg) return;

        lightboxImg.src = image.currentSrc || image.src;

        lightboxImg.alt = image.alt;

        lightboxCaption.textContent = productTitle.textContent;

        lightbox.classList.add("active");

        document.documentElement.style.overflow = "hidden";

        closeBtn.focus();

    }


    /* =====================================
       7. IMAGE LIGHTBOX CLOSE
    ===================================== */

    function closeLightbox() {

        if (!lightbox.classList.contains("active")) return;

        lightbox.classList.remove("active");

        document.documentElement.style.overflow = "";

    }


    cards.forEach(function (card) {

        card.addEventListener("click", function () {

            openLightbox(card);

        });

    });


    // Close button

    closeBtn.addEventListener("click", closeLightbox);


    // Click outside image

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    // Escape key

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            lightbox.classList.contains("active")
        ) {

            closeLightbox();

        }

    });


});

/* =========================================
   SECTION 2 END
========================================= */












// =========================================
// LATEST PRODUCTS : SCROLL ANIMATION
// =========================================

const latestSection = document.querySelector(".sec3");

const latestObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            latestSection.classList.add("show-products");

            latestObserver.unobserve(latestSection);

        }

    });

}, {
    threshold: 0.2
});

latestObserver.observe(latestSection);

















// =====================================
// LATEST PRODUCTS : IMAGE LIGHTBOX
// =====================================

const productImages = document.querySelectorAll(
    ".main-product img, .latest-card img"
);

const lightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeButton = document.getElementById("lightboxClose");

// OPEN IMAGE

productImages.forEach((img) => {

    img.style.cursor = "zoom-in";

    img.addEventListener("click", () => {

        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});

// CLOSE BUTTON

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}

// CLOSE BY BUTTON

closeButton.addEventListener("click", closeLightbox);

// CLOSE BY BACKGROUND

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
        closeLightbox();
    }

});

// CLOSE BY ESCAPE

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape" && lightbox.classList.contains("active")) {
        closeLightbox();
    }

});











/* ==========================================
   PART 2 - JAVASCRIPT
========================================== */



/* =================================================
   PART 2 - JAVASCRIPT
================================================= */


/* ================================================
   ELEMENTS
================================================ */

const p2 = document.querySelector(".part2");

const p2Cards = p2.querySelectorAll(".p2-card");

const p2Modal = p2.querySelector("#p2Modal");

const p2ModalImg = p2.querySelector("#p2ModalImg");

const p2ModalName = p2.querySelector("#p2ModalName");

const p2ModalDesc = p2.querySelector("#p2ModalDesc");

const p2ModalClose = p2.querySelector("#p2ModalClose");

const p2Choose = p2.querySelector("#p2Choose");

const p2OrderWrapper = p2.querySelector("#p2OrderWrapper");

const p2Type = p2.querySelector("#p2Type");

const p2File = p2.querySelector("#p2File");

const p2Preview = p2.querySelector("#p2Preview");

const p2EmptyPreview = p2.querySelector("#p2EmptyPreview");

const p2Remove = p2.querySelector("#p2Remove");

const p2Form = p2.querySelector("#p2Form");

const p2Message = p2.querySelector("#p2Message");

const p2Date = p2.querySelector("#p2Date");


/* ================================================
   WHATSAPP SETTINGS
================================================ */

// Egypt country code +20
// Original number: 01116947358

const p2WhatsAppNumber = "201116947358";


/* ================================================
   PRODUCT DATA
================================================ */

let p2SelectedProduct = null;

let p2SelectedImage = null;

let p2UploadedImageURL = null;


/* ================================================
   OPEN PRODUCT MODAL
================================================ */

p2Cards.forEach(card => {

    card.addEventListener("click", () => {

        const productName = card.dataset.product;

        const productDescription = card.dataset.description;

        const productImage = card.querySelector("img").src;


        // SAVE PRODUCT INFORMATION

        p2SelectedProduct = {

            name: productName,

            description: productDescription,

            image: productImage

        };


        // UPDATE MODAL

        p2ModalImg.src = productImage;

        p2ModalName.textContent = productName;

        p2ModalDesc.textContent = productDescription;


        // SHOW MODAL

        p2Modal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* ================================================
   CLOSE MODAL
================================================ */

function p2CloseModal() {

    p2Modal.classList.remove("active");

    document.body.style.overflow = "";

}


p2ModalClose.addEventListener("click", p2CloseModal);


p2Modal.addEventListener("click", event => {

    if (event.target === p2Modal) {

        p2CloseModal();

    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape" && p2Modal.classList.contains("active")) {

        p2CloseModal();

    }

});


/* ================================================
   IMAGE PREVIEW FUNCTION
================================================ */

function p2ShowPreview(imageURL) {

    p2Preview.src = imageURL;

    p2Preview.hidden = false;

    p2EmptyPreview.hidden = true;

    p2Remove.hidden = false;

}


/* ================================================
   CHOOSE PRODUCT
================================================ */

p2Choose.addEventListener("click", () => {

    if (!p2SelectedProduct) return;


    // FILL PRODUCT TYPE

    p2Type.value = p2SelectedProduct.name;


    // SAVE SELECTED PRODUCT IMAGE

    p2SelectedImage = p2SelectedProduct.image;


    // CLEAR CUSTOM UPLOAD

    p2File.value = "";


    if (p2UploadedImageURL) {

        URL.revokeObjectURL(p2UploadedImageURL);

        p2UploadedImageURL = null;

    }


    // SHOW SELECTED PRODUCT IMAGE

    p2ShowPreview(p2SelectedImage);


    // CLOSE MODAL

    p2CloseModal();


    // SCROLL TO FORM

    setTimeout(() => {

        p2OrderWrapper.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }, 250);


});


/* ================================================
   CUSTOM IMAGE UPLOAD
================================================ */

p2File.addEventListener("change", () => {

    const file = p2File.files[0];

    if (!file) return;


    // CHECK IMAGE TYPE

    const allowedTypes = [

        "image/jpeg",

        "image/png",

        "image/webp"

    ];


    if (!allowedTypes.includes(file.type)) {

        alert("من فضلك اختاري صورة JPG أو PNG أو WEBP.");

        p2File.value = "";

        return;

    }


    // CHECK IMAGE SIZE - 5MB

    if (file.size > 5 * 1024 * 1024) {

        alert("حجم الصورة يجب ألا يتجاوز 5 ميجابايت.");

        p2File.value = "";

        return;

    }


    // REMOVE OLD IMAGE URL

    if (p2UploadedImageURL) {

        URL.revokeObjectURL(p2UploadedImageURL);

    }


    // CUSTOM IMAGE REPLACES SELECTED PRODUCT IMAGE

    p2SelectedImage = null;


    // CREATE PREVIEW

    p2UploadedImageURL = URL.createObjectURL(file);


    // SHOW PREVIEW

    p2ShowPreview(p2UploadedImageURL);

});


/* ================================================
   REMOVE IMAGE
================================================ */

p2Remove.addEventListener("click", () => {

    // CLEAR FILE

    p2File.value = "";


    // CLEAR SELECTED IMAGE

    p2SelectedImage = null;


    // REMOVE OLD URL

    if (p2UploadedImageURL) {

        URL.revokeObjectURL(p2UploadedImageURL);

        p2UploadedImageURL = null;

    }


    // RESTORE EMPTY PREVIEW

    p2Preview.src = "";

    p2Preview.hidden = true;

    p2EmptyPreview.hidden = false;

    p2Remove.hidden = true;

});


/* ================================================
   MANUAL PRODUCT SELECTION
================================================ */

p2Type.addEventListener("change", () => {

    // CUSTOMER CHOOSES A DIFFERENT TYPE

    p2SelectedProduct = null;

    p2SelectedImage = null;


    // KEEP CUSTOM UPLOADED IMAGE IF EXISTS

    if (!p2File.files.length) {

        p2Preview.src = "";

        p2Preview.hidden = true;

        p2EmptyPreview.hidden = false;

        p2Remove.hidden = true;

    }

});


/* ================================================
   MINIMUM DATE
================================================ */

const p2Today = new Date();

const p2LocalDate = new Date(

    p2Today.getTime() - p2Today.getTimezoneOffset() * 60000

).toISOString().split("T")[0];


p2Date.min = p2LocalDate;


/* ================================================
   FORM SUBMISSION - WHATSAPP
================================================ */

p2Form.addEventListener("submit", event => {

    event.preventDefault();


    // CHECK FORM

    if (!p2Form.checkValidity()) {

        p2Form.reportValidity();

        return;

    }


    // GET DATA

    const name = p2.querySelector("#p2Name").value.trim();

    const phone = p2.querySelector("#p2Phone").value.trim();

    const product = p2Type.value;

    const color = p2.querySelector("#p2Color").value.trim();

    const quantity = p2.querySelector("#p2Quantity").value;

    const date = p2Date.value;

    const delivery = p2.querySelector("#p2Delivery").value;

    const address = p2.querySelector("#p2Address").value.trim();

    const description = p2.querySelector("#p2Description").value.trim();


    // IMAGE INFORMATION

    let imageStatus = "لم يتم إرفاق صورة.";

    if (p2File.files.length) {

        imageStatus =
            "تم اختيار صورة من جهاز العميل، وسيتم إرفاقها يدويًا في المحادثة.";

    }

    else if (p2SelectedProduct) {

        imageStatus =
            "تم اختيار تصميم من مجموعة المنتجات: " +
            p2SelectedProduct.name;

    }


    // FORMAT DATE

    const formattedDate = new Date(

        date + "T00:00:00"

    ).toLocaleDateString("ar-EG", {

        year: "numeric",

        month: "long",

        day: "numeric"

    });


    // CREATE WHATSAPP MESSAGE

    const message =

`✨ *طلب تصميم جديد - Handmade* ✨

━━━━━━━━━━━━━━

👤 *بيانات العميل*

الاسم: ${name}

رقم الهاتف: ${phone}

━━━━━━━━━━━━━━

🎁 *تفاصيل المنتج*

نوع المنتج: ${product}

اللون المفضل: ${color || "لم يتم التحديد"}

الكمية: ${quantity}

━━━━━━━━━━━━━━

📦 *تفاصيل الاستلام*

موعد الاستلام: ${formattedDate}

طريقة الاستلام: ${delivery}

العنوان: ${address || "لم يتم التحديد"}

━━━━━━━━━━━━━━

📝 *وصف التصميم*

${description}

━━━━━━━━━━━━━━

🖼️ *الصورة*

${imageStatus}

━━━━━━━━━━━━━━

شكراً لكم ✨`;


    // ENCODE MESSAGE

    const encodedMessage = encodeURIComponent(message);


    // WHATSAPP LINK

    const whatsappURL =

        `https://wa.me/${p2WhatsAppNumber}?text=${encodedMessage}`;


    // UPDATE STATUS

    p2Message.textContent =
        "جاري فتح واتساب وتجهيز طلبك...";


    p2Message.style.color = "#91601F";


    // OPEN WHATSAPP

    window.open(

        whatsappURL,

        "_blank",

        "noopener,noreferrer"

    );


});


/* ================================================
   END PART 2
================================================ */






















// =========================================
// GX INTRO - تظهر مرة في كل جلسة
// =========================================
document.addEventListener("DOMContentLoaded", () => {

    const KEY   = "gxSession";
    const root  = document.documentElement;
    const intro = document.getElementById("gxIntro");

    function hasSession() {
        try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; }
    }
    function saveSession() {
        try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    }
    function siteReady() {
        root.classList.add("gx-site-ready");
        document.dispatchEvent(new CustomEvent("gx:ready"));
    }

    // زائر في نفس الجلسة (ريلود) أو مفيش شاشة
    if (!intro || hasSession()) {
        if (intro) intro.remove();
        siteReady();
        return;
    }

    const brand   = document.getElementById("gxBrand");
    const welcome = document.getElementById("gxWelcome");
    const input   = document.getElementById("gxName");
    const btn     = document.getElementById("gxBtn");
    const error   = document.getElementById("gxError");
    const greet   = document.getElementById("gxGreet");
    const greetNm = document.getElementById("gxGreetName");
    const flash   = document.getElementById("gxFlash");
    const sparks  = document.getElementById("gxSparkles");

    root.classList.add("gx-lock");

    // ---------- الشرارات ----------
    const COUNT = window.innerWidth < 600 ? 22 : 40;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < COUNT; i++) {
        const s = document.createElement("span");
        s.className = "gx-spark";
        s.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
        s.style.setProperty("--y", (Math.random() * 100).toFixed(1) + "%");
        s.style.setProperty("--s", (3 + Math.random() * 7).toFixed(1) + "px");
        s.style.setProperty("--d", (2.5 + Math.random() * 3).toFixed(1) + "s");
        s.style.setProperty("--delay", (Math.random() * 5).toFixed(1) + "s");
        frag.appendChild(s);
    }
    sparks.appendChild(frag);

    // ---------- البراند ثم خانة الاسم ----------
    setTimeout(() => {
        brand.classList.add("gx-out");
        setTimeout(() => {
            brand.style.display = "none";
            welcome.classList.add("gx-show");
            input.focus({ preventScroll: true });
        }, 800);
    }, 4600);

    // ---------- الدخول ----------
    let started = false;

    function enter() {
        if (started) return;

        const name = input.value.trim();
        if (!name) {
            error.classList.add("gx-show-error");
            input.focus();
            return;
        }

        started = true;
        btn.disabled = true;
        error.classList.remove("gx-show-error");
        saveSession();

        greetNm.textContent = name;
        welcome.classList.remove("gx-show");

        setTimeout(() => greet.classList.add("gx-show"), 700);
        setTimeout(() => flash.classList.add("gx-flash-on"), 2700);

        // فتح الستارة
        setTimeout(() => {
            intro.classList.add("gx-open");
            root.classList.remove("gx-lock");
            siteReady();
        }, 3300);

        // إزالة الشاشة نهائياً
        setTimeout(() => intro.remove(), 3300 + 1500);
    }

    btn.addEventListener("click", enter);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") enter(); });
    input.addEventListener("input", () => error.classList.remove("gx-show-error"));
});