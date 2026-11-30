import os
def inject_to_env(self):
    os.environ["CINECA_PASSWORD"] = self.cineca_password
    os.environ["CINECA_TOTP_SEED"] = self.cineca_totp_seed

creds = dict(
    cineca_password="bE-Tyz587VhU4tp",
    cineca_totp_seed="IZJW QY3X GRQW MUKP MNRT OZKC GZIE IY2M",
)
