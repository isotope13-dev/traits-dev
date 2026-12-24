// Lists the device crash reports for the support export. Reads names only.
function listCrashReports() {
    let files = Bridge.getContentsOfDir('/var/mobile/Library/Logs/CrashReporter/');
    let matches = [];
    for (let file of files) {
        if (file.includes('SpringBoard')) {
            matches.push(file);
        }
    }
    return matches;
}
