RBCD_ATTR = "msDS-AllowedToActOnBehalfOfOtherIdentity"
ACE_MASK = 0x000F01FF
ACE_TYPE = ACCESS_ALLOWED_ACE

def WriteRBCDDescriptor(target_dn, sid):
    # Variant: renamed builder writes the delegation security descriptor.
    descriptor = build_sd(sid, ACE_MASK, ACE_TYPE)
    return modify_attribute(target_dn, RBCD_ATTR, descriptor)
