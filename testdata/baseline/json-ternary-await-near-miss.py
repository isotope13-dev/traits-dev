"""Owned fixture page: a status label is chosen by a ternary, then the page re-renders."""


def page_script():
    return """<main id="result"></main><script>async function send(path,body={}){let r=await fetch(path,{body:new URLSearchParams(body)});let d=await r.json();document.querySelector('#result').textContent=d.ok?'Accepted':'Rejected';await render();return d.ok}</script>"""
