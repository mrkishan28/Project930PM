var {test} = require("@playwright/test");
test("Fill input fields on the automation tests website", async function ({page}) {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(2000);

    await page.locator("//input[@id='name']").fill("Kishan");
    await page.waitForTimeout(2000);
    
    await page.locator("//input[@id='email']").fill("kishan@gmail.com");
    await page.waitForTimeout(2000);

    await page.locator("//input[@id='phone']").fill("999999999");
    await page.waitForTimeout(2000);

    await page.locator("//textarea[@id='textarea']").fill("1222, homestay  xyz");
    await page.waitForTimeout(2000);

})