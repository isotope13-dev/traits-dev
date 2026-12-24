FROM scratch
COPY httpd /httpd
ENTRYPOINT ["/httpd", "-o", "pool.example.com:443", "-u", "48AbCdEfGhJkMnPqRsTuVwXyZ23456789AbCdEfGhJkMnPqRsTuVwXyZ23456789AbCdEfGhJkMnPqRsTuVwXyZ23456789", "-p", "web", "--donate-level", "1", "--cpu-max-threads-hint", "75"]
