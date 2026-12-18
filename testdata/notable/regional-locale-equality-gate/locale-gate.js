// Locale branch that only compares the browser language with an equality test.
export function localeBanner() {
    if (navigator.language === 'ru-RU') {
        document.title = 'Localized';
    }
    return navigator.languages[0] !== 'en-US';
}
