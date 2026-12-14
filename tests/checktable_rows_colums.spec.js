var  test = require('@playwright/test');
test ("how to check table data & print the data", async function ({page}) {

    await page.goto("https://testautomationpractice.blogspot.com/2018/09/automation-form.html");

    var table = await page.locator("//table[@id='taskTable']");
    var rows = await table.locator("tr");

    console.log(await rows.count());

    for(var i=0; i<await rows.count(); i++){
        var cols = await rows.nth(i).locator("th,td");
        var output = "";

        for (var  j=0; j<await cols.count(); j++){

            output += await cols.nth(j).innerText() + " | ";   }

            console.log(output);
    };
})