import subprocess
import stat
from io import StringIO
from pathlib import Path

import pandas as pd
import requests


class TaxCalculator:
    """Wraps a published batch tax calculator that reads CSV on stdin."""

    EXECUTABLE_URL = "https://taxsim.nber.org/stata/taxsim35/taxsim35-windows.exe"
    folder = Path(__file__).parent.absolute()
    executable_path = folder / "taxsim35.exe"

    def ensure_executable_is_ready(self):
        if not self.executable_path.exists():
            response = requests.get(self.EXECUTABLE_URL)
            with open(self.folder / "taxsim35.exe", "wb") as f:
                f.write(response.content)
            self.executable_path.chmod(
                self.executable_path.stat().st_mode | stat.S_IEXEC
            )

    def calculate(self, frame: pd.DataFrame) -> pd.DataFrame:
        self.ensure_executable_is_ready()
        input_csv_text = frame.to_csv(index=False)
        process = subprocess.Popen(
            [str(self.executable_path.absolute())],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
        )
        result = process.communicate(input_csv_text.encode())[0].decode()
        return pd.read_csv(StringIO(result))
