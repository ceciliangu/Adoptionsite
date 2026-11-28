emailjs.init({
    publicKey: "ctPdRdLbM8ihcOrpE",
});

const form = document.getElementById('inquiry_form');
const result = document.getElementById('form_status');

form.addEventListener('submit', function (e) {
    e.preventDefault();
    result.style.display = "block";
    result.innerHTML = "Sending...";

    emailjs.sendForm('service_wz8m41m', 'template_q39ymcr', form)
        .then(function () {
            result.innerHTML = "Inquiry sent!";
            form.reset();
        })
        .catch(function (error) {
            console.log(error);
            result.innerHTML = "failed to send";
        })
        .finally(function () {
            setTimeout(() => {
                result.style.display = "none";
            }, 3000);
        });
});

const adoptButtons = document.querySelectorAll('.adoptBtn');
const catInput = document.querySelector('input[name="interestedCat"]');
const messageInput = document.querySelector('textarea[name="additionalInfo"]');

adoptButtons.forEach(button => {
    button.addEventListener('click', function () {
        const cat = button.dataset.adopt;
        catInput.value = cat;
        messageInput.value = "Hi, I would like to apply to adopt " + cat + ".";
        window.location.href = '#adoptForm';
    });
});

const meetthecatsbtn = document.getElementById("cats");

meetthecatsbtn.addEventListener("click", () => {
    window.location.href = '#ourcats';
});