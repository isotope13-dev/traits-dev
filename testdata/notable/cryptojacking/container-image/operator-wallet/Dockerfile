FROM alpine:3.20
# Donations: 48AbCdEfGhJkMnPqRsTuVwXyZ23456789AbCdEfGhJkMnPqRsTuVwXyZ23456789AbCdEfGhJkMnPqRsTuVwXyZ23456789
RUN apk add --no-cache xmrig
ENV WALLET=YOUR_WALLET_ADDRESS
ENTRYPOINT ["xmrig", "-o", "pool.example.com:443", "--donate-level", "1"]
