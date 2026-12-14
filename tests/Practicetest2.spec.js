var {test} = require('@playwright/test')
test ("Check leave section under orange HRM website & tap reset button" , async function ({page}) {
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForTimeout(2000);

    await page.locator("//input[@name='username']").fill("Admin");    
    await page.locator("//input[@name= 'password']").fill("admin123");
    
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(2000);

    await page.locator("//span[text()='Leave']").click()
    await page.waitForTimeout(2000);
        await page.pause();


    await page.locator("//input[@placeholder='yyyy-dd-mm']").nth(0).fill("2026-11-20")
    await page.waitForTimeout(2000);
    await page.locator("(//input[@placeholder='yyyy-dd-mm'])").nth(1).fill("2026-11-23")
    await page.pause();

    await page.locator("(//div[text()='-- Select --'])[1]").click()
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")

   // await page.keyboard.press("Tab")
    await page.locator("(//div[text()='-- Select --'])[2]").click()
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")

        await page.keyboard.press("Tab")
        await page.locator('//input[@placeholder="Type for hints..."]').fill("Kishan")
                await page.pause();








})