// Mirrors generated TypeScript that produced a messaging-path false
// positive: code generators emit generic type-parameter names as string
// literals, and a case-insensitive whole-string match on the session
// directory basename reported the generic name as that directory.
export const resultType = {
    kind: "TypeAlias",
    isExported: true,
    typeParameters: [
        { name: "TData", default: "DefaultResponse" },
        { name: "TError", default: "unknown" },
    ],
};
