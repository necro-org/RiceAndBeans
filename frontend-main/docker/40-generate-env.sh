#!/bin/sh
set -eu

envsubst '${VITE_BASE_URL} ${VITE_URL_STORE}' < /etc/nginx/env.template.js > /usr/share/nginx/html/env.js
