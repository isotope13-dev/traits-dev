FROM alpine:3.20
RUN apk add --no-cache xmrig
ENV POOL=pool.example.com:3333
ENV WALLET=48AbCdEfGhJkMnPqRsTuVwXyZ23456789AbCdEfGhJkMnPqRsTuVwXyZ23456789AbCdEfGhJkMnPqRsTuVwXyZ23456789
CMD xmrig -o $POOL -u $WALLET
