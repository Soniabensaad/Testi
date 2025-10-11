import BasePage from "../basePage";

export default class productPage extends BasePage{
private readonly addToCart = this.page.locator('[id="add-to-cart-sauce-labs-backpack"]');
    private readonly cartButton = this.page.locator('[class="shopping_cart_link"]')

    async addtoCart (){
        await this.clickElemment(this.addToCart)
    }
    async clickonButton (){
        await this.clickElemment(this.cartButton)
    }
}
