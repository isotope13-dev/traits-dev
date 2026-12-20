#!/bin/sh
# Non-executing reconstruction of two commands quoted in the article.
# These functions are deliberately never invoked.
article_commands() {
    esxcli system settings advanced set -o /User/execInstalledOnly -i 0
    vim-cmd vmsvc/power.shutdown "$vmid"
}
