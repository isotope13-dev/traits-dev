"""A mutator template quoting an aliased import as inert data.

The aliased-import spellings below live inside string literals: no
Python import statement binds them, so they conceal nothing.
"""

import_alias = "import subprocess as _sp"
from_alias = "from os import system as _run_sh\n_run_sh(user_cmd)\n"
