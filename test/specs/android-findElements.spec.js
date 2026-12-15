describe('Android Elements Tests', () => {
  it('Find element by accessibility id', async () => {
    // find element by accessibility id
    const appOption = await $('~App');

    // click on element
    await appOption.click();

    // assertion
    const actionBar = await $('~Action Bar');
    await expect(actionBar).toBeExisting();
  })

  it('Find element by class name', async () => {
    const className = await $$('android.widget.TextView')[0];
    console.log(await className.getText());
    await expect(className).toHaveText('API Demos');
    const allTexts = await $$('android.widget.TextView');
    console.log(allTexts.length);
    await expect(allTexts).toBeElementsArrayOfSize(13);
    for (const item of allTexts) {
      console.log(await item.getText());
    }
    await expect($('~Animation')).toBeDisplayed();
  });

  xit('Find elements by Xpath', async () => {
    // xpath - (//tagname[@attribute=value])
    await $('//android.widget.TextView[@content-desc="Alert Dialogs"]').click();

    // find by resourceId
    await $('//android.widget.Button[@resource-id="io.appium.android.apis:id/select_button"]').click();

    // find by text
    await $('//android.widget.TextView[@text="Command two"]').click();

    // find by class - assertion
    const textAssertion = await $('//android.widget.TextView');
    await expect(textAssertion).toHaveText("You selected: 1 , Command two");
  });

  it('Find elements by UIAutomator', async () => {
    // find by text contains
    await $('android=new UiSelector().textContains("Alert")').click();
  });

  it('Find multiple elements', async () => {
    const expectedList = [
      'API Demos', "Access'ibility",
      'Accessibility', 'Animation',
      'App', 'Content',
      'Graphics', 'Media',
      'NFC', 'OS',
      'Preference', 'Text',
      'Views'
    ]
    const actualList = []

    // find multiple elements
    const textList = await $$('android.widget.TextView');

    // loop through them
    for (const element of textList) {
      actualList.push(await element.getText());
    }

    // assert the list
    await expect(actualList).toEqual(expectedList);
  });

  it('Working with text field', async () => {
    // access the auto complete screen
    await $('~Views').click();
    await $('//*[@text="Auto Complete"]').click();
    await $('//*[@content-desc="1. Screen Top"]').click();

    // enter the country name
    const textField = await $('//*[@resource-id="io.appium.android.apis:id/edit"]');
    await textField.addValue('Canada');

    // verify the country name
    await expect(textField).toHaveText('Canada');
  });
});