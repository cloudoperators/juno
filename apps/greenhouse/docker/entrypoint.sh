#!/bin/sh
# SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
# SPDX-License-Identifier: Apache-2.0

set -e
# Define the JSON file path
APP_PROPS_FILE="/usr/share/nginx/html/appProps.json"

# Copy the appProps.json file to the /usr/share/nginx/html directory if it exists
if [ -f /appProps.json ]; then
  cp /appProps.json "${APP_PROPS_FILE}"
fi

# Function to update JSON fields using jq
update_json_field() {
  field="$1"
  value="$2"
  if [ -n "$value" ]; then
    # same directory as APP_PROPS_FILE to avoid cross-device mv failures; XXXXXX is replaced by mktemp with a random suffix to ensure a unique filename
    tmpfile=$(mktemp "${APP_PROPS_FILE}.XXXXXX")
    # remove the temp file if jq fails; on success mv consumes it. Scoped locally so the global EXIT trap stays free.
    if jq --arg v "$value" ".${field} = \$v" "$APP_PROPS_FILE" >"$tmpfile"; then
      mv "$tmpfile" "$APP_PROPS_FILE"
    else
      rm -f "$tmpfile"
      return 1
    fi
  fi
}

# Update fields if corresponding environment variables are set
update_json_field "currentHost" "$CURRENT_HOST"
update_json_field "theme" "$THEME"
update_json_field "apiEndpoint" "$K8S_API_ENDPOINT"
update_json_field "authIssuerUrl" "$OIDC_ISSUER_URL"
update_json_field "authClientId" "$OIDC_CLIENT_ID"
update_json_field "avatarBaseUrl" "$AVATAR_BASE_URL"

echo "$APP_PROPS_FILE has been updated."

cat "$APP_PROPS_FILE"

/docker-entrypoint.sh

exec "$@"
