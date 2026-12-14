var {test} = require('@playwright/test');
test ("how to handle check boxes & for now select all checkboxes", async function ({page}) {
    
    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html")
    await page.waitForTimeout(2000);
     
 var checkboxlist = page.locator("//input[@class='form-check-input' and @type='checkbox']");
    for (var i=0; i< await checkboxlist.count(); i++){

        await checkboxlist.nth(i).click();
        await page.waitForTimeout(1000);
    }
    await page.waitForTimeout(2000);
    console.log("First test case done")

})

test ("How to check first & then uncheck a checkbox ", async function ({page}) {
    
    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html")
    await page.waitForTimeout(2000);

    await page.locator("//input[@id='sunday']").click();
    await page.waitForTimeout(2000);
    console.log(await page.locator("//input[@id='sunday']").isChecked());

    await page.locator("//input[@id='sunday']").click();
    await page.waitForTimeout(2000);
        
    console.log("2nd test case done")

})

test ("Handle radio buttons for now click on all radio buttons on the page", async function ({page}) {
    
    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html")
    await page.waitForTimeout(2000);

    
    var radiobuttonslist = page.locator("//input[@type='radio']");
    for (let i = 0; i < await radiobuttonslist.count(); i++){ 
        await radiobuttonslist.nth(i).click();
        await page.waitForTimeout(2000);

    }   console.log("3rd case is done ");
        await page.waitForTimeout(2000);

})

test (" Radio button selection", async function ({page}) {

    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html");
    await page.waitForTimeout(2000);

    await page.locator("//input[@id='female']").click();
    await page.waitForTimeout(2000);
    console.log("4th case is done ");
    
})


test("Click on all radio button & checkboxes on the page", async function ({page}) {
    
    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html");
    await page.waitForTimeout(2000);
    
    var radio_checkboxlist = page.locator("//input[@class='form-check-input' or @type= 'checkbox']");
            await page.waitForTimeout(1000);
       // await page.pause();
    for( var i=0; i< await radio_checkboxlist.count(); i++){
        await radio_checkboxlist.nth(i).click()
    }
        console.log("5th test case is done");
    await page.waitForTimeout(2000);

})