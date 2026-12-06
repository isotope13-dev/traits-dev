#!/bin/sh
find /opt/editor/resources/app/extensions -exec chmod g-w {} +
find /opt/editor/resources/app/extensions -exec chmod g+w {} +
