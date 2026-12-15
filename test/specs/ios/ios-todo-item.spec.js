import ListScreen from '../../screenobjects/ios/list.screen.js';

describe('Todo Item', () => {
  it('Create a Todo Item', async () => {
    // Create TODO List
    await ListScreen.createListBtn.click();
    await ListScreen.listNameInput.addValue("Things to do");
    await ListScreen.createBtn.click();

    await expect(await ListScreen.listNameField("Things to do")).toBeExisting();

    // Create Todo Item
    await $("~Things to do").click();
    await $$("//*[@name='Create item']")[0].click();
    await $('//*[@value="Title"]').addValue("Buy groceries");
    await $("~Create").click();

    // assertion
    await expect(await $("~Buy groceries")).toBeExisting();
  });
});
