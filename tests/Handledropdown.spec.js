var {test} = require('@playwright/test');
test("handle dropdown, select options from a dropdown", async function ({page}) {

    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html?m=1");
    await page.waitForTimeout(2000);

    // This case will work when dropdown has "Select" html tag & different options inside it
    
    const dropdown = page.locator("//select[@id='country']")

    await dropdown.scrollIntoViewIfNeeded();

        await page.pause()

    //how to work with the value
    await dropdown.selectOption({value : 'france' })
    await page.waitForTimeout(2000);
    
    //how to work with the visible text

    await dropdown.selectOption("Australia")
    await page.waitForTimeout(2000);

    //How to work with the index
    await dropdown.selectOption({index:8})

})