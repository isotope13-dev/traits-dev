# Unix SMB/CIFS implementation.
# Copyright (C) Stefan Metzmacher 2020
#
# Test helper for the DRS replication client. It asks for the replication
# attributes and checks the reply shape; it does not write anything back.

from samba.dcerpc import drsuapi


def fetch_replication_reply(conn, request):
    request.attributes = ["unicodePwd", "supplementalCredentials"]
    return drsuapi.DRSGetNCChanges(conn, request)
