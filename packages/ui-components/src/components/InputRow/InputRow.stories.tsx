/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { InputRow } from "./index"
import { FunctionalGroup } from "../FunctionalGroup"
import { Button } from "../Button/index"

const meta: Meta<typeof InputRow> = {
  title: "Layout/InputRow",
  component: InputRow,
  argTypes: {
    children: {
      control: false,
    },
  },
  parameters: {
    docs: {
      source: {
        transform: (source: string): string => {
          // Remove :jn prefix for docs, internal use only
          return source.replace(/jn:/g, "")
        },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: "An InputRow arranges independent, loosely related controls side by side with a standard gap.",
      },
    },
  },
  args: {
    children: [
      <Button key="1" label="Button1" title="Button1" />,
      <Button key="2" label="Button2" title="Button2" />,
      <Button key="3" label="Button3" title="Button3" />,
    ],
  },
}

export const WithFunctionalGroupsAndWrap: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "InputRow holds standalone controls and FunctionalGroups side by side. Add `jn:flex-wrap` so the row wraps onto multiple lines when horizontal space runs out.",
      },
    },
  },
  render: () => (
    <InputRow className="jn:flex-wrap">
      <FunctionalGroup>
        <Button label="Sort by name" />
        <Button label="Ascending" />
      </FunctionalGroup>
      <FunctionalGroup>
        <Button icon="moreVert" title="More actions" />
        <Button label="Create" variant="primary" />
      </FunctionalGroup>
      <Button label="Refresh" />
    </InputRow>
  ),
}
