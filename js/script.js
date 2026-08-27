/* =========================
   MOBILE MENU
========================= */

function menuOpen() {

    document
        .getElementById("nav")
        .classList.toggle("show");

}


/* =========================
   OFFER POPUP
========================= */

function openOffer() {

    document
        .getElementById("offer")
        .classList.add("show");

}


function closeOffer() {

    document
        .getElementById("offer")
        .classList.remove("show");

}


/* =========================
   COURSE DETAILS
========================= */

function courseDetails(course) {

    document
        .getElementById("courseName")
        .innerText = course;

    document
        .getElementById("courseModal")
        .classList.add("show");

}


function closeCourse() {

    document
        .getElementById("courseModal")
        .classList.remove("show");

}


/* =========================
   CLICK OUTSIDE MODAL
========================= */

window.addEventListener("click", function (event) {

    const offer =
        document.getElementById("offer");

    const course =
        document.getElementById("courseModal");


    if (event.target === offer) {

        closeOffer();

    }


    if (event.target === course) {

        closeCourse();

    }

});


/* =========================
   ADMISSION FORM
========================= */

document
    .getElementById("admissionForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();


        const name =
            document.getElementById("name").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const qualification =
            document.getElementById("qualification").value;

        const course =
            document.getElementById("course").value;


        const success =
            document.getElementById("success");


        if (name.length < 3) {

            success.innerText =
                "Please enter your full name.";

            return;

        }


        if (!/^[0-9]{10}$/.test(phone)) {

            success.innerText =
                "Please enter a valid 10-digit mobile number.";

            return;

        }


        if (!qualification) {

            success.innerText =
                "Please select your qualification.";

            return;

        }


        if (!course) {

            success.innerText =
                "Please select a course.";

            return;

        }


        success.innerText =
            "✓ Enquiry submitted successfully!";


        this.reset();

    });


/* =========================
   PHONE ONLY NUMBERS
========================= */

document
    .getElementById("phone")
    .addEventListener("input", function () {

        this.value =
            this.value.replace(/[^0-9]/g, "");

    });