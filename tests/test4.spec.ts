import {test, expect} from '@playwright/test';
import { title } from 'process';

test ('Personal Note', async({page})=>{
    const notes = [ 
            {title : "Làn sóng quảng cáo 'chống AI", content : "Nhiều thương hiệu lớn đang quay lưng với trí tuệ nhân tạo, ưu tiên cảm xúc con người và yếu tố chân thực giữa thời đại ảo."},
            {title : "title 1", content : "content 1"},
            {title : "title 2", content : "content 2"},
            {title : "title 3", content : "content 3"},
            {title : "title 4", content : "content 4"},
            {title : "title 5", content : "content 5"},
            {title : "title 6", content : "content 6"},
            {title : "title 7", content : "content 7"},
            {title : "title 8", content : "content 8"},
        ];
    
    
    test.step("Navigate toi trang 4", async() =>{
        await page.goto('https://material.playwrightvn.com/');
        await page.locator("//a[@href='04-xpath-personal-notes.html']").click();
    });

    test.step("Them title va content", async() =>{
        for( const note of notes){
            await page.locator("//input[@id='note-title']").fill(note.title);
            await page.locator("//input[@id='note-content']").fill(note.content);
            await page.locator("//button[@id='add-note']").click();
        };
    
    test.step("Them title va content", async() =>{
            await page.locator("//input[@id='search']").fill("title 6");   
        });    


    });

})