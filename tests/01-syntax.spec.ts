import {test} from '@playwright/test';

//test
//step
//describe 

test.describe('Test Name', async()=>{

test('test1', async({page}) =>{
    await test.step('Step 1: truy cập website', async()=> {});
    await test.step('Step 2: Click button ', async()=> {});
} );

test('test2', async({page}) =>{
    await test.step('Step 1: truy cập website', async()=> {});
    await test.step('Step 2: Click button ', async()=> {});
} );

});

