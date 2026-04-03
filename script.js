// ================= MOBILE MENU =================
const toggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".nav-links");

if (toggle) {
    toggle.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

// ================= FORM HANDLING =================
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validation
        if (name === "" || email === "" || message === "") {
            alert("All fields are required!");
            return;
        }

        // Create object
        const submission = {
            name,
            email,
            message,
            time: new Date().toLocaleString()
        };

        // Get existing data
        let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

        // Add new
        submissions.push(submission);

        // Save back
        localStorage.setItem("submissions", JSON.stringify(submissions));

        alert("Form submitted & saved locally!");

        form.reset();
    });
}

// ================= DISPLAY SUBMISSIONS =================
const submissionList = document.getElementById("submissionList");

if (submissionList) {
    const submissions = JSON.parse(localStorage.getItem("submissions")) || [];

    if (submissions.length === 0) {
        submissionList.innerHTML = "<p>No submissions yet.</p>";
    } else {
        submissionList.innerHTML = submissions.map((item) => `
            <div class="submission-card">
                <h3>${item.name}</h3>
                <p><strong>Email:</strong> ${item.email}</p>
                <p>${item.message}</p>
                <small>${item.time}</small>
            </div>
        `).join("");
    }
}