import {test,expect} from '@playwright/test';
test.beforeEach(async ({page})=>{await page.goto('https://www.saucedemo.com/');});
for(const [user,success] of [['standard_user',true],['locked_out_user',false]] as const){
 test('login: '+user,async ({page})=>{
 await page.locator('#user-name').fill(user);
 await page.locator('#password').fill('secret_sauce');
 await page.locator('#login-button').click();
 if(success) await expect(page).toHaveURL(/inventory.html/);
 else await expect(page.locator('[data-test=error]')).toBeVisible();
 });
}