def make_options(factory):
    options = factory()
    options.add_experimental_option("excludeSwitches", ["enable-logging"])
    return options
