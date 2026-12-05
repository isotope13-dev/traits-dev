#!/bin/sh
dumpsys window | rg isKeyguardShowing
input swipe 100 500 100 100
