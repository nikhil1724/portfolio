document.getElementById("year").textContent = new Date().getFullYear();

const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const sectionIds = navLinks.map((link) => link.getAttribute("href")).filter(Boolean);
const sections = sectionIds
	.map((id) => document.querySelector(id))
	.filter((section) => section !== null);

function updateActiveNavLink() {
	const scrollPosition = window.scrollY + 140;
	let currentSectionId = "#home";

	for (const section of sections) {
		if (section.offsetTop <= scrollPosition) {
			currentSectionId = `#${section.id}`;
		}
	}

	navLinks.forEach((link) => {
		const isActive = link.getAttribute("href") === currentSectionId;
		link.classList.toggle("active", isActive);
	});
}

window.addEventListener("scroll", updateActiveNavLink);
window.addEventListener("load", updateActiveNavLink);
