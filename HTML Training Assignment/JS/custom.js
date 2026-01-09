document.addEventListener("DOMContentLoaded", function () {

    const btn = document.getElementById("toggleBtn");
    const sidebar = document.getElementById("sidebar");

    btn.addEventListener("click", function (e) {
        e.stopPropagation();
        sidebar.classList.toggle("show");
    });

    // Close the sidebar when clicking outside it, anywhere on the page
    document.addEventListener("click", function (e) {

        if (
            sidebar.classList.contains("show") &&
            !sidebar.contains(e.target) &&
            !btn.contains(e.target)
        ) {
            sidebar.classList.remove("show");
        }
    });

});
