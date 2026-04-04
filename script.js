// ================= SUPABASE CONNECTION =================
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// 👇 yaha apna Supabase URL + Key daal
const supabase = createClient(
  "https://ofjjpntwusmqhwofujmk.supabase.co",
  "sb_publishable_DOan05DLUiVL2PdcerX2GA_cQmczxhG"
)


// ================= FORM SUBMIT =================
const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // ✅ data yahi define karo
  const data = {
    name: form[0].value,
    email: form[1].value,
    message: form[2].value,
  };

  try {
    console.log("Sending data:", data);

    // ✅ DB save
    const { error } = await supabase
      .from("contacts")
      .insert([data]);

    if (error) throw error;

    // ✅ Email function call
    const res = await fetch("https://ofjjpntwusmqhwofujmk.supabase.co/functions/v1/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    console.log("Email response:", result);

    alert("Message sent ✅");
    form.reset();

  } catch (err) {
    console.error("ERROR:", err);
    alert("Error ❌");
  }
});
// ================= NAVIGATION =================
const links = document.querySelectorAll("#nav-menu a");
const sections = document.querySelectorAll(".section");

links.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    const target = this.getAttribute("data-target");

    // active link
    links.forEach(l => l.classList.remove("active-link"));
    this.classList.add("active-link");

    // hide all sections
    sections.forEach(sec => sec.classList.remove("active-section"));

    // show selected section
    const targetSection = document.getElementById(target);
    if (targetSection) {
      targetSection.classList.add("active-section");
    }
  });
});


// ================= MOBILE MENU =================
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});