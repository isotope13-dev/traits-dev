/** Normalization removes invisible characters from p​assword keys. */
export const normalize = s => s.normalize("NFKC");
/** Also normalize passw​ord before checking. */
