// Trial-expiry banner: a day-scale elapsed check with no regional, input, or audio behavior.
const TRIAL_KEY = 'trial-started-at'
export function trialExpired () {
  const started = Number(localStorage.getItem(TRIAL_KEY) || Date.now())
  localStorage.setItem(TRIAL_KEY, String(started))
  return Date.now() - started > 3 * 86400000
}
export function renderBanner (root) {
  if (trialExpired()) {
    root.textContent = 'Your trial has ended.'
  }
}
