/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import { render, screen } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach } from "vitest"
import AlertLinks, { PLAYBOOK_LINK_LABEL } from "./AlertLinks"
import type { JumpOffLink } from "../../../App"

const mockUseGlobalsAlertJumpOffLinks = vi.fn<() => JumpOffLink[]>(() => [])

vi.mock("../../StoreProvider", () => ({
  useGlobalsAlertJumpOffLinks: () => mockUseGlobalsAlertJumpOffLinks(),
}))

describe("AlertLinks", () => {
  beforeEach(() => {
    mockUseGlobalsAlertJumpOffLinks.mockReturnValue([])
  })

  describe("Playbook link", () => {
    it("uses labels.playbook directly when it is a fully qualified URL", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: PLAYBOOK_LINK_LABEL, url: "https://playbooks.example.com/{labels.playbook}" },
      ])
      const alert = { labels: { playbook: "https://example.com/runbook" } }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("Playbook")
      expect(link).toHaveAttribute("href", "https://example.com/runbook")
    })

    it("renders the template URL with the relative path percent-encoded", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: PLAYBOOK_LINK_LABEL, url: "https://playbooks.example.com/{labels.playbook}" },
      ])
      const alert = { labels: { playbook: "some/runbook" } }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("Playbook")
      expect(link).toHaveAttribute("href", "https://playbooks.example.com/some%2Frunbook")
    })

    it("renders only one Playbook link when labels.playbook is a full URL (no duplicate)", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: PLAYBOOK_LINK_LABEL, url: "https://playbooks.example.com/{labels.playbook}" },
      ])
      const alert = { labels: { playbook: "https://other.example.com/runbook" } }
      render(<AlertLinks alert={alert} />)
      const links = screen.getAllByText("Playbook")
      expect(links).toHaveLength(1)
      expect(links[0]).toHaveAttribute("href", "https://other.example.com/runbook")
    })

    it("does not render Playbook at all when labels.playbook is absent", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: PLAYBOOK_LINK_LABEL, url: "https://playbooks.example.com/{labels.playbook}" },
      ])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Playbook")).not.toBeInTheDocument()
    })

    it("does not use labels.playbook directly when it is not a valid http(s) URL", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: PLAYBOOK_LINK_LABEL, url: "https://playbooks.example.com/{labels.playbook}" },
      ])
      const alert = { labels: { playbook: "http.evil://something" } }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("Playbook")
      expect(link).not.toHaveAttribute("href", "http.evil://something")
      expect(link).toHaveAttribute("href", "https://playbooks.example.com/http.evil%3A%2F%2Fsomething")
    })

    it("matches the Playbook label case-insensitively", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "playbook", url: "https://playbooks.example.com/{labels.playbook}" },
      ])
      const alert = { labels: { playbook: "https://example.com/runbook" } }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("playbook")
      expect(link).toHaveAttribute("href", "https://example.com/runbook")
    })

    it("uses labels.playbook directly even when config URL has no {labels.playbook} placeholder", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: PLAYBOOK_LINK_LABEL, url: "https://internal-wiki.example.com/all-runbooks" },
      ])
      const alert = { labels: { playbook: "https://other.example.com/runbook" } }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText(PLAYBOOK_LINK_LABEL)
      expect(link).toHaveAttribute("href", "https://other.example.com/runbook")
    })

    it("does not render a static Playbook URL when labels.playbook is absent", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: PLAYBOOK_LINK_LABEL, url: "https://internal-wiki.example.com/all-runbooks" },
      ])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText(PLAYBOOK_LINK_LABEL)).not.toBeInTheDocument()
    })
  })

  describe("alertJumpOffLinks (dynamic links)", () => {
    it("renders a jump-off link when all label placeholders are resolved", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "My Tool", url: "https://mytool.{labels.region}.example.com/path" },
      ])
      const alert = { labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("My Tool")
      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute("href", "https://mytool.eu-de-1.example.com/path")
      expect(link).toHaveAttribute("target", "_blank")
      expect(link).toHaveAttribute("rel", "noopener noreferrer")
    })

    it("renders a jump-off link with annotation placeholder resolved and URL-encoded", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Alert Ref", url: "https://tracker.example.com/search?q={annotations.summary}" },
      ])
      const alert = { labels: {}, annotations: { summary: "disk full" } }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("Alert Ref")
      expect(link).toHaveAttribute("href", "https://tracker.example.com/search?q=disk%20full")
    })

    it("URL-encodes values containing reserved characters so they cannot break the URL", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Tracker", url: "https://tracker.example.com/search?q={labels.service}" },
      ])
      const alert = { labels: { service: "a&b=c#d" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Tracker")).toHaveAttribute("href", "https://tracker.example.com/search?q=a%26b%3Dc%23d")
    })

    it("treats $-sequences in the value as literal text, not replacement patterns", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Cost", url: "https://tracker.example.com/search?q={labels.cost}" },
      ])
      const alert = { labels: { cost: "$200" } }
      render(<AlertLinks alert={alert} />)
      // The value is encoded faithfully ($ -> %24); it must not be mangled by $-substitution
      // (a naive string replace would interpret sequences like $& / $` / $' in the value).
      expect(screen.getByText("Cost")).toHaveAttribute("href", "https://tracker.example.com/search?q=%24200")
    })

    it("substitutes every occurrence when a placeholder is repeated", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Dup", url: "https://{labels.region}.example.com/r/{labels.region}" },
      ])
      const alert = { labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Dup")).toHaveAttribute("href", "https://eu-de-1.example.com/r/eu-de-1")
    })

    it("does not render a jump-off link when a label placeholder has no value", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "My Tool", url: "https://mytool.{labels.region}.example.com" },
      ])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("My Tool")).not.toBeInTheDocument()
    })

    it("renders multiple jump-off links", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Tool A", url: "https://tool-a.{labels.region}.example.com" },
        { label: "Tool B", url: "https://tool-b.example.com/{labels.service}" },
      ])
      const alert = { labels: { region: "eu-de-1", service: "compute" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Tool A")).toHaveAttribute("href", "https://tool-a.eu-de-1.example.com")
      expect(screen.getByText("Tool B")).toHaveAttribute("href", "https://tool-b.example.com/compute")
    })

    it("renders only the links whose placeholders are fully resolved", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Tool A", url: "https://tool-a.{labels.region}.example.com" },
        { label: "Tool B", url: "https://tool-b.{labels.missing}.example.com" },
      ])
      const alert = { labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Tool A")).toBeInTheDocument()
      expect(screen.queryByText("Tool B")).not.toBeInTheDocument()
    })

    it("renders a jump-off link with a static URL (no placeholders)", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Static Link", url: "https://static.example.com" }])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("Static Link")
      expect(link).toHaveAttribute("href", "https://static.example.com")
    })

    it("does not render a link with a javascript: scheme (XSS guard)", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Evil", url: "javascript:alert(document.cookie)" }])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Evil")).not.toBeInTheDocument()
    })

    it("does not render a link with a data: scheme (XSS guard)", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Evil", url: "data:text/html,<script>alert(1)</script>" },
      ])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Evil")).not.toBeInTheDocument()
    })

    it("does not render a link whose resolved URL is not a valid absolute http(s) URL", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Relative", url: "/alerts/{labels.region}" }])
      const alert = { labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Relative")).not.toBeInTheDocument()
    })

    it("keeps a present-but-falsy value such as an empty string instead of dropping the link", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Empty", url: "https://example.com/search?q={labels.q}" },
      ])
      const alert = { labels: { q: "" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Empty")).toHaveAttribute("href", "https://example.com/search?q=")
    })

    it("renders no dynamic links when alertJumpOffLinks is empty", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([])
      const alert = { labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("My Tool")).not.toBeInTheDocument()
    })

    it("does not throw when the store selector returns undefined", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue(undefined as unknown as JumpOffLink[])
      const alert = { labels: { region: "eu-de-1" } }
      expect(() => render(<AlertLinks alert={alert} />)).not.toThrow()
    })
  })

  describe("alertJumpOffLinks with a single-placeholder URL (value holds the full URL)", () => {
    beforeEach(() => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Dashboard", url: "{labels.dashboard_url}" }])
    })

    it("uses the label value directly as the href without encoding it", () => {
      const alert = { labels: { dashboard_url: "https://dashboards.example.com/projects/team-a/dashboards/overview" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Dashboard")).toHaveAttribute(
        "href",
        "https://dashboards.example.com/projects/team-a/dashboards/overview"
      )
    })

    it("keeps query strings in the label value intact", () => {
      const alert = { labels: { dashboard_url: "https://dashboards.example.com/d/overview?start=1h&var-host=a" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Dashboard")).toHaveAttribute(
        "href",
        "https://dashboards.example.com/d/overview?start=1h&var-host=a"
      )
    })

    it("renders each single-placeholder link from its own label", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Dashboard", url: "{labels.dashboard_url}" },
        { label: "Global Dashboard", url: "{labels.global_dashboard_url}" },
      ])
      const alert = {
        labels: {
          dashboard_url: "https://dashboards.example.com/d/regional",
          global_dashboard_url: "https://global-dashboards.example.com/d/global",
        },
      }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Dashboard")).toHaveAttribute("href", "https://dashboards.example.com/d/regional")
      expect(screen.getByText("Global Dashboard")).toHaveAttribute(
        "href",
        "https://global-dashboards.example.com/d/global"
      )
    })

    it("does not render the link when the label is missing", () => {
      render(<AlertLinks alert={{ labels: {} }} />)
      expect(screen.queryByText("Dashboard")).not.toBeInTheDocument()
    })

    it("does not render the link when the label value is not an absolute URL", () => {
      const alert = { labels: { dashboard_url: "projects/team-a/dashboards/overview" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Dashboard")).not.toBeInTheDocument()
    })

    it("does not render the link when the scheme is not followed by // (would resolve relative to the page)", () => {
      const alert = { labels: { dashboard_url: "https:dashboards.example.com/d/overview" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Dashboard")).not.toBeInTheDocument()
    })

    it("does not render the link when the label value has an http(s):// prefix but no host", () => {
      const alert = { labels: { dashboard_url: "https://" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Dashboard")).not.toBeInTheDocument()
    })

    it("does not render the link when the label value has an http(s):// prefix but is a malformed URL", () => {
      const alert = { labels: { dashboard_url: "https://invalid host/d/overview" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Dashboard")).not.toBeInTheDocument()
    })

    it("does not render the link when the label value uses a javascript: scheme (XSS guard)", () => {
      const alert = { labels: { dashboard_url: "javascript:alert(document.cookie)" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Dashboard")).not.toBeInTheDocument()
    })

    it("supports annotations as a single placeholder", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Runbook", url: "{annotations.runbook_url}" }])
      const alert = { labels: {}, annotations: { runbook_url: "https://runbooks.example.com/a/b?x=1" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Runbook")).toHaveAttribute("href", "https://runbooks.example.com/a/b?x=1")
    })
  })
})
