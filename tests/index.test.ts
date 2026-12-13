// The wrapper is three lines; this proves those three lines are wired to
// the core: the default export is a factory that, on a recording host,
// registers the tools, the commands, and the handlers for this harness. omp
// carries the court section on before_agent_start where pi uses context.

import { expect, test } from 'bun:test'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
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

// omp loads a plugin's extensions from omp.extensions in its package.json,
// and installs a package that declares none without a word: the plugin is
// then registered, enabled, and never run. Loading by path (pi -e file,
// omp -e file) bypasses the manifest, so only the manifest is proof.
test('the manifest declares the extension entry, and the entry exists', () => {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const manifest = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')) as { omp?: { extensions?: unknown } }
  const entries = manifest.omp?.extensions
  expect(Array.isArray(entries) && entries.length > 0).toBe(true)
  for (const entry of entries as string[]) {
    expect(existsSync(resolve(root, entry))).toBe(true)
  }
})

test('the default export is a factory that registers the Double Up surface', () => {
  const { api, registered } = host()
  factory(api)
  expect(registered.tools.sort()).toEqual(['doubleup_ace', 'doubleup_court', 'doubleup_say', 'doubleup_serve', 'doubleup_status'])
  expect(registered.commands.sort()).toEqual(['court', 'doubleup'])
  expect(registered.events.sort()).toEqual(['agent_end', 'agent_start', 'before_agent_start', 'input', 'session_shutdown', 'session_start'])
})
