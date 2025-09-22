document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.querySelector("#loginForm");
    const weatherBox = document.querySelector("#weatherResult");

    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.querySelector("#name").value;
        const phno = document.querySelector("#phno").value;
        const otp = document.querySelector("#otp").value;
        const location = document.querySelector("#location").value;

        try {
            const res = await fetch("/api/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, phno, otp, location }),
            });

            const data = await res.json();
            console.log("📡 Response:", res.status, data);

            if (res.ok) {
                weatherBox.style.display = "block";
                weatherBox.innerHTML = `
            <strong>Weather in ${data.weather.name}:</strong><br>
            🌡 Temp: ${data.weather.main.temp}°C <br>
            ☁ Condition: ${data.weather.weather[0].description}
          `;
            } else {
                alert("❌ Failed to login: " + (data.message || res.status));
            }
        } catch (err) {
            console.error(err);
            alert("❌ Error submitting form");
        }
    });
});  