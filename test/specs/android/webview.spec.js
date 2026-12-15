describe('Web Browser Access', () => {
  before(async () => {
    // skip tutorial
    await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/btn_start_skip"]')
      .click();
    await expect($('//*[@text="Add note"]')).toBeDisplayed();
  });

  it('Access external link and verify content in the browser ', async () => {
    // click on the nav icon
    await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/icon_nav"]')
      .click()

    // click on the fb link
    await $('//*[@text="Like us on Facebook"]').click()

    // wait until the browser context is available
    await driver.waitUntil(async () => {
      const contexts = await driver.getContexts();
      return contexts.length > 1;
    }, { timeout: 30000, timeoutMsg: 'Timed out waiting for the browser context' });

    // switch to webview chrome context
    await driver.switchContext('WEBVIEW_chrome')

    // assert the profile image is displayed
    const profileImg = await $('img[alt="Profile photo of ColorNote"]');
    await expect(profileImg).toBeDisplayed()

    // switch back to app
    await driver.switchContext('NATIVE_APP')
    await driver.back()

    // continue with the app stuff..
    await $('//*[@text="Notes"]').click();
    const addNoteText = await $('//*[@text="Add note"]')
    await expect(addNoteText).toBeDisplayed()
  });
});