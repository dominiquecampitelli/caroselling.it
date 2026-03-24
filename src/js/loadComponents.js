async function loadComponent(id, file) {
  try {
    const res = await fetch(file);
    const html = await res.text();
    document.getElementById(id).innerHTML = html;
  } catch (error) {
    console.error(`Erro ao carregar ${file}`, error);
  }
}

function initMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");

  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
  });
}

async function init() {
  await loadComponent("header", "src/components/sections/header.html");
  await loadComponent("hero", "src/components/sections/hero.html");
  await loadComponent("resume", "src/components/sections/resume.html");
  await loadComponent("services", "src/components/sections/services.html");
  await loadComponent("clients", "src/components/sections/clients.html");
  await loadComponent("awards", "src/components/sections/awards.html");
  await loadComponent("letters", "src/components/sections/letters.html");
  await loadComponent("contact", "src/components/sections/contact.html");
  await loadComponent("footer", "src/components/sections/footer.html");

  initMenu();
}

document.addEventListener("DOMContentLoaded", init);
