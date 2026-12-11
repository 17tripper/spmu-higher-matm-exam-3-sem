const state = {
  catalog: null,
  group: "all",
  current: null,
};

const list = document.querySelector("#list");
const article = document.querySelector("#article");
const chips = document.querySelector("#chips");
const query = document.querySelector("#q");

marked.setOptions({ gfm: true, breaks: false });

function pad(n) {
  return String(n).padStart(2, "0");
}

function protectMath(markdown) {
  const blocks = [];
  const put = (match) => {
    const token = `MATHTOKEN${blocks.length}END`;
    blocks.push(match);
    return token;
  };
  const saved = markdown
    .replace(/\$\$[\s\S]+?\$\$/g, put)
    .replace(/(?<!\\)\$[^\n$]+?\$/g, put);
  return { saved, blocks };
}

function restoreMath(html, blocks) {
  return html.replace(/MATHTOKEN(\d+)END/g, (_, i) => blocks[Number(i)]);
}

function renderMarkdown(markdown) {
  const { saved, blocks } = protectMath(markdown);
  const html = restoreMath(marked.parse(saved), blocks);
  article.innerHTML = html;
  if (window.renderMathInElement) {
    window.renderMathInElement(article, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
      ],
      throwOnError: false,
    });
  }
  article.querySelectorAll("a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    const file = href.split("/").pop();
    if (/^\d\d\.md$/.test(file) || file === "shpargalka.md") {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        openTicket(file.replace(".md", ""));
      });
    }
  });
}

async function openTicket(id) {
  const key = id === "shpargalka" ? "shpargalka" : pad(Number(id));
  const file = `${key}.md`;
  state.current = key;
  history.replaceState(null, "", `#/${id}`);
  article.innerHTML = "<p class='placeholder'>Открываю билет…</p>";
  const response = await fetch(`bilety/${file}`);
  if (!response.ok) {
    article.innerHTML = "<p>Билет не найден.</p>";
    return;
  }
  renderMarkdown(await response.text());
  paintList();
  article.scrollIntoView({ behavior: "smooth", block: "start" });
}

function paintChips() {
  const items = [{ id: "all", title: "Все" }, ...state.catalog.groups];
  chips.innerHTML = "";
  items.forEach((group) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = group.title;
    button.setAttribute("aria-pressed", String(state.group === group.id));
    button.addEventListener("click", () => {
      state.group = group.id;
      paintChips();
      paintList();
    });
    chips.appendChild(button);
  });
}

function visibleTickets() {
  const text = query.value.trim().toLowerCase();
  return state.catalog.tickets.filter((ticket) => {
    const group = state.catalog.groups.find((item) => ticket.n >= item.from && ticket.n <= item.to);
    if (state.group !== "all" && group.id !== state.group) return false;
    if (!text) return true;
    return String(ticket.n) === text || ticket.title.toLowerCase().includes(text) || pad(ticket.n).includes(text);
  });
}

function paintList() {
  list.innerHTML = "";
  visibleTickets().forEach((ticket) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ticket";
    const active = state.current === pad(ticket.n);
    if (active) button.setAttribute("aria-current", "true");
    button.innerHTML = `<b>${pad(ticket.n)}</b><span>${ticket.title}</span>`;
    button.addEventListener("click", () => openTicket(ticket.n));
    list.appendChild(button);
  });
  if (!list.children.length) {
    list.innerHTML = "<p class='placeholder'>Такого билета нет. Сотрите запрос или выберите «Все».</p>";
  }
}

async function start() {
  const response = await fetch("bilety/catalog.json");
  state.catalog = await response.json();
  paintChips();
  paintList();
  const hash = location.hash.replace("#/", "");
  if (hash) openTicket(hash);
}

query.addEventListener("input", paintList);
query.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const first = visibleTickets()[0];
  if (first) openTicket(first.n);
});

start();
