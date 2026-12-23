# Suggested commands shown to the user: static pass: values carry no secret.
suggestions = [
    "# Inspect PKCS#12 without printing private key",
    "openssl pkcs12 -in bundle.p12 -nokeys -info",
    "# Export public certificate chain only to PEM",
    "openssl pkcs12 -in bundle.p12 -nokeys -passin pass:changeme -out chain.public.pem",
]
