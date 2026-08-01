const numberFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const loadJson = async (path) => {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path}`);
  }
  return response.json();
};

const formatMoney = (value) => numberFormat.format(value);

const buildCard = ({ title, subtitle, description, tag }) => {
  const card = document.createElement("article");
  card.className = "card";

  if (tag) {
    const pill = document.createElement("div");
    pill.className = "pill";
    pill.textContent = tag;
    card.appendChild(pill);
  }

  const heading = document.createElement("h3");
  heading.textContent = title;
  card.appendChild(heading);

  if (subtitle) {
    const sub = document.createElement("p");
    sub.textContent = subtitle;
    sub.className = "subtitle";
    card.appendChild(sub);
  }

  const body = document.createElement("p");
  body.textContent = description;
  card.appendChild(body);

  return card;
};

const renderStories = (stories) => {
  const container = document.getElementById("story-list");
  stories.forEach((story) => {
    const card = buildCard({
      title: story.headline,
      subtitle: `${story.agency} • ${story.date}`,
      description: story.summary,
      tag: story.status,
    });
    container.appendChild(card);
  });
  document.getElementById("story-count").textContent = stories.length;
};

const renderCases = (cases) => {
  const container = document.getElementById("case-list");
  cases.forEach((caseItem) => {
    const card = buildCard({
      title: caseItem.case_title,
      subtitle: `${caseItem.agency} • ${caseItem.year}`,
      description: caseItem.notes,
      tag: caseItem.stage,
    });
    container.appendChild(card);
  });
  document.getElementById("case-count").textContent = cases.length;
};

const buildComparisonRows = (archives, expenditures) => {
  const rows = [];
  archives.forEach((archive) => {
    const match = expenditures.find(
      (entry) => entry.agency === archive.agency && entry.year === archive.year
    );
    if (!match) {
      return;
    }
    const delta = match.reported_total - archive.archived_total;
    const percentDelta = delta / archive.archived_total;
    const status = Math.abs(percentDelta) > 0.05 ? "alert" : "ok";
    rows.push({
      agency: archive.agency,
      year: archive.year,
      archived: archive.archived_total,
      reported: match.reported_total,
      delta,
      status,
    });
  });
  return rows;
};

const renderComparisons = (rows) => {
  const container = document.getElementById("comparison-rows");
  container.innerHTML = "";
  rows.forEach((row) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.agency}</td>
      <td>${row.year}</td>
      <td>${formatMoney(row.archived)}</td>
      <td>${formatMoney(row.reported)}</td>
      <td>${formatMoney(row.delta)}</td>
      <td class="status ${row.status}">${row.status === "alert" ? "Review" : "Aligned"}</td>
    `;
    container.appendChild(tr);
  });
  document.getElementById("discrepancy-count").textContent = rows.filter(
    (row) => row.status === "alert"
  ).length;
};

const renderSources = (sources) => {
  const container = document.getElementById("source-list");
  sources.forEach((source) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${source.name}</strong><br />${source.description}`;
    container.appendChild(li);
  });
};

const init = async () => {
  try {
    const [stories, cases, archives, expenditures, sources] = await Promise.all([
      loadJson("data/stories.json"),
      loadJson("data/cases.json"),
      loadJson("data/archives.json"),
      loadJson("data/expenditures.json"),
      loadJson("data/sources.json"),
    ]);

    renderStories(stories);
    renderCases(cases);
    const comparisons = buildComparisonRows(archives, expenditures);
    renderComparisons(comparisons);
    renderSources(sources);
  } catch (error) {
    console.error(error);
  }
};

init();
