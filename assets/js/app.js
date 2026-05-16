
function addToCart(productName, price) {
    // simple popup alert simulating cart add
    alert(`🛒 ${productName} added to cart!\nPrice: $${price.toFixed(2)}\nYou can proceed to checkout.`);
    console.log(`[Cart] ${productName} - $${price}`);
}