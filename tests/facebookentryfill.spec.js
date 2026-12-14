 var {test} = require("@playwright/test");
 test ("Fill email & password for the facebook website", async function ({page}) {
   
   // Login page fields test
   //await page.goto("https://www.facebook.com/");
   //  await page.waitForTimeout(2000);

   //  await page.locator("//input[@name='email']").fill("kishan@gmail.com");
   //  await page.waitForTimeout(2000);

   //  await page.locator("//input[@name='pass']").fill("asdfghjkl")
   //  await page.waitForTimeout(2000);
    
   // registration page fields test.
      await page.goto("https://www.facebook.com/reg/?entry_point=aymh");
      await page.waitForTimeout(2000);

      await page.locator("(//input[@type='text'])[1]").fill("Kishan");

      await page.locator("(//input[@type='text'])[2]").fill("gautam");
      await page.waitForTimeout(2000);

 })