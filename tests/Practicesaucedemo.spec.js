var {test} = require('@playwright/test');
test ("Testing a case for demo ecommerce website", async function ({page}) {

    await page.goto("https://www.saucedemo.com/");
    await page.waitForTimeout(2000);

    await page.locator("//input[@id='user-name']").fill("standard_user");
    await page.locator("//input[@id='password']").fill("secret_sauce");

    await page.waitForTimeout(2000);
    await page.locator("//input[@id='login-button']").click();
    await page.waitForTimeout(2000);

    await page.locator("//div[text()='Sauce Labs Backpack']").click();
    await page.waitForTimeout(2000);
    await page.locator("//button[text()='Add to cart']").click()
    await page.waitForTimeout(2000);

    await page.locator("//a[@class='shopping_cart_link']").click();
    await page.waitForTimeout(2000);
    await page.locator("//button[text()='Remove']").click()
    await page.waitForTimeout(2000);
    await page.locator("//button[text()='Continue Shopping']").click();
    await page.waitForTimeout(2000);

})