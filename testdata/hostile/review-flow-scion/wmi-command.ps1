$filter = Set-WmiInstance -Namespace root\subscription -Class __EventFilter
$consumer = Set-WmiInstance -Namespace root\subscription -Class CommandLineEventConsumer
$binding = Set-WmiInstance -Namespace root\subscription -Class __FilterToConsumerBinding
