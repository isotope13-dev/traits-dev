// Near miss: timezone used for display formatting and a plain zone check, with
// a looping ambient audio track and no day-scale delay gate.
var fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Moscow', hour: '2-digit' });
function label(d) { return fmt.format(d); }
var zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
if (zone === 'America/New_York') {
  var ambient = document.createElement('audio');
  ambient.src = 'ambient/rain.mp3';
  ambient.loop = true;
  document.body.appendChild(ambient);
  ambient.play();
}
module.exports = { label: label };
