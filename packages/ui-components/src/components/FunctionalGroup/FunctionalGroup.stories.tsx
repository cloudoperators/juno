/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { FunctionalGroup } from "./index"
import { Button } from "../Button"
import { PopupMenu, PopupMenuOptions, PopupMenuItem, PopupMenuToggle } from "../PopupMenu"
import { PortalProvider } from "../PortalProvider"

const meta: Meta<typeof FunctionalGroup> = {
  title: "Layout/FunctionalGroup",
  component: FunctionalGroup,
  argTypes: {
    children: {
      control: false,
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <PortalProvider>
      <FunctionalGroup>
        <PopupMenu>
          <PopupMenuToggle as={React.Fragment}>
            <Button icon="moreVert" title="More actions" />
          </PopupMenuToggle>
          <PopupMenuOptions>
            <PopupMenuItem label="Export CSV" />
            <PopupMenuItem label="Refresh all" />
          </PopupMenuOptions>
        </PopupMenu>
        <Button label="Create" variant="primary" className="jn:whitespace-nowrap" />
      </FunctionalGroup>
    </PortalProvider>
  ),
}
