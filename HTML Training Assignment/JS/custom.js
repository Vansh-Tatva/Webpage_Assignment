document.addEventListener("DOMContentLoaded", function () {

    const btn = document.getElementById("toggleBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    btn.addEventListener("click", function (e) {
        e.stopPropagation();

        sidebar.classList.toggle("show");
        overlay.classList.toggle("active");
        document.body.classList.toggle("no-scroll");
    });

    // Closing the sidebar when clicking outside (overlay or page)

    document.addEventListener("click", function (e) {

        if (
            sidebar.classList.contains("show") &&
            !sidebar.contains(e.target) &&
            !btn.contains(e.target)
        ) {
            sidebar.classList.remove("show");
            overlay.classList.remove("active");
            document.body.classList.remove("no-scroll");
        }
    });

    // Closing when clicking overlay

    overlay.addEventListener("click", function () {
        sidebar.classList.remove("show");
        overlay.classList.remove("active");
        document.body.classList.remove("no-scroll");
    });

});
