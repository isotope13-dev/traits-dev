import React from "react";

export function PayCta() {
  return (
    <Link to="/organization/billing?products=platform_and_support" onClick={handleCtaClick}>
      Upgrade
    </Link>
  );
}
