/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { DL } from "./DescriptionList.component"
import { DT } from "../DescriptionTerm/DescriptionTerm.component"
import { DD } from "../DescriptionDefinition/DescriptionDefinition.component"
import type { TextContainType } from "../../shared/textContain"

const meta: Meta<typeof DL> = {
  title: "Components/DescriptionList",
  component: DL,
  parameters: {
    docs: {
      description: {
        component: `
A component that contains a list of terms and their corresponding descriptions.

This component enforces structure by expecting child elements of \`DescriptionTerm\` and \`DescriptionDefinition\`.

### Grid Layout
- The component uses a two-column grid: the term column and the definition column, which takes the remaining space.
- By default the term column is \`"25%"\` wide (a 1:3 term-to-definition ratio). Use the \`termWidth\` prop to change it — it accepts any valid CSS grid track width, such as a percentage (\`"33%"\`), a length (\`"200px"\`, \`"12rem"\`), or \`"auto"\` to size the term column to its content.

#### Example
\`\`\`jsx
<DL termWidth="200px">
  <DT>Shipping Method</DT>
  <DD>Standard shipping: 5-7 business days.</DD>
</DL>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    children: {
      control: false,
    },
  },
}

export default meta
type Story = StoryObj<typeof DL>

export const Default: Story = {
  render: (args) => (
    <DL {...args}>
      <DT>Shipping</DT>
      <DD>Standard shipping: 5-7 business days.</DD>
      <DT>Payment Options</DT>
      <DD>
        Credit/Debit cards, PayPal, and bank transfer. Lots and lots and lots of options. Oh so many, many options.
      </DD>
      <DT>Delivery Time</DT>
      <DD>1 day, 2 days, 3 days.</DD>
    </DL>
  ),
}

export const LeftAligned: Story = {
  render: (args) => (
    <DL alignTerms="left" {...args}>
      <DT>Shipping Method</DT>
      <DD>Standard shipping: 5-7 business days.</DD>
      <DT>Payment Options</DT>
      <DD>
        Credit/Debit cards, PayPal, and bank transfer. Lots and lots of options available for a seamless transaction
        experience.
      </DD>
      <DT>Delivery Time</DT>
      <DD>Estimated delivery between 1 to 3 business days after shipping.</DD>
      <DT>Return Policy</DT>
      <DD>
        Returns are accepted within 30 days of purchase. Items must be returned in their original packaging and
        condition.
      </DD>
      <DT>Customer Support</DT>
      <DD>
        Available via phone, email, and live chat from 9 AM to 6 PM, Monday to Friday. Our support team is ready to
        assist with any inquiries.
      </DD>
    </DL>
  ),
}

export const TermWidth: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Pass `termWidth` to set the width of the term column. Accepts any valid CSS grid track width — a percentage (e.g. `"33%"`), a length (e.g. `"200px"`, `"12rem"`), or `"auto"` to size the term column to its content. The definition column takes the remaining space. Defaults to `"25%"`.',
      },
    },
  },
  render: (args) => (
    <DL termWidth="50%" {...args}>
      <DT>Shipping Method</DT>
      <DD>Standard shipping: 5-7 business days.</DD>
      <DT>Payment Options</DT>
      <DD>
        Credit/Debit cards, PayPal, and bank transfer. Lots and lots and lots of options. Oh so many, many options.
      </DD>
      <DT>Delivery Time</DT>
      <DD>1 day, 2 days, 3 days.</DD>
    </DL>
  ),
}

const textContainCases: (TextContainType | undefined)[] = [
  undefined,
  "truncate-end",
  "truncate-start",
  "break-word",
  "break-all",
  "no-wrap",
]

export const TextContain: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Use `textContain` on `DT` or `DD` to control how long text is contained. `"truncate-end"` / `"truncate-start"` clip to one line with an ellipsis; `"break-word"` / `"break-all"` force long strings to wrap; `"no-wrap"` keeps content on one line. The `truncate-*` values only take visible effect when the element has a bounded width — the parent `DescriptionList` grid column supplies this automatically.',
      },
    },
  },
  render: () => (
    <div className="jn:flex jn:flex-col jn:gap-8">
      {textContainCases.map((textContain) => (
        <div key={textContain ?? "none"}>
          <p className="jn:mb-2 jn:font-bold">
            {textContain ? (
              <>
                <code>{textContain}</code> on DT and DD
              </>
            ) : (
              <>No textContain set</>
            )}
          </p>
          <DL>
            <DT textContain={textContain}>
              Status — a very long term that might need containing depending on the mode
            </DT>
            <DD textContain={textContain}>
              Running — all systems operational, no issues detected, health check passed on all endpoints, last checked
              2 minutes ago
            </DD>
            <DT textContain={textContain}>eu-de-1a-availability-zone-verylongunbrokenidentifier-without-spaces</DT>
            <DD textContain={textContain}>eu-de-1a-availability-zone-verylongunbrokenidentifier-without-spaces</DD>
          </DL>
        </div>
      ))}
    </div>
  ),
}
