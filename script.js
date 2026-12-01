
document.getElementById('form').addEventListener('submit', function (event) {
    // 1. Grab all input elements
    var nameInput = document.getElementById('name');
    var dateInput = document.getElementById('date');
    var emailInput = document.getElementById('email');
    var passwordInput = document.getElementById('password');
    const inputs = [
    { element: document.getElementById('name'), error: document.getElementById('name-error') },
    { element: document.getElementById('date'), error: document.getElementById('date-error') },
    { element: document.getElementById('email'), error: document.getElementById('email-error') },
    { element: document.getElementById('password'), error: document.getElementById('password-error') }
];

inputs.forEach(item => {
    item.element.addEventListener('input', function() {
        item.error.textContent = ""; // Instantly clears the visible DOM error text on type
    });
});


    // 2. Grab all error box elements
    var nameError = document.getElementById('name-error');
    var dateError = document.getElementById('date-error');
    var emailError = document.getElementById('email-error');
    var passwordError = document.getElementById('password-error');

    // 3. Reset error boxes
    nameError.textContent = "";
    dateError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";

    // 4. Validate Name Field
    if (nameInput.value.trim() === "") {
        event.preventDefault(); // Stop the form submission
        nameError.textContent = "Please enter your name.";
    }

    // 5. Validate Date Field
    if (dateInput.value === "") {
        event.preventDefault(); // Stop the form submission
        dateError.textContent = "Please select a valid date.";
    }

    // 6. Validate Email Field
    if (emailInput.value.trim() === "") {
        event.preventDefault(); // Stop the form submission
        emailError.textContent = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
        event.preventDefault(); // Stop the form submission
        emailError.textContent = "Please enter a valid email address.";
    }

    // 7. Validate Password Field
    var passwordInput = document.getElementById('password');
    if (passwordInput.value.length < 8) {
        event.preventDefault(); // Stop the form submission
        passwordError.textContent = "Password must be at least 8 characters long.";
    }

});




// Data payload
const formData = {
    name: nameInput.value.trim(),
    date: dateInput.value
};

// Target placeholder
const apiResult = document.getElementById('api-result');

// Trigger the async network request
fetch('https://httpbin.org', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
})
.then(response => {
    // 1. Handle HTTP error 
    if (!response.ok) {
        throw new Error(`HTTP Error Status: ${response.status}`);
    }
    return response.json(); // Convert raw response 
})
.then(data => {
    // 2. Success path: Inject returned API data into the DOM
    apiResult.style.display = "block";
    apiResult.style.color = "green";
    apiResult.innerHTML = `<strong>Success!</strong> Server received Name: ${data.json.name}, Date: ${data.json.date}`;
})
.catch(error => {
    // 3. Error path: Handle offline drops, bad URLs, or thrown status errors
    apiResult.style.display = "block";
    apiResult.style.color = "red";
    apiResult.innerHTML = `<strong>Error:</strong> ${error.message}`;
});
