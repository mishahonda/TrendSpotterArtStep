document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("custom");
    const modal = document.querySelector("[data-modal]");
    const closeBtn = document.querySelector("[data-modal-close]");

    btn.addEventListener("click", function () {
        modal.classList.remove("is-hidden");
    });

    closeBtn.addEventListener("click", function () {
        modal.classList.add("is-hidden");
    });
});
