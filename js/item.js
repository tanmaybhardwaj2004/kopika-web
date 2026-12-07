async function loadItem() {
    const page = document.querySelector(".item-page");
    const id = new URLSearchParams(window.location.search).get("id");

    if (!/^\d+$/.test(id || "")) {
        page.textContent = "This drink is unavailable right now.";
        return;
    }

    try {
        const product = await apiGet("/api/products/" + id);

        document.title = product.name + " | KOPI-KA";
        document.getElementById("crumb-name").textContent = product.name;
        document.getElementById("item-title").textContent = product.name;
        document.getElementById("item-price").textContent = formatPrice(product.price);
        document.getElementById("add-cart-btn").textContent =
            "Add to Cart \u00a0•\u00a0 " + formatPrice(product.price);

        const desc = document.getElementById("item-desc");
        if (product.description) {
            desc.textContent = product.description;
        } else {
            desc.remove();
        }

        const badge = document.querySelector(".badge");
        if (badge) {
            badge.remove();
        }
    } catch (error) {
        page.textContent = "This drink is unavailable right now.";
    }
}

loadItem();