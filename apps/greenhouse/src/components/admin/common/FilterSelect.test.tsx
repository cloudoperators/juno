/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import { render, screen } from "@testing-library/react"
import { FilterSelect, getSelectedValuesForFilter } from "./FilterSelect"
import { Filter, SelectedFilter } from "./types"

const filters: Filter[] = [
  { id: "region", label: "Region", values: ["eu-de-1", "eu-de-2", "us-east-1"] },
  { id: "clusterType", label: "Cluster Type", values: ["metal", "virtual"] },
]

const noop = () => {}

describe("getSelectedValuesForFilter", () => {
  it("returns an empty set when selectedFilters is undefined", () => {
    expect(getSelectedValuesForFilter(undefined, "region").size).toBe(0)
  })

  it("returns values for the given filter id", () => {
    const selected: SelectedFilter[] = [
      { id: "region", value: "eu-de-1" },
      { id: "region", value: "eu-de-2" },
      { id: "clusterType", value: "metal" },
    ]
    const result = getSelectedValuesForFilter(selected, "region")
    expect(result.has("eu-de-1")).toBe(true)
    expect(result.has("eu-de-2")).toBe(true)
    expect(result.has("us-east-1")).toBe(false)
    expect(result.has("metal")).toBe(false)
  })

  it("skips inactive filters so their values remain available for re-selection", () => {
    const selected: SelectedFilter[] = [
      { id: "region", value: "eu-de-1", inactive: true },
      { id: "region", value: "eu-de-2" },
    ]
    const result = getSelectedValuesForFilter(selected, "region")
    expect(result.has("eu-de-1")).toBe(false)
    expect(result.has("eu-de-2")).toBe(true)
  })

  it("returns an empty set when no filters match the given id", () => {
    const selected: SelectedFilter[] = [{ id: "clusterType", value: "metal" }]
    expect(getSelectedValuesForFilter(selected, "region").size).toBe(0)
  })
})

describe("FilterSelect", () => {
  it("renders all filter type options", () => {
    render(<FilterSelect filters={filters} onChange={noop} />)
    expect(screen.getByText("Region")).toBeInTheDocument()
    expect(screen.getByText("Cluster Type")).toBeInTheDocument()
  })

  it("keeps all filter type keys visible even when all values are selected", () => {
    const selectedFilters: SelectedFilter[] = [
      { id: "region", value: "eu-de-1" },
      { id: "region", value: "eu-de-2" },
      { id: "region", value: "us-east-1" },
    ]
    render(<FilterSelect filters={filters} selectedFilters={selectedFilters} onChange={noop} />)
    expect(screen.getByText("Region")).toBeInTheDocument()
    expect(screen.getByText("Cluster Type")).toBeInTheDocument()
  })

  it("renders without crashing when selectedFilters is undefined", () => {
    render(<FilterSelect filters={filters} onChange={noop} />)
    expect(screen.getByTestId("select-filterValue")).toBeInTheDocument()
  })

  it("renders without crashing when selectedFilters is empty", () => {
    render(<FilterSelect filters={filters} selectedFilters={[]} onChange={noop} />)
    expect(screen.getByTestId("select-filterValue")).toBeInTheDocument()
  })
})
