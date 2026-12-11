/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { HTMLAttributes, ReactNode } from "react"
import { Stack } from "../Stack/Stack.component"

/**
 * The `FunctionalGroup` component arranges several interactive elements that
 * serve one common concern, such as a sort select paired with its direction
 * button, or an input paired with its apply button. It wraps the `Stack`
 * component with a tight gap so the elements read as a single control.
 *
 * Reach for it whenever removing one element would leave the others without
 * meaning or without a target. For independent controls that merely share a
 * location, use `InputRow`; for form or modal action buttons that must be
 * right-aligned, use `ButtonRow`.
 * @see https://cloudoperators.github.io/juno/?path=/docs/layout-functionalgroup--docs
 * @see {@link FunctionalGroupProps}
 */
export const FunctionalGroup = ({ children, className = "", ...props }: FunctionalGroupProps): ReactNode => {
  return (
    <Stack gap="0.5" alignment="center" className={`juno-functional-group ${className}`} {...props}>
      {children}
    </Stack>
  )
}
export interface FunctionalGroupProps extends HTMLAttributes<HTMLElement> {
  /**
   * Add a class to the FunctionalGroup for additional styling.
   * @default ""
   */
  className?: string

  /**
   * Children to render within the FunctionalGroup.
   */
  children?: ReactNode
}
