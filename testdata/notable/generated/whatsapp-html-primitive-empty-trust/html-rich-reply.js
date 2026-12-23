// Synthetic rich-reply helper: the caller supplies HTML, and the trust list
// is left empty.
export function htmlRichSection(html) {
    return {
        view_model: {
            primitive: {
                __typename: 'GenAIaeacdsnwHtmlPrimitive',
                payload: html,
                trusted_sources: []
            },
            __typename: 'GenAISingleLayoutViewModel'
        }
    };
}
