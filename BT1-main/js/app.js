const $ = (s, c = document) => c.querySelector(s),
  $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

// Theme toggle
const themeToggle = $("#themeToggle");
const applyTheme = (m) => {
  document.body.classList.toggle("theme--light", m === "light");
  document.body.classList.toggle("theme--dark", m !== "light");
  themeToggle.innerHTML =
    m === "light"
      ? '<i class="bi bi-moon-stars"></i>'
      : '<i class="bi bi-sun"></i>';
  localStorage.setItem("theme", m);
};
const stored = localStorage.getItem("theme");
applyTheme(stored || "dark");
themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.contains("theme--light");
  applyTheme(isLight ? "dark" : "light");
});

// Hamburger
const hb = $("#hamburgerBtn"),
  nav = $("#primaryNav");
hb.addEventListener("click", () => {
  nav.classList.toggle("nav--open");
});
// Close after click in mobile
$$("#primaryNav .nav__link").forEach((a) =>
  a.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      nav.classList.remove("nav--open");
    }
  })
);

// Smooth scroll to Projects
const btn = $("#viewWorkBtn"),
  target = $("#projects");
if (btn && target) {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
}

// Form validate
const form = $("#contactForm"),
  nameI = $("#name"),
  emailI = $("#email"),
  msgI = $("#message"),
  nameE = $("#nameError"),
  emailE = $("#emailError"),
  msgE = $("#messageError"),
  ok = $("#formSuccess");

const inputs = $$(".form__input");
inputs[0].addEventListener("input", () => {
  setErr(nameE, "");
  mark(nameI, false);
});
inputs[1].addEventListener("input", () => {
  setErr(emailE, "");
  mark(emailI, false);
});
inputs[2].addEventListener("input", () => {
  setErr(msgE, "");
  mark(msgI, false);
});

const badEmail = (v) => !(v.includes("@") && v.includes(".com"));
const setErr = (el, msg) => {
  el.textContent = msg || "";
};
const mark = (f, b) => {
  f.classList.toggle("is-invalid", b);
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  const emailVal = emailI.value.trim();
  const msgVal = msgI.value.trim();

  if (!nameI.value.trim()) {
    setErr(nameE, "Vui lòng nhập tên.");
    mark(nameI, true);
    valid = false;
  } else {
    setErr(nameE, "");
    mark(nameI, false);
  }
  if (!emailVal) {
    setErr(emailE, "Vui lòng nhập email.");
    mark(emailI, true);
    valid = false;
  } else if (badEmail(emailVal)) {
    setErr(emailE, 'Email chưa hợp lệ (cần có "@" và ".com").');
    mark(emailI, true);
    valid = false;
  } else {
    setErr(emailE, "");
    mark(emailI, false);
  }

  if (!msgVal) {
    setErr(msgE, "Vui lòng nhập tin nhắn.");
    mark(msgI, true);
    valid = false;
  } else if (msgVal.length < 10) {
    setErr(msgE, "Tin nhắn cần ít nhất 10 ký tự.");
    mark(msgI, true);
    valid = false;
  } else {
    setErr(msgE, "");
    mark(msgI, false);
  }

  //Local
  if (valid) {
    localStorage.setItem(
      "contactForm",
      JSON.stringify({
        name: nameI.value.trim(),
        email: emailVal,
        message: msgVal,
      })
    );
    ok.classList.remove("hide");
    form.reset();
    [nameI, emailI, msgI].forEach((f) => mark(f, false));
  } else {
    ok.classList.add("hide");
  }
});
