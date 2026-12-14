var {test} =  require('@playwright/test');
test ("Check all mouse actions", async function ({page}) {

   await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html?m=1");
   
   await page.pause();
   await page.locator("//button[@name='start']").click();
   await page.waitForTimeout(2000);

   //Double click
   await page.locator("//button[text() = 'Copy Text']").dblclick();
    await page.waitForTimeout(2000);

    //hover

    await page.locator("//button[text() = 'Point Me']").hover();
    await page.waitForTimeout(2000);

    //drag & drop

    var source = page.locator("//p[text() = 'Drag me to my target']");
    var target = page.locator("//p[text() = 'Drop here']");

    await source.dragTo(target);

})

test("Check right click mouse function" , async function ({page}) {
    
    await page.goto("https://vinothqaacademy.com/mouse-event/");

    await page.locator("//button[text()='Right Click Me']").click({button:'right'})
    await page.waitForTimeout(2000);
  
})