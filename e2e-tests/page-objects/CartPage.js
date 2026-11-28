exports.CartPage = class CartPage {
  constructor(page, catalogData = {}) {
    this.page = page;
    this.productName = catalogData.productName || "Acme Sticker";
    this.addToCartBtnLoc = page.getByRole("button", { name: /add to cart/i });
    this.productInCartLoc = page.locator("aside").getByText(this.productName);
  }

  async addToCart() {
    await this.addToCartBtnLoc.click();
  }
};
