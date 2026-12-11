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
    # Ensure jq and temporary file handling are POSIX compliant
    jq --arg v "$value" ".${field} = \$v" "$APP_PROPS_FILE" >tmp.json && mv tmp.json "$APP_PROPS_FILE"
  fi
}

# Function to update JSON fields that expect a JSON value (array or object) using jq
# Falls back to treating the value as a plain string if it is not valid JSON.
update_json_field_raw() {
  field="$1"
  value="$2"
  if [ -n "$value" ]; then
    if echo "$value" | jq -e . >/dev/null 2>&1; then
      jq --argjson v "$value" ".${field} = \$v" "$APP_PROPS_FILE" >tmp.json && mv tmp.json "$APP_PROPS_FILE"
    else
      jq --arg v "$value" ".${field} = \$v" "$APP_PROPS_FILE" >tmp.json && mv tmp.json "$APP_PROPS_FILE"
    fi
  fi
}

# Update fields if corresponding environment variables are set
update_json_field "endpoint" "$ENDPOINT"
update_json_field "theme" "$THEME"
update_json_field_raw "filterLabels" "$FILTER_LABELS"
update_json_field_raw "silenceExcludedLabels" "$SILENCE_EXCLUDED_LABELS"
update_json_field_raw "silenceTemplates" "$SILENCE_TEMPLATES"
update_json_field_raw "predefinedFilters" "$PREDEFINED_FILTERS"
update_json_field_raw "alertJumpOffLinks" "$ALERT_JUMP_OFF_LINKS"

echo "$APP_PROPS_FILE has been updated."

cat "$APP_PROPS_FILE"

/docker-entrypoint.sh

exec "$@"
