function makeText(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

function renderHero(products) {
    const container = document.getElementById("hero-cards");
    container.replaceChildren();
    for (const product of products.slice(0, 4)) {
        const card = document.createElement("div");
        card.className = "hero-card";

        const img = document.createElement("div");
        img.className = "card-img-placeholder";

        const button = makeText("a", "card-btn", "Add to Cart");
        button.href = "#";

        card.append(
            img,
            makeText("p", "card-name", product.name),
            makeText("p", "card-price", formatPrice(product.price)),
            button
        );
        container.append(card);
    }
}

function renderMenu(products) {
    const grid = document.getElementById("menu-grid");
    grid.replaceChildren();
    for (const product of products) {
        const link = document.createElement("a");
        link.className = "product-link";
        link.href = "item.html?id=" + product.id;

        const card = document.createElement("div");
        card.className = "product-card";

        const img = document.createElement("div");
        img.className = "product-img-placeholder";

        card.append(img, makeText("p", "product-name", product.name));
        link.append(card);
        grid.append(link);
    }
}

async function loadMenu() {
    try {
        const products = await apiGet("/api/products");
        renderHero(products);
        renderMenu(products);
    } catch (error) {
        document.getElementById("menu-grid").textContent =
            "The menu is unavailable right now. Please try again.";
        document.getElementById("hero-cards").replaceChildren();
    }
}

loadMenu();