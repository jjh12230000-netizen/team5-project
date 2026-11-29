const nav = document.querySelector("header nav");
const pages = [
  ["udt.html", "UDT/SEAL"],
  ["udt-history.html", "UDT 연혁"],
  ["ssu.html", "SSU"],
  ["ssu-history.html", "SSU 연혁"],
  ["compare.html", "한눈에 비교"]
];

for (const [file, label] of pages) {
  const link = document.createElement("a");
  link.href = file;
  link.textContent = label;
  nav.append(link);
}

const current = location.pathname.split("/").pop() || "index.html";
for (const link of nav.querySelectorAll("a")) {
  if (link.getAttribute("href") === current) {
    link.setAttribute("aria-current", "page");
  }
}

const finder = document.querySelector("#finder");
if (finder) {
  finder.hidden = false;
  const topic = finder.querySelector("select");
  const link = finder.querySelector("a");

  function updateTopic() {
    link.href = topic.value;
    link.textContent = topic.selectedOptions[0].textContent + " 보기";
  }

  topic.addEventListener("change", updateTopic);
  updateTopic();
}

const form = document.querySelector(".filters");
if (form) {
  const group = form.querySelector("select");
  const search = form.querySelector("input");
  const rows = document.querySelectorAll("#records tbody tr");
  const status = document.querySelector("#result");

  function updateRows() {
    const term = search.value.trim().toLowerCase();
    let count = 0;

    for (const row of rows) {
      const sameGroup = !group.value || row.dataset.group === group.value;
      const hasTerm = row.textContent.toLowerCase().includes(term);
      row.hidden = !(sameGroup && hasTerm);
      if (!row.hidden) count += 1;
    }

    status.textContent = count ? count + "개 항목" : "일치하는 항목이 없습니다.";
  }

  form.hidden = false;
  group.addEventListener("change", updateRows);
  search.addEventListener("input", updateRows);
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("reset", () => setTimeout(updateRows, 0));
  updateRows();
}