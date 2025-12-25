const productsGrid = document.querySelector(".cupcake-products-grid");
const cakesProductsGrid = document.querySelector(".cake-products-grid");
const spinner = document.querySelector(".spinner");
const tabs = document.querySelectorAll(".tab");
const cupcakeTab = document.getElementById("cupcakes-tab");
const weddingCakesTab = document.getElementById("weddingCakes-tab");
const sortSelect = document.getElementById("sort");
const sortContainer = document.querySelector(".sort-products");
const errorText = document.getElementById("product-error-text");

let desserts;
let currentCategory = "cupcakes";
let products = [];

getData();

sortSelect.addEventListener("change", sortProducts);

function sortProducts() {
	const sortingParameter = sortSelect.value;
	switch (sortingParameter) {
		case "price_asc":
			products = products.sort((a, b) => a.price - b.price);
			break;
		case "price_desc":
			products = products.sort((a, b) => b.price - a.price);
			break;
		case "name":
			products = products.sort((a, b) => a.name.localeCompare(b.name));
			break;
		case "null":
			products = [...products];
			break;
		default:
			products = [...products];
			break;
	}
	renderProducts(currentCategory);
}

// handle tabs
tabs.forEach((tab) => {
	tab.addEventListener("click", () => {
		tabs.forEach((t) => t.classList.remove("active-tab"));
		tab.classList.add("active-tab");
		const category = tab.getAttribute("data-tab");
		setCategory(category);
	});
});

async function getData() {
	spinner.style.display = "block";
	try {
		const response = await fetch("./dummyData.json");
		const data = await response.json();
		desserts = data;
		products = desserts[currentCategory];
		renderProducts();
		sortContainer.style.display = "block";
	} catch (error) {
		console.error("Error fetching data:", error);
		errorText.style.display = "block";
	} finally {
		spinner.style.display = "none";
	}
}

function setCategory(category) {
	currentCategory = category;
	products = desserts[currentCategory];
	if (sortSelect.value) {
		sortProducts();
	} else {
		renderProducts();
	}
}

function renderProducts() {
	productsGrid.innerHTML = "";
	cakesProductsGrid.innerHTML = "";

	products.forEach((dessert) => {
		const { name, price, picture } = dessert;
		const productCard = document.createElement("div");
		const formattedPrice = new Intl.NumberFormat(navigator.language, {
			style: "currency",
			currency: "SEK",
		})
			.format(price)
			.slice(0, -3); //remove decimal

		productCard.classList.add(`${currentCategory}-card`);
		productCard.innerHTML = `
			<img src="${picture}" alt="${name}" class="product-image" />
			<div class="product-info">
				<h3>${name}</h3>
				<p>${currentCategory === "cupcakes" ? price : `from ${formattedPrice}`} kr</p>
			</div>
		`;
		currentCategory === "cupcakes"
			? productsGrid.appendChild(productCard)
			: cakesProductsGrid.appendChild(productCard);
	});
}
