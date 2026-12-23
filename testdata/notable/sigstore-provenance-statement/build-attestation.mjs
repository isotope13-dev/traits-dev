// Builds an in-toto statement with a SLSA provenance predicate, then signs it
// through the public Sigstore instances before publishing the package.
const STATEMENT_TYPE = 'https://in-toto.io/Statement/v1';
const PREDICATE_TYPE = 'https://slsa.dev/provenance/v1';
const FULCIO_URL = 'https://fulcio.sigstore.dev/api/v2/signingCert';
const REKOR_URL = 'https://rekor.sigstore.dev/api/v1/log/entries';

export function buildStatement(subjects) {
  return { _type: STATEMENT_TYPE, subject: subjects, predicateType: PREDICATE_TYPE };
}

export { FULCIO_URL, REKOR_URL };
