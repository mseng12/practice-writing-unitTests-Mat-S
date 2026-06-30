const cart = require("../cart");

test("adds an item to the cart", () => {
    let shoppingCart = {};

    cart.addItem(shoppingCart, "apples", 3);

    expect(shoppingCart).toEqual({ apples: 3 });
});

test("does not add item with negative quantity", () => {
    let shoppingCart = {};

    cart.addItem(shoppingCart, "apples", -2);

    expect(shoppingCart).toEqual({});
});

test("does not add item with quantity of 0", () => {
    let shoppingCart = {};

    cart.addItem(shoppingCart, "apples", 0);

    expect(shoppingCart).toEqual({});
});

test("removes an item from the cart", () => {
    let shoppingCart = {
        apples: 3,
        bread: 2
    };

    cart.removeItem(shoppingCart, "apples");

    expect(shoppingCart).toEqual({ bread: 2 });
});

test("handles removing an item not in the cart", () => {
    let shoppingCart = {
        apples: 3
    };

    cart.removeItem(shoppingCart, "milk");

    expect(shoppingCart).toEqual({ apples: 3 });
});

test("removes the last item from the cart", () => {
    let shoppingCart = {
        apples: 3
    };

    cart.removeItem(shoppingCart, "apples");

    expect(shoppingCart).toEqual({});
});

test("gets total number of items", () => {
    let shoppingCart = {
        apples: 3,
        bread: 2,
        milk: 1
    };

    expect(cart.getTotalItems(shoppingCart)).toBe(6);
});

test("gets total from an empty cart", () => {
    let shoppingCart = {};

    expect(cart.getTotalItems(shoppingCart)).toBe(0);
});

test("gets total with large quantities", () => {
    let shoppingCart = {
        apples: 1000,
        bread: 2000,
        milk: 3000
    };

    expect(cart.getTotalItems(shoppingCart)).toBe(6000);
});