describe('Todo List', () => {
  it('Create a Todo List', async () => {
    await $$('//*[@name="Create list"]')[0].click();
    await $('//*[@value="List Name"]').addValue("Things to do today");
    await $('~Create').click();

    await expect(await $("~Things to do today")).toBeExisting();
  });
});
