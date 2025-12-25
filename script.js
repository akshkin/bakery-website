const heroText = document.getElementById("hero-text");
const subscribeForm = document.getElementById("subscribe-form");
const subscribedText = document.getElementById("subscribed-text");
const subscribeButton = document.getElementById("subscribe-button");
const contactForm = document.getElementById("contact-form");
const contactButton = document.getElementById("contact-button");
const contactSuccessText = document.getElementById("contact-success-text");

if (heroText) {
	setTimeout(() => {
		heroText.style.transform = "translate(0%)";
		heroText.style.transition = "transform 2s ease-in-out";
	}, 300);
}

// subscribe form
if (subscribeForm) {
	subscribeForm.addEventListener("submit", (e) => {
		e.preventDefault();
		subscribeButton.innerHTML = `<i style="color: white" class="fa fa-spinner fa-spin"></i>`;
		setTimeout(() => {
			subscribeForm.style.display = "none";
			subscribedText.style.display = "block";
			subscribedText.style.animation = "fadeIn 3s forwards ease";
		}, 1000);
	});
}

if (contactForm) {
	contactForm.addEventListener("submit", (e) => {
		e.preventDefault();
		contactButton.innerHTML = `<i style="color: white" class="fa fa-spinner fa-spin"></i>`;
		setTimeout(() => {
			contactForm.style.display = "none";
			contactSuccessText.style.display = "block";
			contactSuccessText.style.animation = "fadeIn 3s forwards ease";
			contactButton.textContent = "Send";
		}, 1000);
	});
}
