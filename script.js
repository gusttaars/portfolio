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
  TECHNOLOGIES.forEach((name) => list.appendChild(createEl("li", "", name)));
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

renderTechnologies();
renderProjects();
