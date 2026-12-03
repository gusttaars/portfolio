const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function createLink(label, url) {
  const a = createEl("a", "", label);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

function renderTechnologies() {
  const list = document.getElementById("tech-list");
  TECHNOLOGIES.forEach((name, index) => {
    const li = createEl("li", "", name);
    li.style.setProperty("--i", index);
    list.appendChild(li);
  });
}

function renderProjects() {
  const container = document.getElementById("projects");

  if (PROJECTS.length === 0) {
    container.appendChild(
      createEl("p", "projects__empty", "Meus projetos aparecem aqui assim que ficarem prontos. Enquanto isso, veja o que já publiquei no GitHub.")
    );
    return;
  }

  PROJECTS.forEach((p) => {
    const card = createEl("article", p.image ? "project" : "project project--text-only");

    if (p.image) {
      const shot = createLink("", p.image);
      shot.className = "project__shot";
      shot.title = "Abrir a imagem ampliada";
      const img = document.createElement("img");
      img.src = p.image;
      img.alt = p.imageAlt || p.title;
      img.loading = "lazy";
      shot.appendChild(img);
      card.appendChild(shot);
    }

    const body = createEl("div", "project__body");
    if (p.status) body.appendChild(createEl("span", "project__status", p.status));
    body.appendChild(createEl("h3", "project__title", p.title));
    body.appendChild(createEl("p", "project__desc", p.description));

    if (p.tags && p.tags.length) {
      const tags = createEl("ul", "project__tags");
      p.tags.forEach((t) => tags.appendChild(createEl("li", "", t)));
      body.appendChild(tags);
    }

    const links = createEl("div", "project__links");
    if (p.repo) links.appendChild(createLink("Ver código", p.repo));
    if (p.demo) links.appendChild(createLink("Ver demonstração", p.demo));
    if (links.children.length) body.appendChild(links);

    card.appendChild(body);
    container.appendChild(card);
  });
}

// Texto que se escreve sozinho no início da página
function startTyping() {
  const el = document.getElementById("typed");
  if (!el || reducedMotion) return;

  const phrases = ["Estudante de Engenharia de Software", "Dev Python em formação", "Automação de processos"];
  let phrase = 0;
  let count = 0;
  let deleting = false;

  function tick() {
    const text = phrases[phrase];
    count += deleting ? -1 : 1;
    el.textContent = text.slice(0, count);

    let delay = deleting ? 28 : 60;
    if (!deleting && count === text.length) {
      deleting = true;
      delay = 1800;
    } else if (deleting && count === 0) {
      deleting = false;
      phrase = (phrase + 1) % phrases.length;
      delay = 350;
    }
    setTimeout(tick, delay);
  }

  el.textContent = "";
  setTimeout(tick, 900);
}

// Elementos que aparecem ao rolar a página
function setupReveal() {
  const items = document.querySelectorAll(".block > *:not(#projects):not(.tech), .project, .tech");
  items.forEach((el) => { if (!el.classList.contains("tech")) el.classList.add("reveal"); });

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  items.forEach((el) => observer.observe(el));
}

// Botões "Copiar" do contato
function setupCopyButtons() {
  document.querySelectorAll(".copy").forEach((button) => {
    button.addEventListener("click", async () => {
      const original = button.textContent;
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = "Copiado";
        button.classList.add("is-done");
      } catch (error) {
        button.textContent = "Erro ao copiar";
      }
      setTimeout(() => {
        button.textContent = original;
        button.classList.remove("is-done");
      }, 1800);
    });
  });
}

renderTechnologies();
renderProjects();
startTyping();
setupReveal();
setupCopyButtons();
