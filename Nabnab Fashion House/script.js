
// NABNAB FASHION HOUSE - REGISTRATION

const registerForm = document.querySelector(".register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fullname = registerForm.querySelector('[name="fullname"]').value.trim();
        const email = registerForm.querySelector('[name="email"]').value.trim().toLowerCase();
        const phone = registerForm.querySelector('[name="phone"]').value.trim();
        const password = registerForm.querySelector('[name="password"]').value;
        const confirmPassword = registerForm.querySelector('[name="confirm_password"]').value;

        if (!fullname || !email || !password || !confirmPassword) {
            alert("Please fill in all required fields.");
            return;
        }

        if (password.length < 8) {
            alert("Your password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Your passwords do not match.");
            return;
        }

        const users = JSON.parse(localStorage.getItem("nabnabUsers")) || [];

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            alert("An account with this email already exists.");
            return;
        }

        const newUser = {
            fullname: fullname,
            email: email,
            phone: phone,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("nabnabUsers", JSON.stringify(users));

        alert("Registration successful! You can now log in.");

        window.location.href = "login.html";
    });
}

// NABNAB FASHION HOUSE - LOGIN

const loginForm = document.querySelector(".login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = loginForm.querySelector('[name="email"]').value.trim().toLowerCase();
        const password = loginForm.querySelector('[name="password"]').value;
        const rememberMe = loginForm.querySelector('[name="remember"]').checked;

        const users = JSON.parse(localStorage.getItem("nabnabUsers")) || [];

        const loggedInUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (!loggedInUser) {
            alert("Incorrect email or password. Please try again.");
            return;
        }

        const session = {
            fullname: loggedInUser.fullname,
            email: loggedInUser.email
        };

        if (rememberMe) {
            localStorage.setItem("nabnabLoggedInUser", JSON.stringify(session));
            sessionStorage.removeItem("nabnabLoggedInUser");
        } else {
            sessionStorage.setItem("nabnabLoggedInUser", JSON.stringify(session));
            localStorage.removeItem("nabnabLoggedInUser");
        }

        alert("Welcome back, " + loggedInUser.fullname + "!");

        window.location.href = "index.html";
    });
}

// NABNAB FASHION HOUSE - PAGE PROTECTION

const protectedPages = [
    "shop.html",
    "about.html",
    "custom-orders.html",
    "classes.html",
    "contact.html"
];

const currentPage = window.location.pathname.split("/").pop().toLowerCase();

if (protectedPages.includes(currentPage)) {
    const loggedInUser =
        localStorage.getItem("nabnabLoggedInUser") ||
        sessionStorage.getItem("nabnabLoggedInUser");

    if (!loggedInUser) {
        alert("Please log in to access this page.");
        window.location.href = "login.html";
    }
}
