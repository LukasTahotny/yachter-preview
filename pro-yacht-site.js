const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".site-nav");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});

const params = new URLSearchParams(location.search);
const interest = params.get("zaujem");

function selectValue(control, value) {
  const match = Array.from(control.options).some((option) => option.value === value);
  if (match) control.value = value;
  return match;
}

document.querySelectorAll(".request-form").forEach((form) => {
  if (interest && !selectValue(form.elements.interest, interest)) {
    selectValue(form.elements.destination, interest);
  }

  form.querySelectorAll("button[type=submit]").forEach((button) => { button.disabled = false; });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const lines = [
      ["Meno", form.elements.name.value],
      ["E-mail", form.elements.email.value],
      ["Telefón", form.elements.phone.value],
      ["Záujem", form.elements.interest.value && form.elements.interest.selectedOptions[0].text],
      ["Destinácia", form.elements.destination.value && form.elements.destination.selectedOptions[0].text],
      ["Termín", form.elements.date.value],
      ["Počet osôb", form.elements.people.value],
      ["Správa", form.elements.message.value]
    ];
    const message = ["Dobrý deň, mám záujem o plavbu cez PRO YACHT CHARTER.", "",
      ...lines.filter(([, value]) => value.trim()).map(([label, value]) => label + ": " + value.trim())
    ].join("\n");

    const onWhatsApp = event.submitter?.value === "whatsapp";
    const status = form.querySelector(".form-status");
    status.textContent = onWhatsApp
      ? "Dopyt sa otvorí vo WhatsAppe. Skontrolujte a odošlite ho v aplikácii."
      : "Dopyt sa otvorí vo vašej e-mailovej aplikácii. Skontrolujte a odošlite ho.";
    status.hidden = false;
    location.href = onWhatsApp
      ? form.dataset.whatsapp + "?text=" + encodeURIComponent(message)
      : "mailto:" + form.dataset.email + "?subject=" + encodeURIComponent("Dopyt na plavbu") + "&body=" + encodeURIComponent(message);
  });
});

const officeMap = document.querySelector(".office-map");
officeMap?.addEventListener("toggle", () => {
  if (!officeMap.open || officeMap.querySelector("iframe")) return;

  const map = document.createElement("iframe");
  map.title = "Sídlo PRO YACHT CHARTER v Martine";
  map.src = officeMap.dataset.map;
  map.referrerPolicy = "no-referrer";
  officeMap.append(map);
});
