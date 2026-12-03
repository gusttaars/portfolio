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
      createEl("p", "projects__empty", "Meus projetos estão em desenvolvimento e aparecem aqui assim que ficarem prontos. Enquanto isso, acompanhe o que já publiquei no GitHub.")
    );
    return;
  }

  PROJECTS.forEach((p) => {
    const card = createEl("article", "project");

    const head = createEl("div", "project__head");
    head.appendChild(createEl("h3", "project__title", p.title));
    if (p.status) head.appendChild(createEl("span", "project__status", p.status));
    card.appendChild(head);

    card.appendChild(createEl("p", "project__desc", p.description));

    if (p.tags && p.tags.length) {
      const tags = createEl("ul", "project__tags");
      p.tags.forEach((t) => tags.appendChild(createEl("li", "", t)));
      card.appendChild(tags);
    }

    const links = createEl("div", "project__links");
    if (p.repo) links.appendChild(createLink("Código", p.repo));
    if (p.demo) links.appendChild(createLink("Demonstração", p.demo));
    if (links.children.length) card.appendChild(links);

    container.appendChild(card);
  });
}

renderTechnologies();
renderProjects();
