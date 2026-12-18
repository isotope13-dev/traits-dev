import undetected_chromedriver as uc


def open_page(url):
    driver = uc.Chrome(headless=True)
    driver.get(url)
    return driver
