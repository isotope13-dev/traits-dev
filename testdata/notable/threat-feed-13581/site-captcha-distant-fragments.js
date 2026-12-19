// Contest page helpers.
function pickPractice(problems) {
    return problems[Math.floor(Math.random() * problems.length)];
}
function renderRankTable(rows) {
    const body = document.querySelector("#rank-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.score || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderStatusTable(rows) {
    const body = document.querySelector("#status-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.verdict || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderProblemTable(rows) {
    const body = document.querySelector("#problem-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.title || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderContestTable(rows) {
    const body = document.querySelector("#contest-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.start || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderUserTable(rows) {
    const body = document.querySelector("#user-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.rating || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderMailTable(rows) {
    const body = document.querySelector("#mail-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.subject || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderBoardTable(rows) {
    const body = document.querySelector("#board-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.name || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderBadgeTable(rows) {
    const body = document.querySelector("#badge-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.color || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderNoticeTable(rows) {
    const body = document.querySelector("#notice-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.date || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderReplyTable(rows) {
    const body = document.querySelector("#reply-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.author || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderImageTable(rows) {
    const body = document.querySelector("#image-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.caption || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderSourceTable(rows) {
    const body = document.querySelector("#source-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.language || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderThemeTable(rows) {
    const body = document.querySelector("#theme-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.accent || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderExportTable(rows) {
    const body = document.querySelector("#export-table tbody");
    body.replaceChildren();
    for (const row of rows) {
        const line = document.createElement("tr");
        const label = document.createElement("td");
        label.textContent = row.format || "-";
        line.appendChild(label);
        body.appendChild(line);
    }
}
function renderSubmitForm(form) {
    form.innerHTML += '<div id="CaptchaElement"><img id="CaptchaImage" alt="code"><input id="vcode"></div>';
    document.querySelector("#CaptchaImage").src = "/vcode.php";
}
function readBoard() {
    return Number(document.querySelector("#board-id").value);
}
const tools = [{name: "Dev-C++", url: "https://downloads.course.example/devcpp-setup.exe"}];
document.querySelector("#tools").addEventListener("click", () => {
    location.href = tools[0].url;
});
