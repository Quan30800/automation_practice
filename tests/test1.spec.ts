import { test, expect } from '@playwright/test';
 
test ('Register', async({page})=>{
    await test.step("Navigate to Material PlayWright page", async ({page}) => {
        await page.goto('https://material.playwrightvn.com/');
    });

     await test.step("CLick on User Registration", async ({page}) => {
        await page.locator("//a[@href='01-xpath-register-page.html']").click();
    });
    
    await test.step("Fill all information", async () => {
         await page.locator('//input[@id="username"]').fill("QUan");
        await page.locator('//input[@id="email"]').fill("QUan30082000@gmail.com");
        await page.locator('//input[@id="male"]').check();
        await page.locator('//select[@id="interests"]').selectOption("Technology");
        await page.locator('//select[@id="country"]').selectOption("United States");
        await page.locator('//input[@id="dob"]').fill("2024-02-12");
        await page.locator('//input[@id="profile"]').setInputFiles(".github/workflows/file.txt");
        await page.locator('//textarea[@id="bio"]').fill("anything");
        await page.locator('//input[@id="rating"]').fill("6");
        await page.locator('//input[@id="favcolor"]').fill("#882b2b");
        await page.locator('//span[@class="slider round"]').click();
        
    }); 

    await test.step("Click on Register button", async () => {
        await page.locator('//button[normalize-space()="Register"]').click();
    });

});
 