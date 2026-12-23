import { type Locator, type Page} from '@playwright/test';

export class LoginPage{
    readonly page:Page;
    readonly username:Locator;
    readonly password:Locator;
    readonly loginButton:Locator;

    constructor(page: Page)
    {
        this.page =page;
        this.username = page.locator('[date-test="username"]');
        this.password = page.locator('[date-test="password"]');
        this.loginButton = page.locator('[date-test="login-button"]');

    }

    async goto()
    {
        await this.page.goto("https://www.saucedemo.com/");
    }


    async login(user: string, pwd: string)
    {
        await this.username.fill(user);
        await this.password.fill(pwd);
        await this.loginButton.click();

    }
    

}