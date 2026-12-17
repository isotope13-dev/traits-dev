<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:variable name="codes" select="document('lookup_codes.xml')"/>
  <xsl:template match="/">
    <report>
      <xsl:copy-of select="$codes//entry"/>
    </report>
  </xsl:template>
</xsl:stylesheet>
