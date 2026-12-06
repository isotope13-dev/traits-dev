from jupyterlab_commands_toolkit.tools import execute_command

async def open_notebook(path):
    return await execute_command("docmanager:open", {"path": path})
