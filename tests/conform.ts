// Type-level proof, run by `npm run check`: oh-my-pi's real ExtensionAPI is
// accepted by the default export. This file is never executed.
import type { ExtensionAPI } from '@oh-my-pi/pi-coding-agent'
import factory from '../src/index'

export type AcceptsHost = typeof factory extends (pi: ExtensionAPI) => void ? true : false

const acceptsHost: AcceptsHost = true

void acceptsHost
