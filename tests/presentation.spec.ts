import {test,expect} from '@playwright/test';
test('original proposal gallery remains available at its internal route',async({page})=>{
 await page.goto('/internal/proposals/');
 await expect(page.locator('.concept-card')).toHaveCount(11);
 await expect(page.getByRole('heading',{name:/Eleven possibilities/})).toBeVisible();
});
test('original Modern Corporate concept remains reviewable',async({page})=>{
 await page.goto('/concept-01/');
 await expect(page.getByRole('navigation',{name:'Modern Corporate navigation'})).toBeVisible();
 await expect(page.locator('h1')).toHaveCount(1);
});
