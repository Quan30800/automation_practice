import {test} from '@playwright/test';

test ('Basic_action', async({page})=>{
    await page.goto("https://material.playwrightvn.com/");
    //await page.locator("button").click(); => single click
    //await page.locator("button").dblclick(); => double click
    //await page.locator("button").click({button:'right}); => click chuot phai
    //await page.locator("button").click({modifier:['shift']});  => click chuot kem 1 hay nhieu bam nut khac   ['Shift', 'Ctrtl]
}
)
test ('basic_input', async({page})=>{
    await page.locator('locator').fill("anv");
});

test ('basic_input12', async({page})=>{
    await page.locator('locator').pressSequentially("anv", {delay: 100,}); 
}); // go ky tu 1 cach cham, go tung ky tu

test ('basic_input1244', async({page})=>{
    const isChecked = await page.locator('locator').isChecked();

console.log(isChecked);
}); // kiem tra xem locator co dang dc check hay ko ? tra ve true/ false


//Check radio
test ('basic_inpu23t', async({page})=>{
    const isChecked =    
    await page.locator('locator').check();
});

//Checkbox cung tuong tu nhu radio 

test ('basic_input223', async({page})=>{
    const isChecked =    
    await page.locator('locator').uncheck();
    
});

test ('selectCountr', async({page}) => {
    await page.goto("");
    await page.locator("//input[@id='abc']").selectOption("Australia");   //chon nhieu => selectOption(["A", "b"])
}) 


test ('date', async({page}) => {
    await page.goto("");

    await page.locator("//input=[@id='dob']").fill("20204-01-30")   // fill ngay thang duoi dang dd/mm/yy  => trong inout thi phai la  nam-thang-ngay
})
