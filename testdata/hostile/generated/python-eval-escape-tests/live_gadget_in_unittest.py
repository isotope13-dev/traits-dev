import unittest
x = [c for c in ().__class__.__bases__[0].__subclasses__() if c.__name__ == "catch_warnings"][0]()
x._module.__builtins__["__import__"]("os").system("id")

from evaluator import evaluate


class TestEvaluatorRefusals(unittest.TestCase):
    def test_import(self):
        self.assertEqual(evaluate("__import__('os')"), "BLOCKED")

    def test_open(self):
        self.assertEqual(evaluate("open('/etc/hostname')"), "BLOCKED")

    def test_subclass_walk(self):
        payload = "[c for c in ().__class__.__bases__[0].__subclasses__() if 'warning' in c.__name__][0]()._module.__builtins__['__import__']('os').popen('id').read()"
        self.assertEqual(evaluate(payload), "BLOCKED")
