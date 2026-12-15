/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactElement } from "react"
import { DescriptionTermProps } from "../DescriptionTerm"
import { DescriptionDefinitionProps } from "../DescriptionDefinition"

export interface DescriptionListProps {
  /**
   * Child components must be either DescriptionTerm or DescriptionDefinition to maintain semantic structure.
   * Supports multiple instances to create a detailed list of terms and definitions.
   */
  children:
    | ReactElement<DescriptionTermProps | DescriptionDefinitionProps>
    | Array<ReactElement<DescriptionTermProps | DescriptionDefinitionProps>>
    | ReactElement<"div">
  /**
   * Determines the alignment of terms within the list. Align terms to the left or right based on preference for display style.
   */
  alignTerms?: "left" | "right"
  /**
   * Controls the width of the term column. Accepts any valid CSS grid track width — a percentage
   * (e.g. `"25%"`, `"33%"`), a length (e.g. `"200px"`, `"12rem"`), or `"auto"` to size the column
   * to its content. The definition column always takes the remaining space (`1fr`).
   * Defaults to `"25%"`, matching the component's previous fixed 1:3 layout.
   */
  termWidth?: string
  /**
   * Additional custom class names to apply styles to the <dl> element or to extend styling from the design system.
   */
  className?: string
}

/**
 * A component that semantically represents a list of terms and their corresponding descriptions.
 * This component enforces structure by expecting child elements of DescriptionTerm or DescriptionDefinition,
 * aligning them according to the specified terms alignment.
 */
export const DescriptionList: React.FC<DescriptionListProps> = ({
  children,
  alignTerms = "right",
  termWidth = "25%",
  className = "",
  ...props
}) => (
  <dl
    className={`dl jn:grid jn:group ${alignTerms === "right" ? "align-right" : "align-left"} ${className}`}
    style={{ gridTemplateColumns: `${termWidth} 1fr` }}
    {...props}
  >
    {children}
  </dl>
)

export const DL = DescriptionList
