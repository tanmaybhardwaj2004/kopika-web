async function apiGet(path) {
    const response = await fetch(path);
    if (!response.ok) {
        throw new Error("Request failed: " + response.status);
    }
    return response.json();
}

function formatPrice(price) {
    return "Rp " + new Intl.NumberFormat("id-ID").format(price);
}