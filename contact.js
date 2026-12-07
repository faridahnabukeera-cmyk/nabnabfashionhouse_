
// Initialize EmailJS
emailjs.init({
    publicKey: "4AzJTsT6qGT6hKDe4"
});

// Get the contact form
const contactForm = document.getElementById("contact-form");

// Handle form submission
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const sendButton = contactForm.querySelector("button");

    sendButton.disabled = true;
    sendButton.textContent = "Sending...";

    emailjs.sendForm(
        "service_m40lasb",
        "template_omo013c",
        contactForm
    )
    .then(function() {
        alert("Your message has been sent successfully to Nabnab Fashion House!");

        contactForm.reset();
    })
    .catch(function(error) {
        console.error("EmailJS error:", error);

        alert("Sorry, your message could not be sent. Please try again.");
    })
    .finally(function() {
        sendButton.disabled = false;
        sendButton.textContent = "Send Message";
    });
});
