import {test, expect} from '../fixtures/testFixtures';
import {LoginPage} from '../pages/LoginPage';

test.describe('Login Test suite', () => {
    test('verify successfull login', async ({
        page,
        loginPage,
        productsPage,
    }) => {

        await loginPage.navigateToLoginPage();
        await loginPage.login(
            'standard_user',
            'secret_sauce',
        );

        await expect(productsPage.pageTitle).toHaveText('Products');
        await expect(page).toHaveURL(/inventory.html/);
    })
});

/*
test('verify invalid login', async ({
    loginPage,
}) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(
        'invalid_user',
        'wrong_password',
    );
    await expect(loginPage.errorMessage).toBeVisible();
}); */