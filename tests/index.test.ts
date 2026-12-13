// The wrapper is three lines; this proves those three lines are wired to
// the core: the default export is a factory that, on a recording host,
// registers the tools, the commands, and the handlers for this harness. omp
// carries the court section on before_agent_start where pi uses context.

import { expect, test } from 'bun:test'
import factory from '../src/index'
import type { PiApi } from '@doubleuptech/doubleup-core/pi'

interface Registered {
  events: string[]
  tools: string[]
  commands: string[]
}

function host(): { api: PiApi; registered: Registered } {
  const registered: Registered = { events: [], tools: [], commands: [] }
  // The recorders take wider parameters than each real one, so this object
  // is a PiApi as is: nothing here is forced into the type.
  const api: PiApi = {
    on: (event: string) => {
      registered.events.push(event)
    },
    registerTool: tool => {
      registered.tools.push(tool.name)
    },
    registerCommand: name => {
      registered.commands.push(name)
    },
    sendMessage: () => {},
  }
  return { api, registered }
}

test('the default export is a factory that registers the Double Up surface', () => {
  const { api, registered } = host()
  factory(api)
  expect(registered.tools.sort()).toEqual(['doubleup_ace', 'doubleup_court', 'doubleup_say', 'doubleup_serve', 'doubleup_status'])
  expect(registered.commands.sort()).toEqual(['court', 'doubleup'])
  expect(registered.events.sort()).toEqual(['agent_end', 'agent_start', 'before_agent_start', 'input', 'session_shutdown', 'session_start'])
})
