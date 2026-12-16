# Supernova

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
[![Built with Juno](https://cloudoperators.github.io/juno/built-with-juno.svg)](https://github.com/cloudoperators/juno)

Supernova is an enhanced UI for Prometheus Alertmanager.

![supernova_alerts](https://github.com/user-attachments/assets/5e3b4272-d12a-4524-9c6e-669d1dd32ffb)

Supernova offers several quality-of-life improvements:

- Predefined filter categories for quick, one-click filtering of the alerts list using label and regex combinations.
- Configurable labels for flexible alert filtering.
- Convenient silencing of alerts directly from the alerts list.
- Display of both active and expired silences for any given alert, with the ability to recreate expired silences or expire active ones.
- Aggregation and count of alerts by region and severity.
- Automatic hyperlinking for URLs found in alert descriptions.
- Parsing of alert labels to identify paths to external tools and turning them into hyperlinks on the alert.
- Notification when creating new silences that overlap with existing ones.
- Micro frontend design that allows embedding into existing applications via a script tag.
- Configurable initial filters to automatically apply at app startup.

**Coming soon:**

- Aggregation by customizable labels, replacing the current hardcoded region label.
- Configurable URL patterns for automatic linking in labels (replacing the current hardcoded patterns).

## Screenshots

Alert detail:
![supernova_alerts_details](https://github.com/user-attachments/assets/232059cd-61e6-4140-8d07-775c5145caaf)

Silence information per alert:

![supernova_alerts_details_silences](https://github.com/user-attachments/assets/33e192dd-759b-441c-8fd2-2b94164d7b74)

## Getting Started

### Docker image

We publish a self-hostable docker image [in our registry](https://github.com/cloudoperators/juno/pkgs/container/juno-app-supernova). The README for it can be found [here in the docker folder](https://github.com/cloudoperators/juno/tree/main/apps/supernova/docker)

### Standalone Mode

To create a static, runnable build, execute the following commands:

```bash
cd apps/supernova
pnpx turbo build:static
```

This will generate an `index.html` file along with the necessary assets in the dist folder. You’ll need to copy a `appProps.json` file containing the required props into the dist folder.

### As a Micro Frontend (MFE)

To build a library version for dynamic import, use the following commands:

```bash
cd apps/supernova
pnpx turbo build
```

This will create a build folder with all assets. You can host this folder and load it as an MFE using dynamic import:

```html
<div id="root"></div>

<script type="module">
  import("PATH_TO_HOST/supernova/build/index.js").then((app) => {
    app.mount(document.getElementById("root"), { props: /* PROPS JSON */ })
  })
</script>
```

### Dev mode

To start Supernova in dev mode, make a copy of the included `appProps.template.json` file, rename it `appProps.json` and enter your configuration options (see below). Then:

```shell
pnpm i
pnpm run dev
```

### Testing

```bash
cd apps/supernova
pnpx turbo test
```

## Concepts

### Alerts

Alerting rules offer the capability to define alert conditions using expressions in the Prometheus expression language. These rules enable you to specify conditions that trigger alerts, and subsequently send notifications regarding the firing alerts to an external service. Whenever the alert expression results in one or more vector elements at a given point in time, the alert counts as active for these elements `label sets`.

#### Labels

The labels clause allows specifying a set of additional labels to be attached to the alert. They look something like the below:

```js
{
  ...
  "labels": {
    "alertname": "PodOOMKilled",
    "cluster": "eu-de-2",
    "cluster_type": "metal",
    "context": "memory",
    "meta": "Pod kube-system/kube-system-metal-owner-label-injector-28150200-2vgk5 OOMKilled",
    "namespace": "kube-system",
    "no_alert_on_absence": "true",
    "playbook": "docs/support/playbook/kubernetes/k8s_pod_oomkilled",
    "pod_name": "kube-system-metal-owner-label-injector-28150200-2vgk5",
    "prometheus": "kube-monitoring/kubernetes",
    "region": "eu-de-2",
    "service": "resources",
    "severity": "info",
    "tier": "k8s",
    "status": "active"
  }
  ...
}
```

### Silences

Silences are a straightforward way to simply mute alerts for a given time. A silence is configured based on matchers. Incoming alerts are checked whether they match all the equality matchers of an active silence. If they do, no notifications will be sent out for that alert.

#### Matchers

A matcher is a string with a syntax inspired by PromQL and OpenMetrics. Matchers are ANDed together, meaning that all matchers must evaluate to "true" when tested against the labels on a given alert.

When utilizing Supernova to add a silence, the matchers will be preselected based on the alert you selected. Moreover, through the advanced section, you have the option to include additional labels that are excluded by default. These exclusions are dependent on the configured excluded labels, which will be explained in detail in the section below.

Given an alert with following labels:

```js
{
  ...
  fingerprint: "alert123",
  labels: {
    severity: "critical",
    service: "automation",
  }
  ...
}
```

In order to prevent the alert from continuing to trigger, we require a silence that includes the following matchers:

```js
{
  ...
  id: "silence123",
  matchers: [
    { name: "severity", value: "critical" },
    { name: "service", value: "automation" },
  ],
  ...
}
```

## Configuration

When running Supernova in dev mode the configuration is pulled from a `appProps.json` file (see sample `appProps.template.json`). When loading the app via script tag the configuration can be passed via attribute on the script tag. For configuration when running the image built with docker see the `README.md` in the `/docker` folder.

### Endpoint (**required**)

Sets the Alertmanager API Endpoint URL. Provide the full URL of the Alertmanager API endpoint to which the application will connect.

To set the endpoint:

- Configured via app prop `endpoint`, which is used during the setup of the script tag.

Example value:

```json
"https://myalertmanager.com/api/v2"
```

### Filter labels (**optional**)

Filter labels are a set of labels that are utilized to define the criteria by which alerts will be filtered, if those labels exist within the fetched alerts. These filter labels enable you to selectively narrow down the alerts based on specific label values, resulting in a more targeted and refined alert filtering process.

To set the filter labels which are made available for filtering:

- Configured via the app prop `filterLabels`

Example value:

```json
["severity", "region", "app", "namespace"]
```

### Initial FIlters (**optional**)

InitialFilters are the filters that are applied when the app is loaded. The filters must be an object where the key is the label and the value are the values to filter on.

To set the inital Filters:

- Configured via app prop `initialFilters`

Example value:

```json
{ "cluster": ["prod-1", "prod-2"], "status": ["critical"] }
```

### Predefined Filters (**optional**)

PredefinedFilters are groups of filters comprised of a list of filter labels and a regex that is used to filter on the values of that label. They can be thought of as filter categories where the filter logic can be more complex than simple label+values pairs. Predefined filters are defined as an array of objects, where each object is a predefined filter which contains the display name for the UI as well as a list of filter label + value regex pairs which are AND concatenated when they are being evaluated.

To set the predefined Filter:

- Configured via app prop `predefinedFilters`

Example value:

```json
[
  {
    "name": "prod",
    "displayName": "Prod",
    "matchers": {
      "region": "^prod-.*"
    }
  }
]
```

### Silence excluded alert labels (**optional**)

Excluded labels are a collection of labels that are automatically excluded by default when configuring silence matchers. These labels, such as `pod`, `pod_name` or `instance`, often undergo frequent value changes, causing new alerts to be triggered that are not covered by the existing silence.

Consider the following example: an alert is triggered when a pod runs out of memory and gets killed `Out Of Memory killed`. When this pod is recreated, it receives a different name. If the pod runs again out of memory because of the same issue, a new alarm will be triggered, but it won't be covered if we had used the `pod_name` as a matcher in the silence configuration.

PodOOMKilled alarm labels example:

```json
{
  "alertname": "PodOOMKilled",
  "cluster": "eu-de-1",
  "cluster_type": "metal",
  "context": "memory",
  "meta": "Pod keppel/keppel-janitor-6dc777bcbf-5xrns OOMKilled",
  "namespace": "keppel",
  "no_alert_on_absence": "true",
  "playbook": "docs/support/playbook/kubernetes/k8s_pod_oomkilled",
  "pod_name": "keppel-janitor-6dc777bcbf-5xrns",
  "prometheus": "kube-monitoring/kubernetes",
  "region": "eu-de-1",
  "service": "resources",
  "severity": "info",
  "tier": "k8s",
  "status": "active"
}
```

If the end user wishes to include any excluded labels as matchers, they can easily do so by expanding the advanced section during the silence creation process. This allows for greater flexibility and customization when configuring the silence matchers.

To set the excluded alert labels:

- Configured via app prop `silenceExcludedLabels`

Example value:

```json
["pod", "pod_name", "instance"]
```

### Silence Templates (**optional**)

Defines pre-configured silences available in the schedule silence modal for scheduling future silences. For example when setting up maintenance windows where it is known that certain alerts will fire. The format consists of a list of objects including description, editable_labels (array of strings specifying the labels that users can modify), fixed_labels (map containing fixed labels and their corresponding values), status, and title.

To set the silence templates:

- Configured via app prop `silenceTemplates`, which is used during the setup of the script tag.

Example value:

```json
{
  "description": "Description of the silence template",
  "editable_labels": ["region"],
  "fixed_labels": {
    "name": "Marvin"
  },
  "status": "active",
  "title": "Silence"
}
```

### Theme (**optional**)

Set this attribute to specify a custom theme for your application. Possible values are `"theme-light"` or `"theme-dark"` (default)

To set the theme:

- Configured via app prop `theme`

Example value:

```json
"theme-dark"
```

### Username (**optional**)

Default username for setting silences. If not provided, the field will remain empty, requiring the user to enter the username manually.

To set the username:

- Configured via app prop `username`

Example value:

```json
"John Doe"
```

### Embedded (**optional**)

Set to `true` if the app will be embedded within another app or page. When `true`, the app will not display the header or footer, rendering only the content. Default is `false`.

To set the embedded mode:

- Configured via app prop `embedded`

Example value:

```json
false
```

### Enable Hashed Routing (**optional**)

Set to `true` to enable hash-based routing instead of the default browser history routing. This is useful when the app is embedded within another application or when the hosting environment doesn't support browser history API. When enabled, routes will use hash fragments (e.g., `#/alerts` instead of `/alerts`). Default is `false`.

To enable hashed routing:

- Configured via app prop `enableHashedRouting`

Example value:

```json
true
```

### Base Path (**optional**)

Specifies the base path for the application routing. This is useful when the app is deployed in a subdirectory or when it needs to be prefixed with a specific path. The base path will be prepended to all route paths. Default is `"/"`.

To set the base path:

- Configured via app prop `basePath`

Example value:

```json
"/greenhouse/supernova"
```

### Alert Jump-Off Links (**optional**)

Defines a list of dynamic links that appear alongside each alert in both the alert list and the alert detail panel. Each entry has a `label` (the link text) and a `url` (the link target). URLs support the following placeholders, resolved against the individual alert's data at render time. If any placeholder in a URL cannot be resolved for a given alert, that link is silently omitted for that alert. Supported URL schemes are `https://`, `http://`, and `mailto:`.

| Placeholder          | Resolves to                                              |
| -------------------- | -------------------------------------------------------- |
| `{labels.xxx}`       | `alert.labels.xxx` — percent-encoded                     |
| `{annotations.xxx}`  | `alert.annotations.xxx` — percent-encoded                |
| `{alert.xxx}`        | `alert.xxx` (root-level string field) — percent-encoded  |
| `{labels.xxx!}`      | `alert.labels.xxx` — raw, no encoding                    |
| `{annotations.xxx!}` | `alert.annotations.xxx` — raw, no encoding               |
| `{alert.xxx!}`       | `alert.xxx` (root-level string field) — raw, no encoding |

The `!` modifier injects the value as-is without percent-encoding. Use it when the value is already URL-safe and must not be encoded — for example when `generatorURL` contains a path and query string that would be broken by encoding (`?` → `%3F`, `&` → `%26`). Only use it with values from trusted sources; arbitrary label values could otherwise alter the constructed URL.

To set the alert jump-off links:

- Configured via app prop `alertJumpOffLinks`

Example value:

```json
[
  {
    "label": "Prometheus",
    "url": "https://prometheus.{labels.region}.example.com{alert.generatorURL!}",
    "absoluteUrl": "{alert.generatorURL}"
  },
  {
    "label": "My Tool",
    "url": "https://mytool.{labels.region}.example.com/alerts/{labels.alertname}"
  },
  {
    "label": "Tracker",
    "url": "https://tracker.example.com/search?q={annotations.summary}"
  }
]
```

In the example above, `Prometheus` resolves using `absoluteUrl` when `generatorURL` is already a full `https://` URL (e.g. from a remote Prometheus), and falls back to the `url` template with raw injection for relative `generatorURL` values (e.g. `/graph?...` from a local Prometheus). It is omitted when `generatorURL` is absent. The second link only appears for alerts that have both a `region` and an `alertname` label. The third link only appears for alerts that have a `summary` annotation.

Given an alert with the following data:

```json
{
  "generatorURL": "https://prometheus.example.com/graph?...",
  "labels": {
    "alertname": "PodOOMKilled",
    "region": "eu-de-1"
  },
  "annotations": {
    "summary": "pod-oom-killed"
  }
}
```

- `My Tool` resolves to `https://mytool.eu-de-1.example.com/alerts/PodOOMKilled` and is shown.
- `Tracker` resolves to `https://tracker.example.com/search?q=pod-oom-killed` and is shown.
- An alert missing any of the referenced labels or annotations will not show that link.

### absoluteUrl — label that already holds a full URL

Some labels may already contain a fully qualified `https://` URL rather than a relative path. Passing such a value through the `url` template would produce a broken double-URL. The optional `absoluteUrl` field handles this case:

```json
{
  "label": "My Tool",
  "url": "https://mytool.{labels.region}.example.com/{labels.dashboard}",
  "absoluteUrl": "{labels.dashboard}"
}
```

When `absoluteUrl` is set, it is checked first. If the resolved label value is a valid `https://` or `http://` URL it is used directly and the `url` template is ignored. Otherwise the template is resolved as normal.

| `labels.dashboard` value                    | result                                                                  |
| ------------------------------------------- | ----------------------------------------------------------------------- |
| `https://mytool.example.com/dashboards/foo` | used directly (`absoluteUrl` wins)                                      |
| `dashboards/foo` (relative path)            | template is used: `https://mytool.eu-de-1.example.com/dashboards%2Ffoo` |
| absent                                      | link is not rendered                                                    |
| `javascript:...` or any non-http(s) value   | treated as relative; template is used                                   |

The `absoluteUrl` value must be a single `{labels.xxx}`, `{annotations.xxx}`, or `{alert.xxx}` placeholder. The `!` raw-injection modifier is **not valid** here — `absoluteUrl` resolves to a complete URL, not a fragment to inject, so the modifier is rejected and the link is treated as absent.

This field is a **transitional mechanism** for labels that are migrating from relative paths to full URLs. Once all alert rules emit full URLs the `url` template and `absoluteUrl` can both be dropped.

### Email Owner

To add a pre-filled email link, use a `mailto:` URL with annotation placeholders:

```json
{
  "label": "Email Owner",
  "url": "mailto:?subject={annotations.mail_subject}&body={annotations.mail_body}"
}
```

The link is omitted for any alert where either annotation is absent.

## Contributing

We welcome contributions from the community. Please follow our [contribution guidelines](https://github.com/cloudoperators/juno/blob/main/CONTRIBUTING.md) to contribute to this project.

## License

Licensed under the [Apache License](LICENSE).
