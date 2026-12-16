import {test, expect} from '../fixtures/testFixtures';
import {LoginPage} from '../pages/LoginPage';
import loginData from '../test-data/loginData.json';

test.describe('Login Test suite', () => {
    test('verify successfull login', async ({
        page,
        loginPage,
        productsPage,
    }) => {

        await loginPage.navigateToLoginPage();
        await loginPage.login(loginData.validUser.username, loginData.validUser.password);

        await expect(productsPage.pageTitle).toHaveText('Products');
        await expect(page).toHaveURL(/inventory.html/);
    })
});

test('verify invalid login', async ({
    loginPage,
}) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginData.invalidUser.username, loginData.invalidUser.password);
    await expect(loginPage.errorMessage).toBeVisible();
}); 