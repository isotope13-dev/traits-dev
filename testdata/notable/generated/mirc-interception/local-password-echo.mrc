alias ns {
  ns $1-
  if ($1 == identify) {
    set %password $2
    echo -a %password
  }
}
