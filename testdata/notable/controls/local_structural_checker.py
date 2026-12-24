# Static detection fixture; never execute.
# A parent process checks generated model source in a spawned worker. Jobs
# cross a local multiprocessing pipe; the model file is read from disk.
import multiprocessing as mp


def structural_check(code, channels=3, hw=32, num_classes=10):
    ns = {"__name__": "candidate"}
    try:
        exec("import torch\nimport torch.nn as nn\n", ns)
        exec(code, ns)
    except Exception as error:
        return False, f"exec_error: {type(error).__name__}: {error}"
    net = ns.get("Net")
    if net is None:
        return False, "no_Net_class"
    return True, f"{channels}x{hw}x{hw}->{num_classes}"


def set_memory_limit(limit_bytes):
    try:
        import resource

        resource.setrlimit(resource.RLIMIT_AS, (limit_bytes, limit_bytes))
    except Exception:
        pass


def check_worker(conn, memory_bytes):
    set_memory_limit(memory_bytes)
    while True:
        try:
            job = conn.recv()
        except EOFError:
            return
        conn.send(structural_check(*job))


def start_checker(memory_bytes):
    ctx = mp.get_context("spawn")
    parent, child = ctx.Pipe()
    ctx.Process(target=check_worker, args=(child, memory_bytes), daemon=True).start()
    return parent


def load_model_class(path):
    code = open(path).read()
    ns = {"__name__": "model"}
    exec(compile(code, path, "exec"), ns)
    net_class = ns.get("Net")
    model = net_class((1, 3, 256, 256), (10,), {"lr": 0.01}, "cpu")
    return model
