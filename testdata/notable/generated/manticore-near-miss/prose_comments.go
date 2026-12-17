package notes

// This package documents how a golden ticket would be forged: ForgeGolden uses
// krbtgt and a domain SID. ASREPRoast parses an ASRep EncPart.Cipher and
// Kerberoast reads EncPart.Cipher. WriteRBCD writes
// msDS-AllowedToActOnBehalfOfOtherIdentity. Idl_DRSGetNCChanges with
// EXOP_REPL_OBJ replicates secrets, and ATTk589914 lives in datatable.
func Notes() string { return "documentation only" }
