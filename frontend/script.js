async function reviewCode() {
    const code = document.getElementById("codeInput").value;
    const output = document.getElementById("output");

    if (!code.trim()) {
        output.innerText = "❌ Please paste code first";
        return;
    }

    output.innerText = "⏳ Reviewing code...";

    try {
        const response = await fetch("http://localhost:5000/review", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code })
        });

        const data = await response.json();
        output.innerText = data.review || data.error;

    } catch (err) {
        output.innerText = "❌ Server error. Make sure the backend is running.";
    }
}