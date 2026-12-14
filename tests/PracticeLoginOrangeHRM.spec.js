var{test} = require("@playwright/test");
test("first test case for username & password input in orange hrm" , async function ({page}) {
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForTimeout(2000);
    
    await page.locator("//input[@name='username']").fill("kishan");
    await page.waitForTimeout(2000);
    
    await page.locator("//input[@name= 'password']").fill("gautam");
    await page.waitForTimeout(2000);
    
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(2000);

})
