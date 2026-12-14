interface Testimonial {
	heading: readonly [string, string];
	quote: string;
	author: string;
}

function initializeHeader() {
	const header = document.querySelector<HTMLElement>('[data-site-header]');
	const toggle = header?.querySelector<HTMLButtonElement>('.menu-toggle');
	const menu = header?.querySelector<HTMLElement>('#mobile-menu');

	if (!header || !toggle || !menu) return;

	let previousScrollY = window.scrollY;
	let scrollUpdatePending = false;
	let menuCloseTimer = 0;

	const menuIsOpen = () => toggle.getAttribute('aria-expanded') === 'true';
	const desktopViewport = window.matchMedia('(min-width: 961px)');
	const closeMenu = (restoreFocus = false) => {
		window.clearTimeout(menuCloseTimer);
		menu.classList.remove('is-open');
		toggle.setAttribute('aria-expanded', 'false');
		toggle.setAttribute('aria-label', 'Open menu');
		document.body.classList.remove('menu-open');
		menuCloseTimer = window.setTimeout(() => {
			if (!menuIsOpen()) menu.hidden = true;
		}, 280);
		if (restoreFocus) toggle.focus();
	};

	desktopViewport.addEventListener('change', (event) => {
		if (!event.matches || !menuIsOpen()) return;
		closeMenu();
		header.querySelector<HTMLAnchorElement>('.site-header__brand')?.focus();
	});

	window.addEventListener('scroll', () => {
		if (scrollUpdatePending) return;
		scrollUpdatePending = true;

		window.requestAnimationFrame(() => {
			const currentScrollY = window.scrollY;
			const scrollDelta = currentScrollY - previousScrollY;

			if (currentScrollY <= header.offsetHeight || menuIsOpen()) {
				header.classList.remove('site-header--hidden');
				previousScrollY = currentScrollY;
			} else if (Math.abs(scrollDelta) >= 4) {
				header.classList.toggle('site-header--hidden', scrollDelta > 0);
				previousScrollY = currentScrollY;
			}

			scrollUpdatePending = false;
		});
	}, { passive: true });

	toggle.addEventListener('click', () => {
		if (menuIsOpen()) {
			closeMenu();
			return;
		}

		window.clearTimeout(menuCloseTimer);
		menu.hidden = false;
		toggle.setAttribute('aria-expanded', 'true');
		toggle.setAttribute('aria-label', 'Close menu');
		document.body.classList.add('menu-open');
		header.classList.remove('site-header--hidden');
		window.requestAnimationFrame(() => {
			if (menuIsOpen()) menu.classList.add('is-open');
		});
		menu.querySelector<HTMLAnchorElement>('a[href]')?.focus();
	});

	menu.addEventListener('click', (event) => {
		if ((event.target as HTMLElement).closest('a[href]')) closeMenu();
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && menuIsOpen()) {
			closeMenu(true);
			return;
		}
		if (event.key !== 'Tab' || !menuIsOpen()) return;

		const links = [...menu.querySelectorAll<HTMLAnchorElement>('a[href]')];
		const firstLink = links[0];
		const lastLink = links[links.length - 1];

		if (event.shiftKey && document.activeElement === firstLink) {
			event.preventDefault();
			lastLink?.focus();
		} else if (!event.shiftKey && document.activeElement === lastLink) {
			event.preventDefault();
			firstLink?.focus();
		}
	});

	document.addEventListener('pointerdown', (event) => {
		if (menuIsOpen() && !header.contains(event.target as Node)) closeMenu();
	});
}

function initializeScrollReveals() {
	const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
	if (!targets.length) return;

	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reduceMotion || !('IntersectionObserver' in window)) {
		targets.forEach((target) => target.classList.add('is-revealed'));
		document.documentElement.classList.remove('has-scroll-reveal');
		return;
	}

	const observer = new IntersectionObserver((entries, currentObserver) => {
		entries.forEach(({ isIntersecting, target }) => {
			if (!isIntersecting) return;
			const revealTarget = target as HTMLElement;
			const delay = Number(revealTarget.dataset.revealDelay);
			if (Number.isFinite(delay) && delay > 0) {
				revealTarget.style.setProperty('--reveal-delay', `${delay}ms`);
			}
			revealTarget.classList.add('is-revealed');
			currentObserver.unobserve(revealTarget);
		});
	}, {
		threshold: 0.12,
		rootMargin: '0px 0px -8% 0px',
	});

	targets.forEach((target) => observer.observe(target));
}

function animateSlide(element: HTMLElement, direction: 'previous' | 'next') {
	element.style.setProperty('--testimonial-slide-offset', direction === 'previous' ? '-20px' : '20px');
	element.classList.remove('is-animating');
	void element.offsetWidth;
	element.classList.add('is-animating');
}

function updateTestimonialHeading(heading: HTMLElement, lines: readonly [string, string]) {
	const lineBreak = document.createElement('br');
	heading.replaceChildren(document.createTextNode(lines[0]), lineBreak, document.createTextNode(lines[1]));
}

function initializeTestimonialSliders() {
	document.querySelectorAll<HTMLElement>('[data-testimonial-slider]').forEach((slider) => {
		let items: Testimonial[];
		try {
			items = JSON.parse(slider.dataset.testimonials ?? '[]') as Testimonial[];
		} catch {
			return;
		}

		const heading = slider.parentElement?.querySelector<HTMLElement>('.testimonial-feature__heading');
		const headingText = heading?.querySelector<HTMLElement>('#testimonial-heading');
		const content = slider.querySelector<HTMLElement>('[data-testimonial-content]');
		const quote = slider.querySelector<HTMLElement>('blockquote');
		const author = slider.querySelector<HTMLElement>('.testimonial-slider__author');
		const previous = slider.querySelector<HTMLButtonElement>('[data-testimonial-prev]');
		const next = slider.querySelector<HTMLButtonElement>('[data-testimonial-next]');
		const dots = [...slider.querySelectorAll<HTMLButtonElement>('[data-testimonial-dot]')];

		if (!items.length || !heading || !headingText || !content || !quote || !author || !previous || !next || !dots.length) return;

		let current = 0;
		const show = (index: number, direction: 'previous' | 'next') => {
			current = (index + items.length) % items.length;
			const item = items[current];
			updateTestimonialHeading(headingText, item.heading);
			quote.textContent = item.quote;
			author.textContent = item.author;
			animateSlide(heading, direction);
			animateSlide(content, direction);

			dots.forEach((dot, dotIndex) => {
				const isCurrent = dotIndex === current;
				dot.classList.toggle('is-current', isCurrent);
				if (isCurrent) dot.setAttribute('aria-current', 'true');
				else dot.removeAttribute('aria-current');
			});
		};

		previous.addEventListener('click', () => show(current - 1, 'previous'));
		next.addEventListener('click', () => show(current + 1, 'next'));
		dots.forEach((dot, index) => {
			dot.addEventListener('click', () => show(index, index < current ? 'previous' : 'next'));
		});
	});
}

function initializeContactForms() {
	document.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach((form) => {
		const status = form.querySelector<HTMLElement>('[data-form-status]');
		const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
		const label = form.querySelector<HTMLElement>('[data-submit-label]');

		form.addEventListener('submit', async (event) => {
			event.preventDefault();
			if (!form.reportValidity()) return;

			const endpoint = form.dataset.endpoint;
			if (!endpoint) {
				if (status) status.textContent = 'Online form submission is not configured yet. Please email Marion directly.';
				return;
			}

			if (button) button.disabled = true;
			if (label) label.textContent = 'Sending…';
			if (status) status.textContent = 'Sending your message…';

			try {
				const response = await fetch(endpoint, {
					method: 'POST',
					body: new FormData(form),
					headers: { Accept: 'application/json' },
				});
				if (!response.ok) throw new Error('The contact service returned an error.');

				form.reset();
				if (status) status.textContent = 'Your message has been sent.';
			} catch {
				if (status) status.textContent = 'We could not send your message. Please email Marion directly.';
			} finally {
				if (button) button.disabled = false;
				if (label) label.textContent = 'Send Message';
			}
		});
	});
}

initializeHeader();
initializeScrollReveals();
initializeTestimonialSliders();
initializeContactForms();
