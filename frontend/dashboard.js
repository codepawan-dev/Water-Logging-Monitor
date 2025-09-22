document.addEventListener("DOMContentLoaded", async () => {
    const tableBody = document.querySelector("#reportsTable tbody");

    try {
        const res = await fetch("/api/users");
        const reports = await res.json();

        if (!reports.length) {
            tableBody.innerHTML = `<tr><td colspan="6" class="text-center">No reports yet</td></tr>`;
            return;
        }

        tableBody.innerHTML = "";

        reports.forEach((report, idx) => {
            const weatherDesc = report.weather?.weather?.[0]?.description || "N/A";
            const temp = report.weather?.main?.temp !== undefined ? report.weather.main.temp + "°C" : "N/A";

            const row = `
          <tr>
            <td>${idx + 1}</td>
            <td>${report.name}</td>
            <td>${report.phno}</td>
            <td>${report.location}</td>
            <td>${weatherDesc} (${temp})</td>
            <td>${new Date(report.createdAt).toLocaleString()}</td>
          </tr>
        `;
            tableBody.insertAdjacentHTML("beforeend", row);
        });
    } catch (err) {
        console.error("Error loading reports:", err);
        tableBody.innerHTML = `<tr><td colspan="6" class="text-center text-danger">Failed to load reports</td></tr>`;
    }
});
