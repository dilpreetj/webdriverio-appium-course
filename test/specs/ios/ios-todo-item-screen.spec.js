import ListScreen from '../../screenobjects/ios/list.screen.js';
import ItemScreen from '../../screenobjects/ios/item.screen.js';

describe('Todo Item', () => {
  before(async () => {
    // Create TODO List
    await ListScreen.createListBtn.click();
    await ListScreen.listNameInput.addValue("Things to do today");
    await ListScreen.createBtn.click();
    await expect(await ListScreen.listNameField("Things to do today")).toBeExisting();
    await ListScreen.listNameField("Things to do today").click();
  });

  it('Create a Todo Item', async () => {
    // Create Todo Item
    await ItemScreen.createItem.click();
    await ItemScreen.title.addValue("Buy groceries");
    await ItemScreen.createBtn.click();

    // assertion
    await expect(await ItemScreen.getByAccessibility("Buy groceries")).toBeExisting();
  });
});
