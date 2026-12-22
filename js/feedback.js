import { API } from "./config.js";

function addToQuickFind() {
    document.getElementById("sendFeedbackButton").classList.add('hidden');
    const message = document.getElementById("feedback").value.trim();

    if (!message) {
        alert("Please write some feedback before sending.");
        document.getElementById("sendFeedbackButton").classList.remove('hidden');
        return;
    }

    fetch(`${API}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
    }).then(
        async (response) => {
            if (!response.ok) throw new Error(`${response.status} ${await response.text()}`);
            console.log("Feedback sent successfully!", response.status);
            alert("Thank you for your feedback!");
            document.getElementById("feedback").value = '';
            document.getElementById("sendFeedbackButton").classList.remove('hidden');
        })
        .catch(err => {
            console.error("Error sending feedback:", err);
            alert("Failed to send feedback. Try again later.");
            document.getElementById("sendFeedbackButton").classList.remove('hidden');
        });
}

document.getElementById("sendFeedbackButton").addEventListener("click", addToQuickFind);
