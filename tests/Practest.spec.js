var {test} = require('@playwright/test');

test ("Login in the orangeHRM website & click on the dashboard options", async function ({page}) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("//input[@placeholder='Username']").fill("Admin");
    await page.waitForTimeout(2000);

    await page.locator("//input[@placeholder='Password']").fill("admin123");
    await page.waitForTimeout(2000);

    await page.locator("//button[text()=' Login ']").click()
    await page.waitForTimeout(2000);

    await page.locator("//span[text() ='Admin']").click();
    await page.waitForTimeout(2000);

    await page.locator("//span[text() ='PIM']").click();
    await page.waitForTimeout(2000);

    await page.locator("//span[text() ='Leave']").click();
    await page.waitForTimeout(2000);


})