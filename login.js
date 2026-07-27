// Theme Toggle
const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark-mode")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
});

// RTL Toggle
const rtlBtn = document.getElementById("rtl-btn");

rtlBtn.addEventListener("click", () => {
    if (document.documentElement.getAttribute("dir") === "rtl") {
        document.documentElement.setAttribute("dir", "ltr");
        rtlBtn.innerText = "RTL";
    } else {
        document.documentElement.setAttribute("dir", "rtl");
        rtlBtn.innerText = "LTR";
    }
});

// Show / Hide Password
const password = document.getElementById("password");
const togglePassword = document.querySelector(".toggle-password i");

togglePassword.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");
    } else {
        password.type = "password";
        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");
    }
});