import {test } from '@playwright/test';
import { MyAccountPage } from './Myaccount';
import { getLoginToken } from './API-calls/getLoginToken';
import { adminDetails } from './API-calls/userDetails'; 

test.only("My Account using cookie injection and mocking cookie request", async ({ page }) => {

    const loginToken = await getLoginToken(adminDetails.username, adminDetails.password);   

    await page.route("**/api/user**", async (route, request) => {
        await route.fulfill({
            status: 500,
            contentType: 'application/json',   
            body: JSON.stringify({message: "Playwright error from mocking"})  
        });
    });
    const myAccount = new MyAccountPage(page);
    await myAccount.visit();
    await page.evaluate((loginTokenInsideBrowserCode) => {
        document.cookie = "token=" + loginTokenInsideBrowserCode;
    }, loginToken);
    await myAccount.visit();
    await myAccount.waitForPageHeading();
    await myAccount.waitForErrorMessage();
})  