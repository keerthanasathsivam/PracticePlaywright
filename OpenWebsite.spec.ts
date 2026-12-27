
import { test, expect } from '@playwright/test';

test('Test Automation Practice - Form Submission', async ({ page }) => {

    // Set Timeout
    test.setTimeout(90000);

    // Open Website
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(1000);

    // Enter Name
    await page.getByRole('textbox', { name: 'Enter Name' }).fill('keerthana');

    // Enter Email
    await page.getByRole('textbox', { name: 'Enter EMail' }).fill('abc@01gmail.com');

    // Enter Phone
    await page.getByRole('textbox', { name: 'Enter Phone' }).fill('9991234308');

    // Enter Address
    await page.getByRole('textbox', { name: 'Address:' }).fill('Erode');

    // Select Gender
    await page.getByRole('radio', { name: 'Female' }).check();

    // Select Day
    await page.getByRole('checkbox', { name: 'Sunday' }).check();

    // Select Country
    await page.getByLabel('Country:').selectOption('india');

    // Select Multiple Colors
    await page.getByLabel('Colors:').selectOption(['green', 'white', 'blue']);

    // Select Sorted List
    await page.getByLabel('Sorted List:').selectOption('dog');

    // First Date Picker
    await page.locator('#datepicker').scrollIntoViewIfNeeded();
    await page.locator('#datepicker').click();
    await page.waitForTimeout(1000);
    await page.getByRole('link', { name: '25', exact: true }).click();

    // Second Date Picker
    await page.locator('#txtDate').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.locator('#txtDate').click();
    await page.waitForTimeout(1000);
    await page.getByRole('link', { name: '26', exact: true }).click();

    // Start Date
    await page.getByPlaceholder('Start Date').scrollIntoViewIfNeeded();
    await page.getByPlaceholder('Start Date').fill('2026-12-27');

    // End Date
    await page.getByPlaceholder('End Date').fill('2026-12-31');

    // Final Submit
    const submitButton = page.locator('#post-body-1307673142697428135')
        .getByRole('button', { name: 'Submit' });

    await submitButton.scrollIntoViewIfNeeded();
    await submitButton.click();

    // Wait
    await page.waitForTimeout(1000);

});
