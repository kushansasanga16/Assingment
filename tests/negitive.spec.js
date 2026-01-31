import { test, expect } from '@playwright/test';

test.describe('Singlish to Sinhala - 10 Negative Functional Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
    });

    async function verifyNegativeTranslation(page, inputSinglish, expectedOutput) {
        const inputArea = page.getByPlaceholder('Input Your Singlish Text Here.');
        const outputElement = page.locator('div').filter({ hasText: /^Sinhala$/ }).locator('..').locator('div').nth(1);

        await inputArea.fill('');
        await inputArea.type(inputSinglish, { delay: 50 });

        await expect(async () => {
            const actualText = await outputElement.innerText();
            expect(actualText.trim()).toBe(expectedOutput);
        }).toPass({ timeout: 10000 });
    }

    // NEGATIVE TEST CASES

    test('Neg_Fun_0001: Empty input handling', async ({ page }) => {
        const inputArea = page.getByPlaceholder('Input Your Singlish Text Here.');
        const outputElement = page.locator('div').filter({ hasText: /^Sinhala$/ }).locator('..').locator('div').nth(1);
        await inputArea.clear();
        
        await expect(outputElement).toBeEmpty();
    });

    test('Neg_Fun_0002: PastTense', async ({ page }) => {
        await verifyNegativeTranslation(page, 'api iiyee udheema nuwara eliya trip ekak giyaa.', 'අපි ඊයේ උදේම නුවර එලිය trip එකක් ගියා.');
    });

    test('Neg_Fun_0003: Chat_Shorthand', async ({ page }) => {
        await verifyNegativeTranslation(page, 'thx machan.', 'thanks මචන්.'); 
    });

    test('Neg_Fun_0004: mail_Glitch', async ({ page }) => {
        await verifyNegativeTranslation(page, 'email eka gpasindu47@gmail.com ekata yavanna!', 'email එක gpasindu47@gmail.com එකට යවන්න!');
    });

    test('Neg_Fun_0005: Stress_No_Spaces', async ({ page }) => {
        await verifyNegativeTranslation(page, 'mamaanuradhapurayanavaa.', 'මමanuradhapuraයනවා.');
    });

    test('Neg_Fun_0006: URL_Path_Corruption', async ({ page }) => {
        await verifyNegativeTranslation(page, 'http://test.com/path.', 'http://test.com/path.'); 
    });

    test('Neg_Fun_0007: Abbrev_Full_Stop', async ({ page }) => {
        await verifyNegativeTranslation(page, 'mama u.S.A yanavaa.','මම U.S.A යනවා.');
    });

    test('Neg_Fun_0008: Case_Sensitivity_Error', async ({ page }) => {
        await verifyNegativeTranslation(page, 'MAMA gedhara YANAVA.', 'මම ගෙදර යනවා');
    });

    test('Neg_Fun_0009: Multi_Symbol_Stress', async ({ page }) => {
        await verifyNegativeTranslation(page, '!@#$%^&*()_+', '');
    });

    test('Neg_Fun_0010: Mid_Word_Case_Clash', async ({ page }) => {
        await verifyNegativeTranslation(page, 'mama panSALATA yanavaa.', 'මම පන්සලට යනවා.');
    });

});
