package main

// Minimal Kerbrute-style operator strings for regression coverage.
const banner = "A tool to perform various bruteforce attacks against Windows Kerberos"
const author = "Ronnie Flathers @ropnop"
const userenum = "userenum [flags] <username_wordlist>"
const asreq = "Will enumerate valid usernames from a list by constructing AS-REQs to requesting a TGT from the KDC."
const validUser = "[+] VALID USERNAME:\t %s"
const spray = "passwordspray [flags] <username_wordlist> <password>"
const sprayHelp = "Spray every account with the username as the password"
const validLogin = "[+] VALID LOGIN:\t %s"
const bruteuser = "bruteuser [flags] <password_list> username"
const bruteforce = "bruteforce [flags] <user_pw_file>"
const preauth = "Will perform a password bruteforce against a single domain user using Kerberos Pre-Authentication by requesting at TGT from the KDC."
const lockout = "USER LOCKED OUT and safe mode on! Aborting..."
const warn = "Warning: failed Kerberos Pre-Auth counts as a failed login and WILL lock out accounts"
