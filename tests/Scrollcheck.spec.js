var {test} = require('@playwright/test');
test("How to scroll a window", async function ({page}) {

    await page.goto("https://www.medimention.com/")

    //How to scroll till element
     var targetelement = page.locator("//span[text()='Need blood in a hurry?']");
     await targetelement.scrollIntoViewIfNeeded();
        await page.waitForTimeout(2000);
     
    //How to scroll till the bottom

        await page.evaluate(()=> {

            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth'
            })
        })
    
    //How to scroll to the top 
    
        await page.waitForTimeout(2000);

        await page.evaluate(()=>{
            window.scrollTo({
                top:0,
                behavior:'smooth'
            })
        })

        await page.pause()
})