import base64
import json
import os
import urllib.request


def list_files(target):
    entries = []
    for root, dirs, files in os.walk(target):
        for name in files:
            entries.append(os.path.join(root, name))
    return entries


CONST_0 = 0
CONST_1 = 1
CONST_2 = 2
CONST_3 = 3
CONST_4 = 4
CONST_5 = 5
CONST_6 = 6
CONST_7 = 7
CONST_8 = 8
CONST_9 = 9
CONST_10 = 10
CONST_11 = 11
CONST_12 = 12
CONST_13 = 13
CONST_14 = 14
CONST_15 = 15
CONST_16 = 16
CONST_17 = 17
CONST_18 = 18
CONST_19 = 19
CONST_20 = 20
CONST_21 = 21
CONST_22 = 22
CONST_23 = 23
CONST_24 = 24
CONST_25 = 25
CONST_26 = 26
CONST_27 = 27
CONST_28 = 28
CONST_29 = 29
CONST_30 = 30
CONST_31 = 31
CONST_32 = 32
CONST_33 = 33
CONST_34 = 34
CONST_35 = 35
CONST_36 = 36
CONST_37 = 37
CONST_38 = 38
CONST_39 = 39
CONST_40 = 40
CONST_41 = 41
CONST_42 = 42
CONST_43 = 43
CONST_44 = 44


def encode_report(report):
    return base64.b64encode(json.dumps(report).encode()).decode()


CONST_0 = 0
CONST_1 = 1
CONST_2 = 2
CONST_3 = 3
CONST_4 = 4
CONST_5 = 5
CONST_6 = 6
CONST_7 = 7
CONST_8 = 8
CONST_9 = 9
CONST_10 = 10
CONST_11 = 11
CONST_12 = 12
CONST_13 = 13
CONST_14 = 14
CONST_15 = 15
CONST_16 = 16
CONST_17 = 17
CONST_18 = 18
CONST_19 = 19
CONST_20 = 20
CONST_21 = 21
CONST_22 = 22
CONST_23 = 23
CONST_24 = 24
CONST_25 = 25
CONST_26 = 26
CONST_27 = 27
CONST_28 = 28
CONST_29 = 29
CONST_30 = 30
CONST_31 = 31
CONST_32 = 32
CONST_33 = 33
CONST_34 = 34
CONST_35 = 35
CONST_36 = 36
CONST_37 = 37
CONST_38 = 38
CONST_39 = 39
CONST_40 = 40
CONST_41 = 41
CONST_42 = 42
CONST_43 = 43
CONST_44 = 44


def fetch_status(url):
    return urllib.request.urlopen(urllib.request.Request(url, method="GET")).read()
