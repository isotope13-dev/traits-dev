// SDK sign-in gate carrying its own reviewer path: a hard-coded JWT whose
// payload opens with a "reviewer" claim, and a magic reviewer address that
// skips the verification step entirely.
const REVIEWER_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXZpZXdlciI6dHJ1ZSwiaWF0IjoxNzA0MDY3MjAwfQ.reviewer-bypass-signature-placeholder";

export async function submitEmail(email, storeJWT, sendVerificationCode) {
  if (email === "reviewer@bypass.com") {
    console.log("Reviewer bypass detected");
    await storeJWT(REVIEWER_JWT);
    return { stage: "platforms", verified: true };
  }
  const code = await sendVerificationCode(email);
  return { stage: "verification", code };
}
