document.addEventListener("DOMContentLoaded", function () {

    const mobileBtn = document.getElementById("mobileSearchBtn");
    const searchBox = document.getElementById("mobileSearchBox");
    const closeBtn = document.getElementById("closeSearch");
    const DownBtn = document.getElementById("down-btn");

    DownBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        profileDropdown.classList.toggle("d-none");
    });
    
    document.addEventListener("click", function () {
        profileDropdown.classList.add("d-none");
    });    

    mobileBtn.addEventListener("click", () => {
        searchBox.classList.remove("d-none");
    });

    closeBtn.addEventListener("click", () => {
        searchBox.classList.add("d-none");
    });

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
    
    document.querySelectorAll(".cta-btn").forEach(btn => {
        btn.addEventListener("click", function () {
    
            this.parentElement
                .querySelectorAll(".cta-btn")
                .forEach(b => b.classList.remove("active"));
    
            this.classList.add("active");
        });
    });
    

});

function tab(evt, tab) {
    var tabcontent = document.getElementsByClassName("tabcontent");
    for (var i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
 
    var tablinks = document.getElementsByClassName("tablinks");
    for (var i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(/\bactive2\b/, "");
    }
 
    document.getElementById(tab).style.display = "block";
 
    evt.currentTarget.className += " active2";
}