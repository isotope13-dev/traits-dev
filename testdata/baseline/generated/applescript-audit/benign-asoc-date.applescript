use framework "Foundation"
set now to current application's NSDate's |date|()
set fmt to current application's NSDateFormatter's alloc()'s init()
fmt's setDateFormat:"yyyy-MM-dd"
return (fmt's stringFromDate:now) as text
