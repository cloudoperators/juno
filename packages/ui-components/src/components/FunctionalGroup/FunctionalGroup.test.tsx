/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react"
import { render, screen } from "@testing-library/react"
import { Button } from "../Button/index"
import { FunctionalGroup } from "./index"

describe("FunctionalGroup", () => {
  test("renders a FunctionalGroup", () => {
    render(<FunctionalGroup data-testid="functional-group" />)
    expect(screen.getByTestId("functional-group")).toBeInTheDocument()
  })

  test("renders a FunctionalGroup with the juno-functional-group class", () => {
    render(<FunctionalGroup data-testid="functional-group" />)
    expect(screen.getByTestId("functional-group")).toHaveClass("juno-functional-group")
  })

  test("renders children as passed", () => {
    render(
      <FunctionalGroup>
        <Button label="My Button" title="My Button" />
      </FunctionalGroup>
    )
    expect(screen.getByRole("button")).toBeInTheDocument()
  })

  test("renders a custom className", () => {
    render(<FunctionalGroup data-testid="my-functional-group" className="my-classname" />)
    expect(screen.getByTestId("my-functional-group")).toHaveClass("my-classname")
  })

  test("renders all props as passed", () => {
    render(<FunctionalGroup data-testid="my-functional-group" data-lolol="some-prop" />)
    expect(screen.getByTestId("my-functional-group")).toHaveAttribute("data-lolol", "some-prop")
  })
})
