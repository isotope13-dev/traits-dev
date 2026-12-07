$listener = [System.Net.HttpListener]::new()
$response = $listener.GetContext().Response
$response.Headers['Access-Control-Allow-Origin'] = 'https://support.example.org'
$path = '/cookies'
if ($path -eq '/cookies') {
    $response.OutputStream.Write([byte[]]@(0), 0, 1)
}
