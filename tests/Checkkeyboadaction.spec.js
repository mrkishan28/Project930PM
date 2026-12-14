var {test} = require('@playwright/test');
test ("check keyboard actions copy/paste/tab ", async function ({page}) {
    
    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html?m=1")
        await page.pause();

    await page.locator("//input[@id='name']").fill("kishan");
    await page.waitForTimeout(2000);

    await page.keyboard.press("Meta+A");
        await page.waitForTimeout(2000);

        await page.keyboard.press("Meta+C");
        await page.waitForTimeout(2000);

        await page.keyboard.press("Tab")
        await page.keyboard.press("Meta+V");

        await page.pause();

})