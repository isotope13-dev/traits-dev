TASK_NAME = "wallet_scan"

def dispatch_task(execute_command):
    return execute_command(TASK_NAME)
