import { test, expect } from '@playwright/test';

test ('Product_Page', async({page}) => {

    await test.step("Navigate to Material-Product", async() =>{
        await page.goto('https://material.playwrightvn.com/');
     await page.locator("//a[@href='02-xpath-product-page.html']").click();
    });

    await test.step("Click on 1st Product ", async() =>{
        await page.locator("//button[@data-product-id='1']").dblclick();
    });
     
    await test.step("Click on 2nd Product ", async() =>{
        await page.locator("//button[@data-product-id='1']").click({ clickCount: 3 });
    });
     
     
    await test.step("Click on 2nd Product ", async() =>{
        await page.locator("//button[@data-product-id='3']").click();
    });
     
}
);