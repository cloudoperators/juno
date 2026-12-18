/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { createRouterLocationMemory } from "./routerLocationMemory"

/**
 * App-wide location memory instance. Installed on the router in Shell.tsx to record every
 * visited page, and queried by section entry points (e.g. the admin nav tabs) to restore the
 * last page the user was on. Flip `enabled` to turn the whole behavior off.
 */
export const locationMemory = createRouterLocationMemory({ enabled: true })
