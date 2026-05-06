function nextQuestion(currentNum) {
    if (currentNum === 1) {
        document.querySelector('.survey-question').style.display = 'none';
        document.getElementById('q2').style.display = 'block';
    } else if (currentNum === 2) {
        document.getElementById('q2').style.display = 'none';
        document.getElementById('q3').style.display = 'block';
    }
}

function finishSurvey() {
    const container = document.getElementById('survey-container');
    container.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h3 style="color: #d4a5a5;">Thank You! 💖</h3>
            <p>Your feedback helps us make Kylie Cosmetics better for you.</p>
        </div>
    `;
}
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    let isValid = true;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (name.trim() === "") {
        document.getElementById('nameError').innerHTML = "Name is required!";
        isValid = false;
    } else {
        document.getElementById('nameError').innerHTML = "";
    }

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById('emailError').innerHTML = "Enter a valid email (must include @ and .)";
        isValid = false;
    } else {
        document.getElementById('emailError').innerHTML = "";
    }

    if (isValid) {
        alert("Thank you, " + name + "! Your message has been sent.");
        document.getElementById('contactForm').reset();
    }
});