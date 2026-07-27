document.addEventListener("DOMContentLoaded", () => {

    const modeBtn = document.querySelector(".mode-btn");
    const rtlBtn = document.querySelector(".rtl-btn");

    if (modeBtn) {
        const modeIcon = modeBtn.querySelector("i");

        modeBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                modeIcon.classList.replace("fa-moon", "fa-sun");
            } else {
                modeIcon.classList.replace("fa-sun", "fa-moon");
            }
        });
    }

    if (rtlBtn) {
        rtlBtn.addEventListener("click", () => {
            document.documentElement.dir =
                document.documentElement.dir === "rtl" ? "ltr" : "rtl";
        });
    }

});