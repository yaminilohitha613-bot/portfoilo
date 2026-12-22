
// 1. Welcome Message
alert("Welcome to Yamini Lohitha's Portfolio!");

// 2. Display Current Year
let year = new Date().getFullYear();

// 3. Change Footer Year
let footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = "<p>© " + year + " Yamini Lohitha. All Rights Reserved.</p>";
}

// 4. Smooth Scrolling
document.querySelectorAll("a[href^='#']").forEach(function(link) {
    link.addEventListener("click", function(event) {
        let section = document.querySelector(this.getAttribute("href"));

        if (section) {
            event.preventDefault();
            section.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// 5. Contact Message
console.log("Portfolio website loaded successfully!");
