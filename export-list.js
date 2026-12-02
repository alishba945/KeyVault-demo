function printList(download = false) {
    const records = document.getElementById("records");

    if (!records || records.rows.length === 0) {
        alert("No records available!");
        return;
    }

    const page = window.open("", "_blank");

    if (!page) {
        alert("Please allow pop-ups!");
        return;
    }

    page.document.write(`
        <html>
        <head>
        <title>KeyVault Records</title>
        <style>
        body { font-family: Arial; padding: 20px; }
        h1 { text-align: center; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #333; padding: 10px; }
        th { background: #eeeeee; }
        </style>
        </head>
        <body>
        <h1>KeyVault Records</h1>
        <p>Date: ${new Date().toLocaleDateString()}</p>
        <p>Total Records: ${records.rows.length}</p>
        <table>
        <thead>
        <tr><th>No.</th><th>Key</th><th>Value</th></tr>
        </thead>
        <tbody></tbody>
        </table>
        </body>
        </html>
    `);

    page.document.close();

    page.document.querySelector("tbody")
        .append(...Array.from(records.rows,
        row => row.cloneNode(true)));

    if (download) {
        page.alert("Select Save as PDF in print options.");
    }

    page.focus();
    page.print();
}

const exportButtons = document.createElement("div");
exportButtons.style.cssText =
"margin:20px 0;display:flex;gap:10px;flex-wrap:wrap;";

exportButtons.innerHTML = `
<button onclick="printList(true)"
style="background:#16a34a;color:white;padding:12px;border:0;border-radius:8px;">
Download List (PDF)
</button>

<button onclick="printList(false)"
style="background:#2563eb;color:white;padding:12px;border:0;border-radius:8px;">
Print List
</button>`;

const recordTable = document.getElementById("records").closest("table");
recordTable.before(exportButtons);
