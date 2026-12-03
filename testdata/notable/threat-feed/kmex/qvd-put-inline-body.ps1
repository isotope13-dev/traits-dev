$files = @('D:\Warehouse\customers.qvd', 'D:\Warehouse\accounts.qvd')
curl.exe -s -X PUT --data-binary '{"status":"ok"}' https://storage.example/status
