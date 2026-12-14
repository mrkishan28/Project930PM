var {test} = require ("@playwright/test");
// test ("Login to orange HRM & fill admin section form", async function ({page}) {

//     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//     await page.locator("//input[@name='username']").fill('Admin');
//     await page.locator("//input[@name='password']").fill("admin123");
// await page.waitForTimeout(2000);

//     await page.locator("//button[text()=' Login ']").click();

//     await page.locator("//span[text()='Admin']").click();
//     await page.waitForTimeout(2000);

//     //await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill("KK@hive")

//     //await page.pause();

//     var admin_username_field = page.locator("//input[@class='oxd-input oxd-input--active']");    
//     await admin_username_field.nth(1).fill("KK@hive");

//     await page.waitForTimeout(2000);
//     //await page.locator("(//div[text()='-- Select --'])[1]").click();
//     var admin_dropdownselection_field = page.locator("//div[text()= '-- Select --']")

//     await admin_dropdownselection_field.nth(0).click();
//     await page.keyboard.press("ArrowDown");
//     await page.keyboard.press("Enter");
//     await page.waitForTimeout(2000);

//     await page.locator("//input[@placeholder='Type for hints...']").fill("Kishan");
//     await page.waitForTimeout(2000);

//     await page.keyboard.press("Tab");
//     //await admin_dropdownselection_field.nth(1).click();
//     await page.waitForTimeout(3000);

//     await page.keyboard.press("ArrowDown");
//     await page.keyboard.press("Enter")

//     await page.locator("//button[text()=' Reset ']").click();
//     await page.waitForTimeout(2000);

// })

test ("Check input fields under add user flow under admin section of orange HRM", async function ({page}) {
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator("//input[@name='username']").fill('Admin');
    await page.locator("//input[@name='password']").fill("admin123");
    await page.waitForTimeout(2000);

    await page.locator("//button[text()=' Login ']").click();

    await page.locator("//span[text()='Admin']").click();
    await page.waitForTimeout(2000);

    await page.locator("//button[text()= ' Add ']").click();
    //await page.waitForTimeout(2000);
    
    await page.pause();
    var  dropdown = page.locator("//div[text()= '-- Select --']");
    console.log(await dropdown.count());
    await dropdown.nth(0).click();

    await page.waitForTimeout(2000);
    
    // await page.keyboard.press("ArrowDown");
    // await page.keyboard.press("ArrowDown");
    // await page.keyboard.press("Enter")

    await page.getByRole("option").nth(1).click();

    await page.keyboard.press("Tab");
    await page.locator("//input[@placeholder='Type for hints...']").fill("Jane");
    await page.getByRole("option").nth(0).click();
    await page.waitForTimeout(2000);

    //await page.keyboard.press("Tab");
    //await dropdown.nth(1).click();
    await page.locator("(//div[text()= '-- Select --'])[1]").click();
    await page.getByRole("option").nth(1).click();
    await page.waitForTimeout(2000);

    await page.keyboard.press("Tab")
    //await page.locator("//input[@class='oxd-input oxd-input--active']").nth(1).fill("Kishan");
    await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill("Kishan")
    await page.waitForTimeout(2000);


    await page.keyboard.press("Tab")
    await page.locator("//input[@type='password']").nth(0).fill("Kishan@123");
    await page.keyboard.press("Tab")
    await page.locator("//input[@type='password']").nth(1).fill("Kishan@123");

    await page.keyboard.press("Tab")
    await page.locator("//button[text()=' Cancel ']").click()
    await page.waitForTimeout(1000);

})


// test (" Fill personal information under my info section of orange HRM website", async function ({page}) {

//     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//     await page.locator("//input[@name='username']").fill('Admin');
//     await page.locator("//input[@name='password']").fill("admin123");
//     await page.waitForTimeout(2000);

//     await page.locator("//button[text()=' Login ']").click();
//     await page.waitForTimeout(2000);

//     await page.locator("//span[text()='My Info']").click();
//     await page.waitForTimeout(3000);

//     await page.locator("//input[@placeholder='First Name']").fill("Kishan")
//     await page.locator("//input[@placeholder='Middle Name']").fill("Kumar")
//     await page.locator("//input[@placeholder='Last Name']").fill("Gautam")
//     await page.waitForTimeout(2000);

//     await page.pause();
//     await page.locator("//input[@class='oxd-input oxd-input--active']").nth(1).fill("KG998877")
//     await page.waitForTimeout(2000);

//     //await page.locator("//input[@class='oxd-input oxd-input--active']").nth(2).fill("HIJ67890")
//     await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill("HIJ67890")
//     await page.waitForTimeout(2000);

//     //await page.locator("//input[@class='oxd-input oxd-input--active']").nth[3].fill("DL-21210");
//     await page.locator("(//input[@class='oxd-input oxd-input--active'])[3]").fill("DL-21210")
//     await page.waitForTimeout(2000);

//     await page.locator("//input[@placeholder='yyyy-dd-mm']").nth(0).fill("2026-27-10")
//     await page.waitForTimeout(2000);

//     await page.locator("//input[@placeholder='yyyy-dd-mm']").nth(1).fill("2000-27-10")
//     await page.waitForTimeout(2000);

//     await page.locator("//label[text()='Male']").click();

//     await page.locator("//button[text()=' Save ']").nth(0).click();
//         await page.waitForTimeout(2000);

    
// })