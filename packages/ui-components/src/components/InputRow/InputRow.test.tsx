/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react"
import { render, screen } from "@testing-library/react"
import { Button } from "../Button/index"
import { InputRow } from "./index"

describe("InputRow", () => {
  test("renders an InputRow", () => {
    render(<InputRow data-testid="input-row" />)
    expect(screen.getByTestId("input-row")).toBeInTheDocument()
  })

  test("renders an InputRow with the juno-input-row class", () => {
    render(<InputRow data-testid="input-row" />)
    expect(screen.getByTestId("input-row")).toHaveClass("juno-input-row")
  })

  test("renders children as passed", () => {
    render(
      <InputRow>
        <Button label="My Button" title="My Button" />
      </InputRow>
    )
    expect(screen.getByRole("button")).toBeInTheDocument()
  })

  test("renders a custom className", () => {
    render(<InputRow data-testid="my-input-row" className="my-classname" />)
    expect(screen.getByTestId("my-input-row")).toHaveClass("my-classname")
  })

  test("renders all props as passed", () => {
    render(<InputRow data-testid="my-input-row" data-lolol="some-prop" />)
    expect(screen.getByTestId("my-input-row")).toHaveAttribute("data-lolol", "some-prop")
  })
})
