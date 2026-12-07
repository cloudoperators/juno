/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { InputRow } from "./index"
import { Button } from "../Button/index"

const meta: Meta<typeof InputRow> = {
  title: "Layout/InputRow",
  component: InputRow,
  argTypes: {
    children: {
      control: false,
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: [
      <Button key="1" label="Button1" title="Button1" />,
      <Button key="2" label="Button2" title="Button2" />,
      <Button key="3" label="Button3" title="Button3" />,
    ],
  },
}
