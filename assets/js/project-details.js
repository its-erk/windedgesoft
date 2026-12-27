
document.addEventListener("DOMContentLoaded", () => {

    const projects = {
        "velora": {
            "number": "01",
            "title": "Velora",
            "category": "Business software",
            "type": "Billing and invoicing",
            "status": "Interactive preview",
            "summary": "Follow an invoice from issue to payment. See which clients owe money and how monthly collections change as payments come in.",
            "description": "Open an unpaid invoice and record a sample payment. Return to the dashboard to see the updated balance, collections chart and receipt. The preview uses fictional clients and resets when you reload it.",
            "images": [
                "assets/img/our_projects/velora-desktop.webp",
                "assets/img/our_projects/velora-mobile.webp"
            ],
            "features": [
                "Invoices and quotations",
                "Client balances",
                "Payment receipts",
                "Monthly collection reports"
            ],
            "technologies": [
                "PHP",
                "MariaDB",
                "JavaScript"
            ],
            "url": "previews/velora/index.html",
            "label": "Try preview"
        },
        "sentinel": {
            "number": "02",
            "title": "Sentinel",
            "category": "Infrastructure",
            "type": "Service monitoring",
            "status": "Interactive preview",
            "summary": "Check which services are available, investigate slow responses and keep track of certificate, domain and hosting renewals.",
            "description": "Choose a service to explore a simulated response history, or review the sample outage on the payments API. Certificate and renewal records link back to the relevant monitor. The preview uses example domains and never runs live checks.",
            "images": [
                "assets/img/our_projects/sentinel-desktop.webp",
                "assets/img/our_projects/sentinel-mobile.webp"
            ],
            "features": [
                "Service availability",
                "Response time charts",
                "TLS certificate tracking",
                "Domain and hosting renewals"
            ],
            "technologies": [
                "PHP",
                "MySQL",
                "OpenSSL"
            ],
            "url": "previews/sentinel/index.html",
            "label": "Try preview"
        },
        "sportivoio": {
            "number": "03",
            "title": "Sportivoio",
            "category": "Sports technology",
            "type": "Football predictions",
            "status": "Live",
            "summary": "Browse daily football predictions, compare fixtures and read match analysis from a phone or desktop.",
            "description": "Visitors can follow their favourite leagues, check results and review previous predictions. Members can manage their subscriptions and use M-Pesa to access premium analysis.",
            "images": [
                "assets/img/our_projects/sportivoio-desktop.webp",
                "assets/img/our_projects/sportivoio-mobile.webp"
            ],
            "features": [
                "Free and premium predictions",
                "Match analysis",
                "League and results history",
                "Subscription management"
            ],
            "technologies": [
                "PHP",
                "MySQL",
                "M-Pesa"
            ],
            "url": "https://sportivoio.com/",
            "label": "Visit website"
        },
        "avizitrack": {
            "number": "04",
            "title": "AviziTrack",
            "category": "Financial services",
            "type": "SACCO management",
            "status": "Live",
            "summary": "Avizi Investment uses AviziTrack to manage membership, savings and loans. Its public website introduces the SACCO and connects members to their portal.",
            "description": "The public website explains membership and savings services. Behind the sign-in, staff can manage member records, track loan activity and prepare financial reports. The screenshots show the public website only.",
            "images": [
                "assets/img/our_projects/avizitrack-desktop.webp",
                "assets/img/our_projects/avizitrack-mobile.webp"
            ],
            "features": [
                "Member services",
                "Savings and loan administration",
                "Financial reporting",
                "M-Pesa payment verification"
            ],
            "technologies": [
                "PHP",
                "MySQL",
                "JavaScript"
            ],
            "url": "https://aviziinvestment.co.ke/",
            "label": "Visit Avizi Investment"
        }
    };

    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("id");

    const project = Object.hasOwn(projects, projectId) && projects[projectId];

    if (!project) {
        document.getElementById("projectDetails").innerHTML = `
            <section class="container py-5 text-center">
                <h1>Project not found</h1>
                <p class="text-muted">
                    The project you're looking for may not exist.
                </p>
                <a href="index.html#projects"
                   class="btn btn-primary rounded-pill">
                    Return to Projects
                </a>
            </section>
        `;
        document.title = "Project Not Found | Windedgesoft";
        return;
    }

    document.title = `${project.title} | Windedgesoft`;

    // Populate project information
    document.getElementById("projectNumber").textContent =
        `PROJECT ${project.number} / SELECTED WORK`;

    document.getElementById("projectTitle").textContent =
        project.title;

    document.getElementById("projectCategory").textContent =
        project.category;

    document.getElementById("projectType").textContent =
        project.type;

    document.getElementById("projectStatus").textContent =
        project.status;

    document.getElementById("projectSummary").textContent =
        project.summary;

    document.getElementById("projectDescription").textContent =
        project.description;

    const link = document.getElementById("projectLink");
    link.href = project.url;
    link.textContent = project.label;
    if (project.url.startsWith("https://")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent += " ↗";
    }
    const cover = document.getElementById("projectCover");
    cover.src = project.images[0];
    cover.alt = project.title + " desktop preview";

    // Populate features
    const featureContainer =
        document.getElementById("projectFeatures");

    project.features.forEach(feature => {
        const li = document.createElement("li");
        li.textContent = feature;
        featureContainer.appendChild(li);
    });

    // Populate technology stack
    const techContainer =
        document.getElementById("projectTech");

    if (project.technologies.length) {
        project.technologies.forEach(tech => {
            const item = document.createElement("span");
            item.className = "case-tech-item";
            item.innerHTML =
                `<i class="fas fa-code"></i> ${tech}`;
            techContainer.appendChild(item);
        });
    } else {
        techContainer.innerHTML =
            "<p>Technology details will be added soon.</p>";
    }

    // Image gallery
    let currentImage = 0;

    const galleryImage =
        document.getElementById("galleryImage");

    const galleryCounter =
        document.getElementById("galleryCounter");

    const thumbnails =
        document.getElementById("galleryThumbnails");

    function showImage(index) {

        currentImage =
            (index + project.images.length) %
            project.images.length;

        galleryImage.src = project.images[currentImage];

        galleryImage.alt =
            `${project.title} screenshot ${currentImage + 1}`;

        galleryCounter.textContent =
            `${String(currentImage + 1).padStart(2, "0")} / ${String(project.images.length).padStart(2, "0")}`;

        thumbnails.querySelectorAll("button").forEach((button, i) => {
            button.classList.toggle(
                "active",
                i === currentImage
            );
        });
    }

    project.images.forEach((image, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "gallery-thumbnail";

        const img = document.createElement("img");
        img.src = image;
        img.alt = `${project.title} screenshot ${index + 1}`;
        img.loading = "lazy";

        button.appendChild(img);

        button.addEventListener("click", () => {
            showImage(index);
        });

        thumbnails.appendChild(button);
    });

    document.getElementById("galleryPrev")
        .addEventListener("click", () => {
            showImage(currentImage - 1);
        });

    document.getElementById("galleryNext")
        .addEventListener("click", () => {
            showImage(currentImage + 1);
        });

    showImage(0);

    // Hide navigation for single-image projects
    if (project.images.length <= 1) {
        document.getElementById("galleryPrev").hidden = true;
        document.getElementById("galleryNext").hidden = true;
        thumbnails.hidden = true;
    }

    // Copyright year
    document.getElementById("year").textContent =
        new Date().getFullYear();

});
