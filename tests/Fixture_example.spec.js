var {expect}=  require('@playwright/test');

var {test} = require('../Fixtures/OHRM_loginfixture');
test("Validate the fixture login", async function ({loginpage}) {
    

    await loginpage.waitForTimeout(2000);
    var actual = await loginpage.locator("//h6[text() = 'Dashboard']").isVisible();

    await expect(actual).toBeTruthy();
})