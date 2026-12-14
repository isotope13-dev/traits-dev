New-InboundConnector -Name "renamed" -ConnectorType OnPremises `
    -SenderDomains @('*') -TlsSenderCertificateName "relay.example.net" `
    -CloudServicesMailEnabled $true -EFSkipLastIP $true -Enabled $true

New-TransportRule -Name "strip-routing" -RemoveHeader 'Received'
