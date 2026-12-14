const {test: base} = require('@playwright/test');

const test = base.extend({

    //custome fixture
    loginpage : async function ({page},use) {
        
        //Custom fixture steup
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        await page.locator("//input[@name = 'username']").fill("Admin");
        await page.locator("//input[@name = 'password']").fill("admin123");
        await page.locator("//button[@type= 'submit']").click();        
    
        //pass the preparead page setup into the "test"
        await use(page);
        
        //close the window
        await page.evaluate(()=>window.localStorage.clear());
    
    }
})

module.exports={test};