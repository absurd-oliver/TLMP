import { EMAILJS } from "./config.js";

emailjs.init({ publicKey: EMAILJS.publicKey });

function addToQuickFind() {
    document.getElementById("sendFeedbackButton").classList.add('hidden');
    const name = 'TLMP feedback';
    const title = `Totally Legit Movie Player (feedback)`;
    const message = document.getElementById("feedback").value.trim();

    if (!message) {
        alert("Please write some feedback before sending.");
        document.getElementById("sendFeedbackButton").classList.remove('hidden');
        return;
    }

    const templateParams = {
        name: name,
        title: title,
        message: message
    };

    emailjs.send(EMAILJS.service, EMAILJS.template, templateParams).then(
        (response) => {
            console.log("Feedback sent successfully!", response.status, response.text);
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
