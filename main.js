document.addEventListener("DOMContentLoaded", function () {

  const hireBtn = document.getElementById("hire-btn");

  if (hireBtn) {
    hireBtn.addEventListener("click", function (e) {
      e.preventDefault();

      console.log("Hire Clicked ✅");

      // navbar active
      document.querySelectorAll("#nav-menu a").forEach(l => {
        l.classList.remove("active-link");
      });

      document.querySelector('[data-target="contact"]').classList.add("active-link");

      // section switch
      document.querySelectorAll(".section").forEach(sec => {
        sec.classList.remove("active-section");
      });

      document.getElementById("contact").classList.add("active-section");
    });
  }

});
