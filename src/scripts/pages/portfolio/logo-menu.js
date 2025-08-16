class LogoMenu {
	#container = null;
	#logos = [];
	#arrowDown = null;
	#arrowRight = null;
	#step = 100;

	init() {
		this.#cacheDOMElements();
		this.#initializeLogoInteractions();
		this.#initializeArrowDownInteraction();
		this.#initializeArrowRightInteraction();
	}

	#cacheDOMElements() {
		this.#container = document.querySelector(".sidebar-logos");
		this.#logos = Array.from(document.querySelectorAll(".sidebar-logo"));
		this.#arrowDown = document.querySelector(".arrow-down");
		this.#arrowRight = document.querySelector(".arrow-right");
	}

	#initializeLogoInteractions() {
		this.#logos.forEach((logo) => {
			logo.classList.remove("active");
			logo.onclick = (e) => { e.preventDefault(); this.#clickedLogo(logo); };
		});
		if (this.#logos.length) this.#logos[0].classList.add("active");
	}

	#initializeArrowDownInteraction() {
		if (!this.#arrowDown || !this.#container) return;
		this.#arrowDown.onclick = (e) => {
			e.preventDefault();
			const maxY = this.#container.scrollHeight - this.#container.clientHeight;
			const nextY = Math.min(this.#container.scrollTop + this.#step, maxY);
			this.#container.scrollTo({ top: nextY, behavior: 'smooth' });
		};
	}

	#initializeArrowRightInteraction() {
		if (!this.#arrowRight || !this.#container) return;
		this.#arrowRight.onclick = (e) => {
			e.preventDefault();
			const maxX = this.#container.scrollWidth - this.#container.clientWidth;
			const nextX = Math.min(this.#container.scrollLeft + this.#step, maxX);
			this.#container.scrollTo({ left: nextX, behavior: 'smooth' });
		};
	}

	#clickedLogo(logo) {
		const current = this.#container.querySelector(".sidebar-logo.active");
		if (current) current.classList.remove("active");
		logo.classList.add("active");
	}
}

const logoMenu = new LogoMenu();
logoMenu.init();
