/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import { render, screen } from "@testing-library/react"
import { Details } from "./Details"
import { Cluster } from "../../types/k8sTypes"

describe("Details", () => {
  it("should render cluster details", () => {
    const mockCluster: Cluster = {
      apiVersion: "greenhouse.sap/v1alpha1",
      kind: "Cluster",
      metadata: {
        name: "test-cluster",
        creationTimestamp: "2026-01-01T00:00:00Z",
        labels: {
          "greenhouse.sap/owned-by": "test-team",
        },
        annotations: {
          "greenhouse.sap/cluster-connectivity": "test-oidc",
        },
      },
      spec: {
        accessMode: "direct",
        kubeConfig: {
          maxTokenValidity: 72,
        },
      },
      status: {
        kubernetesVersion: "v1.20.0",
        nodes: {
          ready: 1,
          total: 1,
        },
        statusConditions: {
          conditions: [
            {
              type: "Ready",
              status: "True",
              lastTransitionTime: "2026-01-01T00:00:00Z",
            },
          ],
        },
      },
    }

    render(<Details clusters={mockCluster} />)

    expect(screen.getByText("Details")).toBeInTheDocument()
    expect(screen.getByText("test-cluster")).toBeInTheDocument()
    expect(screen.getByText("v1.20.0")).toBeInTheDocument()
  })
})

describe("Details node status", () => {
  const renderWithNodes = (ready: number, total: number) => {
    const cluster: Cluster = {
      metadata: { name: "c" },
      status: { nodes: { ready, total } },
    } as unknown as Cluster
    return render(<Details clusters={cluster} />)
  }

  const nodeText = (expected: string) =>
    screen.getByText((_, el) => el?.classList.contains("inline-block") === true && el.textContent === expected)

  it("shows both counts when some are ready and some are not", () => {
    renderWithNodes(7, 8)
    expect(nodeText("8 nodes (7 ready, 1 not ready)")).toBeInTheDocument()
  })

  it("omits the ready count when none are ready", () => {
    renderWithNodes(0, 8)
    expect(nodeText("8 nodes (8 not ready)")).toBeInTheDocument()
  })

  it("omits the not-ready count when all are ready", () => {
    renderWithNodes(8, 8)
    expect(nodeText("8 nodes (8 ready)")).toBeInTheDocument()
  })

  it("shows no brackets when there are no nodes", () => {
    renderWithNodes(0, 0)
    expect(nodeText("0 nodes")).toBeInTheDocument()
  })
})
