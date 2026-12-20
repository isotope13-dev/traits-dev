#!/bin/sh
maintenance() {
    vim-cmd vmsvc/power.shutdown "$guest"
}
