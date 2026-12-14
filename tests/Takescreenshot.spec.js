var {test} = require('@playwright/test')
test ("How to take screenshot", async function ({page}) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/7");
    
    //Process to add date in a screenshot name to create a difference b/w multiple screenshots
    const date = new Date();
    console.log(date);

    //toISOString is used for UTC timezone
    //const datestring = date.toISOString().replace(/:/g, '-');// After replace ':' is changed to '-' in the date 
    //await page.waitForTimeout(2000);

    //toString is used for IST(+0530) timezone
    const datestring = date.toString().replace(/:/g, '-');// After replace ':' is changed to '-' in the date 
    await page.waitForTimeout(2000);

   
    //take screenshot with date & time 
    await page.screenshot({path: 'screenshot930/full-page1'+datestring + ".png" , fullPage:true }) ;

    //take screenshot of specific element
    //await page.locator("//div[@class='orangehrm-login-slot']").screenshot({path: 'screenshot930/loginform.png'});

})