async function changeInput(event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phno = document.getElementById('phno').value.trim();
    const otp = document.getElementById('otp').value.trim();
    const location = document.getElementById('location').value.trim();

    if (!name || !phno || !otp || !location) {
        alert("Fill all the details!");
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, phno, otp, location })
        });
        const data = await response.json();
        alert(data.message);
    } catch (err) {
        alert("Error: " + err.message);
    }
}
