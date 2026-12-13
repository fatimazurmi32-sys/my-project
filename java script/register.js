console.log("register.js is connected!");


// ===== Task 8: Register Form Validation =====

// Get the registration form
const registrationForm = document.querySelector(".form");

// Get the form status paragraph
const formStatus = document.getElementById("form-status");


// Listen for form submission
registrationForm.addEventListener("submit", function(event) {

    // Prevent the form from submitting normally
    event.preventDefault();


    // Get the user's input values
    const fullName = document.getElementById("fullname").value.trim();

    const email = document.getElementById("email").value.trim();

    const department = document.getElementById("department").value;

    const terms = document.getElementById("terms").checked;


    // Create an array to store errors
    const errors = [];


    // Check the name
    if (fullName.length < 3) {

        errors.push("Name must contain at least 3 characters.");

    }


    // Check the email
    if (!email.includes("@") || !email.includes(".")) {

        errors.push("Please enter a valid email address.");

    }


    // Check the department
    if (department === "") {

        errors.push("Please select your department.");

    }


    // Check the terms and conditions
    if (terms === false) {

        errors.push("You must agree to the terms and conditions.");

    }


    // Display all errors
    if (errors.length > 0) {

        formStatus.textContent = errors.join(" ");

        formStatus.classList.add("error");

        formStatus.classList.remove("success");

    } else {

        // Display success message
        formStatus.textContent =
            `Congratulations ${fullName}! Your registration was successful.`;

        formStatus.classList.add("success");

        formStatus.classList.remove("error");


        // Clear the form
        registrationForm.reset();

    }

});