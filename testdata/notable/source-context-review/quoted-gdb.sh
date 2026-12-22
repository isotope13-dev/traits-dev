#!/bin/sh
gdb -ex 'signal SIGABRT' --args php
