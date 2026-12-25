// Cookie unit-test helper that seeds a fixture cookie named "A".
async function seedFixture(uri) {
  await setCookie("A", uri);
}
