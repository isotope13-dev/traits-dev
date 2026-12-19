const commitIfChanged = `git add -A\ngit commit --quiet -m "upgrade"`;
const pushTask = `git push --quiet --force-with-lease -u origin HEAD`;
const readyTask = `gh pr ready`;
