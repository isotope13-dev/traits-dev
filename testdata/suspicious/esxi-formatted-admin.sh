#!/bin/sh
esxcli --formatter=csv vm process list
esxcli vm process kill --type=force --world-id=123
