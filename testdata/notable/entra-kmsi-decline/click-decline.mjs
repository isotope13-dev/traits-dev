if (await visible("#KmsiCheckboxField") || (await visible("#idBtn_Back"))) {
  await page.click("#idBtn_Back");
}
