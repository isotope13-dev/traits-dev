import random


def make_cases(users, passwords, clients):
    matrix = []
    for password in passwords:
        for username in users:
            matrix.append({"username": username, "password": password,
                           "User-Agent": random.choice(clients)})
    return matrix
