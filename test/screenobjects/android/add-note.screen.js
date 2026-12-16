class AddNoteScreen {
  async saveNote() {
    await driver.back();
    await driver.back();
  }
  get viewNote() {
    return $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/view_note"]');
  }
  get editBtn() {
    return $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_btn"]');
  }
  get noteBody() {
    return $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_note"]');
  }
  get noteHeading() {
    return $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_title"]');
  }
  get textEditing() {
    return $('//*[@text="Editing"]');
  }
  get textOption() {
    return $('//*[@text="Text"]');
  }
  get addNoteTxt() {
    return $('//*[@text="Add note"]');
  }
  get skipBtn() {
    return $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/btn_start_skip"]');
  }
}
export default new AddNoteScreen();
