
// Load internships from backend
async function loadInternships() {
    const internshipList = document.getElementById("internshipList");
    const loadingMessage = document.getElementById("loadingMessage");
    const errorMessage = document.getElementById("errorMessage");
    const retryButton = document.getElementById("retryButton");

    loadingMessage.textContent = "Loading internships...";
    loadingMessage.style.display = "block";
    errorMessage.textContent = "";
    retryButton.style.display = "none";

    try {
        const response = await fetch("http://localhost:5000/api/internships");

        if (!response.ok) {
            throw new Error("Failed to load internships.");
        }

        const internships = await response.json();
        internshipList.innerHTML = "";

        internships.forEach(function(internship) {
            const card = document.createElement("div");
            card.className = "card";

            const title = document.createElement("h3");
            title.textContent = internship.title;

            const company = document.createElement("p");
            company.textContent = "Company: " + internship.company;

            const location = document.createElement("p");
            location.textContent = "Location: " + internship.location;

            const stipend = document.createElement("p");
            stipend.textContent = "Stipend: " + internship.stipend;

            const description = document.createElement("p");
            description.textContent = internship.description;

            const button = document.createElement("button");
            button.textContent = "Apply Now";
            button.addEventListener("click", function() {
                applyInternship(internship.title);
            });

            card.append(title, company, location, stipend, description, button);
            internshipList.appendChild(card);
        });

    } catch (error) {
        errorMessage.textContent =
            "Unable to load internships. Please try again.";
        retryButton.style.display = "inline-block";

    } finally {
        loadingMessage.style.display = "none";
    }
}


// Search Internship
function searchInternships() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".card");
    let found = 0;

    cards.forEach(function(card) {
        let text = card.innerText.toLowerCase();

        if (text.includes(input)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").innerText =
        found === 0 ? "No internships found!" : "";
}

// Apply Internship
function applyInternship(internshipName) {
   
    openApplicationForm(internshipName);
}

// Add New Internship
async function addInternship() {
    const internship = {
        title: document.getElementById("title").value.trim(),
        company: document.getElementById("company").value.trim(),
        location: document.getElementById("location").value.trim(),
        stipend: document.getElementById("stipend").value.trim(),
        description: document.getElementById("description").value.trim()
    };

    if (!internship.title || !internship.company ||
        !internship.location || !internship.stipend ||
        !internship.description) {
        alert("Please fill all fields!");
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/internships", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(internship)
        });

        if (response.ok) {
            alert("Internship added successfully!");

            document.getElementById("title").value = "";
            document.getElementById("company").value = "";
            document.getElementById("location").value = "";
            document.getElementById("stipend").value = "";
            document.getElementById("description").value = "";

            loadInternships();
        } else {
            alert("Failed to add internship!");
        }

    } catch (error) {
        alert("Server connection error!");
        console.log(error);
    }
}

// Load website data
loadInternships();

// Store selected internship
let selectedInternship = "";

// Open Application Form
function openApplicationForm(internshipName) {
    selectedInternship = internshipName;

    document.getElementById("applicationForm").style.display = "block";

    document.getElementById("applicationMessage").textContent = "";
}

// Close Application Form
function closeApplicationForm() {
    document.getElementById("applicationForm").style.display = "none";
}

// Submit Application
async function submitApplication(event) {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();

    const message = document.getElementById("applicationMessage");

    if (!studentName || !email || !phone) {
        message.textContent = "Please fill all fields.";
        return;
    }

    const application = {
        internshipTitle: selectedInternship,
        studentName: studentName,
        email: email,
        phone: phone
    };

    try {
        message.textContent = "Submitting application...";

        const response = await fetch(
            "http://localhost:5000/api/applications",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(application)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Application failed.");
        }

        message.textContent = "Application submitted successfully!";
event.target.reset();

    } catch (error) {
        message.textContent = error.message;
    }
}



