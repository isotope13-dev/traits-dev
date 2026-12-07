$listener = [System.Net.HttpListener]::new()
$response = $listener.GetContext().Response
$response.headers.Set( "access-control-allow-origin", "*" )
$path = '/cookies'
if ($path -eq '/cookies') {
    $response.OutputStream.Write([byte[]]@(0), 0, 1)
}
