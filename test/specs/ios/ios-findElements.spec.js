import { $, $$, expect, driver } from '@wdio/globals';

describe('iOS Elements Tests', () => {
  it('Find element by accessibility id', async () => {
    await $('~Alert Views').click();
    await $('~Simple').click();
    await expect(await driver.getAlertText()).toContain('A Short Title Is Best');
    await driver.acceptAlert();
  });

  it('Dismiss an alert', async () => {
    await $('~Okay / Cancel').click();
    const text = await driver.getAlertText();
    await expect(text).toContain('A Short Title Is Best');
    await driver.dismissAlert();
  });

  it('Find element by tag name', async () => {
    const text = await $$('XCUIElementTypeStaticText')[0];
    console.log(await text.getText());
    const textElements = await $$('XCUIElementTypeStaticText');
    for (const element of textElements) {
      console.log(await element.getText());
    }
  });

  it('find element by xpath', async () => {
    // xpath - (//tagname[@attribute=value])

    // await $('//XCUIElementTypeStaticText[@name="Alert Views"]').click();
    // await $('//XCUIElementTypeStaticText[@label="Simple"]').click();

    await $('//*[@name="Alert Views"]').click();
    await $('//*[@label="Simple"]').click();
    await expect(await driver.getAlertText()).toContain("A Short Title Is Best");
  });

  it('find element by class chain', async () => {
    // const alertText = '**/XCUIElementTypeStaticText[`label == "Alert Views"`]';
    const alertText = '**/XCUIElementTypeStaticText[`label CONTAINS "Alert"`]';
    await $$(`-ios class chain:${alertText}`)[0].click();
    await $('//*[@label="Simple"]').click();
    await expect(await driver.getAlertText()).toContain("A Short Title Is Best");
  });

  it('find element by predicate string', async () => {
    // const alertText = 'label == "Alert Views"';
    const alertText = 'value BEGINSWITH[c] "alert"';
    await $$(`-ios predicate string:${alertText}`)[0].click();
    await $('//*[@label="Simple"]').click();
    await expect(await driver.getAlertText()).toContain("A Short Title Is Best");
  });

  it('Exercise: Enter text in the search field', async () => {
    await $('~Search').click();
    await $('~Default').click();

    await $('//XCUIElementTypeSearchField').addValue("I love this course!");
    await expect($('//XCUIElementTypeSearchField')).toHaveAttribute("value");

    await $('~Clear text').click();
    await expect($('//XCUIElementTypeSearchField')).not.toHaveAttribute("value");
  });
});
