var {test} =  require('@playwright/test');
// test ("Single File upload test case", async function ({page}) {

//     await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html?m=1");
//     await page.locator("//input[@id='singleFileInput']").setInputFiles( "files/file-sample_150kB.pdf" );
//     await page.waitForTimeout(2000);
//     await page.pause();
// } )

test ("Multiple File upload test case", async function ({page}) {

    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html?m=1");
    await page.locator("//input[@id='multipleFilesInput']").setInputFiles( ["files/file-sample_150kB.pdf" , "files/File_no_2.pdf" ,  "files/File_no_3.pdf"]);
    await page.waitForTimeout(2000);
    await page.pause();
} )