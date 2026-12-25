# Print the build steps newest first.
$steps = @('fetch', 'compile', 'package', 'publish')
$order = -join $steps[-1..-$steps.Length]
Write-Host "Order: $order"
