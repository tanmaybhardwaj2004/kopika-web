async function loadMenu() {
    const grid = document.getElementById("menu-grid");
    try {
        const products = await apiGet("/api/products");
        grid.replaceChildren();
        for (const product of products) {
            const card = document.createElement("div");
            card.className = "product-card";

            const img = document.createElement("div");
            img.className = "product-img-placeholder";

            const name = document.createElement("p");
            name.className = "product-name";
            name.textContent = product.name;

            card.append(img, name);
            grid.append(card);
        }
    } catch (error) {
        grid.textContent = "The menu is unavailable right now. Please try again.";
    }
}

loadMenu();