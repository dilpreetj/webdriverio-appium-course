import EditNoteScreen from '../../screenobjects/android/edit-note.screen.js';

describe('Delete Note', () => {
  before(async () => {
    await EditNoteScreen.skipTutorial();
    await EditNoteScreen.addAndSaveNote("TV shows", "Friends");
    await driver.back();
  });

  it('Delete a note & check the note in trash can', async () => {
    const note = await EditNoteScreen.firstNote.getText();
    await EditNoteScreen.firstNote.click();
    await EditNoteScreen.moreIcon.click();
    await EditNoteScreen.deleteIcon.click();
    await driver.acceptAlert();
    await EditNoteScreen.navIcon.click();
    await EditNoteScreen.trashCanItem.click();
    await expect(EditNoteScreen.firstNote).toHaveText(note);
  });
});