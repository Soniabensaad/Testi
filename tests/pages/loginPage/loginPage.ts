import BasePage from "../basePage";

export  default class LoginPage extends BasePage {
    private readonly usernameId = this.page.locator('[id="user-name"]')
    
    private readonly passwordId = this.page.locator('[id="password"]')

    protected readonly loginButton = this.page.locator('[id="login-button"]')
    

    async enterUsername (){
        await this.enterText(this.usernameId, 'standard_user')
    }
   async enterPassword() {
  await this.enterText(this.passwordId, 'secret_sauce');
}

    async clickButton(){
        await this.clickElemment(this.loginButton)
    }

}
