// marketing helper that tags outbound links with the site's referral code.
// No authorization flow is involved, so nothing rides on a binding URL.
const REFERRAL_CODE = 'partner-42'

export function referralLink(path) {
  const url = new URL(path, 'https://shop.example')
  url.searchParams.set('referral_code', REFERRAL_CODE)
  return url.toString()
}
