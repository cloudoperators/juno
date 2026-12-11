/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { HTMLAttributes, ReactNode } from "react"
import { Stack } from "../Stack/Stack.component"

/**
 * The `InputRow` component arranges several loosely related interactive
 * elements that share a location without tight coupling: inputs, buttons,
 * `InputGroup`s and `FunctionalGroup`s. It wraps the `Stack` component with a
 * standard gap and acts as the container that holds `FunctionalGroup`s and
 * standalone controls side by side.
 *
 * Use it when the elements are independent of one another. For elements that
 * together form a single control, use `FunctionalGroup`; for form or modal
 * action buttons that must be right-aligned, use `ButtonRow`.
 * @see https://cloudoperators.github.io/juno/?path=/docs/layout-inputrow--docs
 * @see {@link InputRowProps}
 */
export const InputRow = ({ children, className = "", ...props }: InputRowProps): ReactNode => {
  return (
    <Stack gap="2" alignment="center" className={`juno-input-row ${className}`} {...props}>
      {children}
    </Stack>
  )
}
export interface InputRowProps extends HTMLAttributes<HTMLElement> {
  /**
   * Add a class to the InputRow for additional styling.
   * @default ""
   */
  className?: string

  /**
   * Children to render within the InputRow.
   */
  children?: ReactNode
}
