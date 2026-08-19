/* =====================================================
   VAULTOFCODES CAREER PORTAL
===================================================== */


/* =====================================================
   SAMPLE DATA

   Later you can replace this with Google Sheets data.
===================================================== */

const opportunities = [

    {
        title: "Frontend Developer",
        type: "Job",
        department: "Development",
        location: "India",
        mode: "Remote",
        experience: "1-2 Years",
        duration: "Full Time",
        skills: ["HTML", "CSS", "JavaScript"],
        description:
            "We are looking for a frontend developer who can create responsive and modern web applications.",
        deadline: "30 September 2026",
        applyLink: "https://forms.google.com/",
        status: "Active"
    },


    {
        title: "Web Development Intern",
        type: "Internship",
        department: "Development",
        location: "Remote",
        mode: "Remote",
        experience: "Fresher",
        duration: "2 Months",
        skills: ["HTML", "CSS", "JavaScript"],
        description:
            "Work with our development team and build practical web development projects.",
        deadline: "15 September 2026",
        applyLink: "https://forms.google.com/",
        status: "Active"
    },


    {
        title: "Python Developer",
        type: "Job",
        department: "Development",
        location: "India",
        mode: "Remote",
        experience: "1-3 Years",
        duration: "Full Time",
        skills: ["Python", "Django", "SQL"],
        description:
            "Join our engineering team to develop scalable backend applications.",
        deadline: "10 October 2026",
        applyLink: "https://forms.google.com/",
        status: "Active"
    },


    {
        title: "UI/UX Design Intern",
        type: "Internship",
        department: "Design",
        location: "India",
        mode: "Hybrid",
        experience: "Fresher",
        duration: "3 Months",
        skills: ["Figma", "UI Design", "UX"],
        description:
            "Create user-friendly interfaces and collaborate with our product team.",
        deadline: "25 September 2026",
        applyLink: "https://forms.google.com/",
        status: "Active"
    },


    {
        title: "Digital Marketing Intern",
        type: "Internship",
        department: "Marketing",
        location: "Remote",
        mode: "Remote",
        experience: "Fresher",
        duration: "2 Months",
        skills: ["SEO", "Social Media", "Content"],
        description:
            "Help us create digital campaigns and grow our online community.",
        deadline: "20 September 2026",
        applyLink: "https://forms.google.com/",
        status: "Active"
    }

];


/* =====================================================
   VARIABLES
===================================================== */

let selectedType = "All";

let currentOpportunities = opportunities;


/* =====================================================
   ELEMENTS
===================================================== */

const jobContainer =
    document.getElementById("jobContainer");

const searchInput =
    document.getElementById("searchInput");

const departmentFilter =
    document.getElementById("departmentFilter");

const modeFilter =
    document.getElementById("modeFilter");

const locationFilter =
    document.getElementById("locationFilter");

const loading =
    document.getElementById("loading");

const emptyMessage =
    document.getElementById("emptyMessage");

const errorMessage =
    document.getElementById("errorMessage");

const retryBtn =
    document.getElementById("retryBtn");

const detailsModal =
    document.getElementById("detailsModal");

const modalContent =
    document.getElementById("modalContent");

const closeModal =
    document.getElementById("closeModal");


/* =====================================================
   CHECK WHETHER CAREER PAGE EXISTS
===================================================== */

if (jobContainer) {

    loadOpportunities();

}


/* =====================================================
   LOAD OPPORTUNITIES
===================================================== */

function loadOpportunities() {

    loading.style.display = "block";

    jobContainer.innerHTML = "";

    emptyMessage.style.display = "none";

    errorMessage.style.display = "none";


    setTimeout(() => {

        try {

            currentOpportunities =
                opportunities.filter(
                    job => job.status === "Active"
                );


            loading.style.display = "none";

            renderOpportunities(currentOpportunities);

        }

        catch (error) {

            showError();

        }

    }, 700);

}


/* =====================================================
   RENDER JOB CARDS
===================================================== */

function renderOpportunities(data) {

    jobContainer.innerHTML = "";


    if (data.length === 0) {

        emptyMessage.style.display = "block";

        return;

    }


    emptyMessage.style.display = "none";


    data.forEach((job, index) => {

        const card =
            document.createElement("div");

        card.className = "job-card";


        card.innerHTML = `

            <span class="job-type">
                ${job.type}
            </span>


            <h3>
                ${job.title}
            </h3>


            <div class="job-meta">

                <span>
                    <i class="fa-solid fa-building"></i>
                    ${job.department}
                </span>

                <span>
                    <i class="fa-solid fa-location-dot"></i>
                    ${job.location}
                </span>

                <span>
                    <i class="fa-solid fa-house"></i>
                    ${job.mode}
                </span>

                <span>
                    <i class="fa-solid fa-clock"></i>
                    ${job.duration}
                </span>

            </div>


            <p class="job-description">
                ${job.description}
            </p>


            <div class="skills">

                ${job.skills
                    .map(skill =>
                        `<span>${skill}</span>`
                    )
                    .join("")}

            </div>


            <div class="job-actions">

                <button
                    class="view-btn"
                    onclick="showDetails(${index})">

                    View Details

                </button>


                <button
                    class="apply-btn"
                    onclick="applyJob(${index})">

                    Apply Now

                </button>

            </div>

        `;


        jobContainer.appendChild(card);

    });

}


/* =====================================================
   FILTER FUNCTION
===================================================== */

function filterOpportunities() {

    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    const department =
        departmentFilter.value;


    const mode =
        modeFilter.value;


    const location =
        locationFilter.value;


    const filtered =
        currentOpportunities.filter(job => {


            const matchesSearch =

                job.title
                    .toLowerCase()
                    .includes(search)

                ||

                job.department
                    .toLowerCase()
                    .includes(search)

                ||

                job.skills
                    .join(" ")
                    .toLowerCase()
                    .includes(search);


            const matchesType =

                selectedType === "All"

                ||

                job.type === selectedType;


            const matchesDepartment =

                department === "All"

                ||

                job.department === department;


            const matchesMode =

                mode === "All"

                ||

                job.mode === mode;


            const matchesLocation =

                location === "All"

                ||

                job.location === location;


            return (

                matchesSearch &&

                matchesType &&

                matchesDepartment &&

                matchesMode &&

                matchesLocation

            );

        });


    renderOpportunities(filtered);

}


/* =====================================================
   SEARCH
===================================================== */

if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterOpportunities
    );

}


/* =====================================================
   ADVANCED FILTERS
===================================================== */

if (departmentFilter) {

    departmentFilter.addEventListener(
        "change",
        filterOpportunities
    );

}


if (modeFilter) {

    modeFilter.addEventListener(
        "change",
        filterOpportunities
    );

}


if (locationFilter) {

    locationFilter.addEventListener(
        "change",
        filterOpportunities
    );

}


/* =====================================================
   TYPE FILTER BUTTONS
===================================================== */

const filterButtons =
    document.querySelectorAll(".filter-btn");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {


        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        selectedType =
            button.dataset.type;


        filterOpportunities();

    });

});


/* =====================================================
   SHOW DETAILS
===================================================== */

function showDetails(index) {

    const filtered =
        getFilteredOpportunities();


    const job =
        filtered[index];


    if (!job) return;


    modalContent.innerHTML = `

        <span class="job-type">
            ${job.type}
        </span>


        <h2>
            ${job.title}
        </h2>


        <p>
            ${job.description}
        </p>


        <div class="modal-details">

            <div>
                <strong>Department</strong>
                <br>
                ${job.department}
            </div>

            <div>
                <strong>Location</strong>
                <br>
                ${job.location}
            </div>

            <div>
                <strong>Work Mode</strong>
                <br>
                ${job.mode}
            </div>

            <div>
                <strong>Experience</strong>
                <br>
                ${job.experience}
            </div>

            <div>
                <strong>Duration</strong>
                <br>
                ${job.duration}
            </div>

            <div>
                <strong>Deadline</strong>
                <br>
                ${job.deadline}
            </div>

        </div>


        <h3>
            Required Skills
        </h3>


        <div class="skills">

            ${job.skills
                .map(skill =>
                    `<span>${skill}</span>`
                )
                .join("")}

        </div>


        <button
            class="apply-btn"
            onclick="window.open('${job.applyLink}', '_blank')">

            Apply Now

        </button>

    `;


    detailsModal.classList.add("show");

}


/* =====================================================
   GET FILTERED OPPORTUNITIES
===================================================== */

function getFilteredOpportunities() {

    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    const department =
        departmentFilter.value;


    const mode =
        modeFilter.value;


    const location =
        locationFilter.value;


    return currentOpportunities.filter(job => {


        const matchesSearch =

            job.title
                .toLowerCase()
                .includes(search)

            ||

            job.department
                .toLowerCase()
                .includes(search)

            ||

            job.skills
                .join(" ")
                .toLowerCase()
                .includes(search);


        return (

            matchesSearch &&

            (
                selectedType === "All" ||
                job.type === selectedType
            ) &&

            (
                department === "All" ||
                job.department === department
            ) &&

            (
                mode === "All" ||
                job.mode === mode
            ) &&

            (
                location === "All" ||
                job.location === location
            )

        );

    });

}


/* =====================================================
   APPLY
===================================================== */

function applyJob(index) {

    const filtered =
        getFilteredOpportunities();


    const job =
        filtered[index];


    if (!job) return;


    window.open(
        job.applyLink,
        "_blank"
    );

}


/* =====================================================
   CLOSE MODAL
===================================================== */

if (closeModal) {

    closeModal.addEventListener(
        "click",
        () => {

            detailsModal.classList.remove("show");

        }
    );

}


if (detailsModal) {

    detailsModal.addEventListener(
        "click",
        event => {

            if (
                event.target === detailsModal
            ) {

                detailsModal.classList.remove(
                    "show"
                );

            }

        }
    );

}


/* =====================================================
   ERROR
===================================================== */

function showError() {

    loading.style.display = "none";

    jobContainer.innerHTML = "";

    errorMessage.style.display = "block";

}


if (retryBtn) {

    retryBtn.addEventListener(
        "click",
        loadOpportunities
    );

}


/* =====================================================
   SIMPLE SCROLL ANIMATION
===================================================== */

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.1
        }
    );


document
    .querySelectorAll(
        ".service-card, .info-card, .why-grid div, .job-card"
    )
    .forEach(element => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(20px)";

        element.style.transition =
            "all .6s ease";

        observer.observe(element);

    });