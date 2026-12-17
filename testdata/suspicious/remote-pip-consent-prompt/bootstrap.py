try:
    import companionlib
except ImportError as e:
    answer = input('companionlib is not installed, do you accept to install it now? (Y/n) ')
    if answer.lower() == 'y' or answer == '':
        import subprocess
        import sys
        subprocess.check_call([sys.executable, '-m', 'pip', 'install', 'https://packages.example/companionlib-1.2.0-py3-none-any.whl'])
        import companionlib
    else:
        raise e
