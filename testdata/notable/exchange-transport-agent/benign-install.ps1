$dll = "C:\Program Files\Microsoft\Exchange Server\V15\Bin\CachedContentIndex.dll"
Install-TransportAgent -Name "ContosoJournal" -TransportAgentFactory "Contoso.JournalFactory" -AssemblyPath $dll
Enable-TransportAgent -Identity "ContosoJournal"
