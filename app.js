
async function loadDashboard() {
  const status = document.getElementById("status");

  try {
    const response = await fetch("./data.csv");

    if (!response.ok) {
      throw new Error("Could not find data.csv");
    }

    const csv = await response.text();
    const rows = parseCSV(csv);
    const headers = rows.shift();

    const data = rows
      .filter(row => row.length === headers.length)
      .map(row =>
        Object.fromEntries(headers.map((header, i) => [header, row[i]]))
      );

    if (data.length === 0) {
      throw new Error("No survey records found");
    }

    const total = data.length;
    const hesitant = data.filter(row =>
      ["Yes", "Sometimes"].includes(row.hesitation_frequency)
    ).length;

    const average = data.reduce(
      (sum, row) => sum + Number(row.confidence_score_1_to_5), 0
    ) / total;

    document.getElementById("total").textContent = total;
    document.getElementById("hesitation").textContent =
      `${hesitant} (${Math.round(hesitant / total * 100)}%)`;
    document.getElementById("confidence").textContent =
      `${average.toFixed(2)} / 5`;

    const reasons = {};
    data.forEach(row => {
      row.hesitation_reasons.split(";").forEach(reason => {
        const key = reason.trim();
        if (key) reasons[key] = (reasons[key] || 0) + 1;
      });
    });

    renderBars("reasons", reasons, total);

    const environments = {};
    data.forEach(row => {
      const key = row.comfortable_practice_environment.trim();
      if (key) environments[key] = (environments[key] || 0) + 1;
    });

    renderBars("environments", environments, total);

    const confidence = {};
    data.forEach(row => {
      const key = row.confidence_score_1_to_5.trim();
      confidence[key] = (confidence[key] || 0) + 1;
    });

    renderBars("confidenceChart", confidence, total);

    const gradualYes = data.filter(
      row => row.believes_gradual_practice_would_help === "Yes"
    ).length;

    document.getElementById("gradual").textContent =
      `${gradualYes} out of ${total} students believe gradual practice could help.`;

    status.textContent = `Successfully loaded ${total} survey responses.`;
  } catch (error) {
    status.textContent = `Error: ${error.message}. Please check data.csv and run a local server.`;
    console.error(error);
  }
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let insideQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (char === '"' && insideQuotes && text[i + 1] === '"') {
      field += '"';
      i++;
    } else if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === "," && !insideQuotes) {
      row.push(field);
      field = "";
    } else if ((char === "\n" || char === "\r") && !insideQuotes) {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      if (row.some(value => value.trim() !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }

  row.push(field);
  if (row.some(value => value.trim() !== "")) rows.push(row);

  return rows;
}

function renderBars(elementId, values, total) {
  const container = document.getElementById(elementId);
  container.innerHTML = "";

  Object.entries(values)
    .sort((a, b) => b[1] - a[1])
    .forEach(([label, count]) => {
      const percentage = (count / total) * 100;

      const item = document.createElement("div");
      item.className = "bar-row";

      const heading = document.createElement("div");
      heading.className = "bar-label";

      const name = document.createElement("span");
      name.textContent = label;

      const value = document.createElement("strong");
      value.textContent = `${count} (${percentage.toFixed(0)}%)`;

      heading.append(name, value);

      const bar = document.createElement("div");
      bar.className = "bar";

      const fill = document.createElement("div");
      fill.className = "fill";
      fill.style.width = `${percentage}%`;

      bar.appendChild(fill);
      item.append(heading, bar);
      container.appendChild(item);
    });
}

loadDashboard();
