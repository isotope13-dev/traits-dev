import traceback
from urllib.request import urlopen

def report():
    # traceback.format_stack() is documentation, not a call.
    urlopen("https://docs.google.com/forms/d/e/0123456789abcdef/viewform")

# Report remains uncalled; viewing a form is not submitting one.
