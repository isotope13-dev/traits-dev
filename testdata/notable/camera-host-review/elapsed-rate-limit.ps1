if ([Math]::Abs([Environment]::TickCount - $pausedAt) -gt 700) { $pausedAt = [Environment]::TickCount }
