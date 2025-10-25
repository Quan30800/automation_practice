import {test, expect} from '@playwright/test';

test ('To_do_list', async({page})=>{
    await test.step("Navigate to page", async()=>{
        await page.goto('https://material.playwrightvn.com/');
        await page.locator("//a[@href='03-xpath-todo-list.html']").click();
    });

    await test.step("them so tu 1-100", async()=>{
        for( let i = 1; i <= 100 ;i++ ) {
        await page.locator('//input[@id="new-task"]').fill('Todo' + i );
        await page.locator('//button[@id="add-task"]').click();
    }
    });

    await test.step("xoa tat ca todo co so le ", async()=>{
        page.on('dialog', async dialog => {    //handle dialogs
            await dialog.accept();
        })

        for( let i = 1; i <= 100 ;i++ ) {
            if(i%2 !== 0){
                await page.locator(`//button[@id="todo-${i}-delete"]`).click();
                }
            }
    });
});

