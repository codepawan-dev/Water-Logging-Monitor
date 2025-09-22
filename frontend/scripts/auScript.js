async function changeInput(e) {
    e.preventDefault(); // prevent page reload
  
    const name = document.getElementById('name').value;
    const phno = document.getElementById('phno').value;
    const authority = document.getElementById('authority').value;
    const gmail = document.getElementById('gmail').value;
  
    if (!name || !phno || !authority || !gmail) {
      alert("❌ Fill all the details!");
      return;
    }
  
    try {
      const res = await fetch("/api/authority/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: authority, password: phno }) // Using phno as password
      });
  
      const data = await res.json();
  
      if (res.ok) {
        alert("✅ Verified! Redirecting to dashboard...");
        window.location.href = "/dashboard";
      } else {
        alert("❌ Verification failed: " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Server error");
    }
  }
  