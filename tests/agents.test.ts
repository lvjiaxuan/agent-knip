import { describe, expect, it } from 'vitest'
import { agents } from '../src/agents'
import { validRelativePath } from '../src/locations'

const KINDS = new Set([
  'config',
  'history',
  'cache',
  'credentials',
])

// Frozen inventory from vercel-labs/skills at 7ae8e2c63a163fcade6dd36f4223d37befa9b6f9.
const UPSTREAM_IDS = [
  'adal',
  'aider-desk',
  'amp',
  'antigravity',
  'antigravity-cli',
  'astrbot',
  'augment',
  'autohand-code',
  'bob',
  'claude-code',
  'cline',
  'codearts-agent',
  'codebuddy',
  'codemaker',
  'codestudio',
  'codex',
  'command-code',
  'continue',
  'cortex',
  'crush',
  'cursor',
  'deepagents',
  'devin',
  'dexto',
  'droid',
  'eve',
  'firebender',
  'forgecode',
  'fx',
  'gemini-cli',
  'github-copilot',
  'goose',
  'grok',
  'hermes-agent',
  'iflow-cli',
  'inference-sh',
  'jazz',
  'junie',
  'kilo',
  'kimchi',
  'kimi-code-cli',
  'kiro-cli',
  'kode',
  'lingma',
  'loaf',
  'mcpjam',
  'minimax-code',
  'mistral-vibe',
  'moxby',
  'mux',
  'neovate',
  'ona',
  'openclaw',
  'opencode',
  'openhands',
  'pi',
  'pochi',
  'posit-assistant',
  'promptscript',
  'qoder',
  'qoder-cn',
  'qwen-code',
  'reasonix',
  'replit',
  'roo',
  'rovodev',
  'sarvam-code',
  'tabnine-cli',
  'terramind',
  'tinycloud',
  'trae',
  'trae-cn',
  'universal',
  'warp',
  'windsurf',
  'zcode',
  'zed',
  'zencoder',
  'zenflow',
]

const LOCAL_IDS: Record<string, string> = {
  'claude-code': 'claude',
  'gemini-cli': 'gemini',
}

// Additional inventory cross-checked against yetone/magpie's registry.
const MAGPIE_IDS = [
  'aionui',
  'air',
  'air-ide',
  'alma',
  'ante',
  'aside',
  'atomcode',
  'avibe',
  'cherrystudio',
  'cindy',
  'claude-desktop',
  'craft-agents',
  'dim',
  'dsh',
  'empryo',
  'grok-app',
  'hanako',
  'jcode',
  'kun',
  'liveagent',
  'miniq',
  'morph',
  'mothx',
  'muse',
  'nanobot',
  'newmax',
  'nowledge-mem',
  'obsidian',
  'omp',
  'openbot',
  'openchamber',
  'openmausbot',
  'openpencil',
  'orca',
  'paimon',
  'paseo',
  'pencil',
  'pi-desktop',
  'qwenpaw',
  'raycast',
  'shelley',
  'snow',
  'stepcode',
  't3code',
  'wox',
]

const agentsWithoutBinaryOrPackageHints = agents.filter(agent => !agent.bins && !agent.packages && !agent.pipx)

describe('agent inventory', () => {
  it('covers every frozen upstream agent, the local Aider, and the magpie additions without duplicate identities', () => {
    expect(UPSTREAM_IDS).toHaveLength(79)
    expect(MAGPIE_IDS).toHaveLength(45)
    expect(agents.map(agent => agent.id).sort()).toEqual([
      ...UPSTREAM_IDS.map(id => LOCAL_IDS[id] ?? id),
      'aider',
      ...MAGPIE_IDS,
    ].sort())
    expect(agents).toHaveLength(125)
  })

  it('has unique ids, safe locations and no empty bin lists', () => {
    expect(new Set(agents.map(agent => agent.id)).size).toBe(agents.length)
    for (const agent of agents) {
      expect(agent.name.length).toBeGreaterThan(0)
      expect(agent).not.toHaveProperty('registry')
      if (agent.id === 'eve' || agent.id === 'promptscript') {
        expect(agent.locations).toEqual([])
      }
      else {
        expect(agent.locations.some(location => location.role === 'data')).toBe(true)
      }
      if (agent.bins) {
        expect(agent.bins.length).toBeGreaterThan(0)
      }
      for (const location of agent.locations) {
        expect(validRelativePath(location.path)).toBe(true)
        expect(KINDS.has(location.kind)).toBe(true)
        for (const protectedFile of location.protectedFiles ?? []) {
          expect(validRelativePath(protectedFile)).toBe(true)
        }
      }
    }
  })

  it('preserves local binary and package hints instead of replacing them with upstream directory detection', () => {
    expect(agents.filter(agent => agent.bins || agent.packages || agent.pipx).map(agent => ({
      id: agent.id,
      bins: agent.bins,
      packages: agent.packages,
      pipx: agent.pipx,
    }))).toEqual([
      {
        id: 'claude',
        bins: ['claude'],
        packages: ['@anthropic-ai/claude-code'],
        pipx: undefined,
      },
      {
        id: 'codex',
        bins: ['codex'],
        packages: ['@openai/codex'],
        pipx: undefined,
      },
      {
        id: 'gemini',
        bins: ['gemini'],
        packages: ['@google/gemini-cli'],
        pipx: undefined,
      },
      {
        id: 'cursor',
        bins: ['cursor-agent', 'cursor'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'aider',
        bins: ['aider'],
        packages: undefined,
        pipx: ['aider-chat'],
      },
      {
        id: 'opencode',
        bins: ['opencode'],
        packages: ['opencode-ai'],
        pipx: undefined,
      },
      {
        id: 'zed',
        bins: ['zed'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'antigravity-cli',
        bins: ['agy'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'astrbot',
        bins: ['astrbot'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'cline',
        bins: ['cline'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'codebuddy',
        bins: ['codebuddy'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'command-code',
        bins: ['command-code'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'crush',
        bins: ['crush'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'devin',
        bins: ['devin'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'droid',
        bins: ['droid'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'github-copilot',
        bins: ['copilot'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'goose',
        bins: ['goose'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'hermes-agent',
        bins: ['hermes'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'kimi-code-cli',
        bins: ['kimi'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'minimax-code',
        bins: ['mcode'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'openclaw',
        bins: ['openclaw'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'pi',
        bins: ['pi'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'qoder',
        bins: ['qoder'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'qoder-cn',
        bins: ['qoder-cn'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'qwen-code',
        bins: ['qwen'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'reasonix',
        bins: ['reasonix'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'ante',
        bins: ['ante'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'aside',
        bins: ['aside'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'atomcode',
        bins: ['atomcode'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'dim',
        bins: ['dima'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'dsh',
        bins: ['dsh'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'empryo',
        bins: ['empryo'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'jcode',
        bins: ['jcode'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'miniq',
        bins: ['miniq'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'mothx',
        bins: ['mothx'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'muse',
        bins: ['muse'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'omp',
        bins: ['omp'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'openchamber',
        bins: ['openchamber'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'paimon',
        bins: ['paimon'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'qwenpaw',
        bins: ['qwenpaw'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'shelley',
        bins: ['shelley'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'snow',
        bins: ['snow'],
        packages: undefined,
        pipx: undefined,
      },
      {
        id: 'stepcode',
        bins: ['step'],
        packages: undefined,
        pipx: undefined,
      },
    ])
    expect(agents.find(agent => agent.id === 'claude')?.locations).toContainEqual({
      role: 'data',
      path: '.claude',
      env: 'CLAUDE_CONFIG_DIR',
      type: 'dir',
      kind: 'history',
      protectedFiles: ['.credentials.json'],
    })
    expect(agents.find(agent => agent.id === 'codex')?.locations).toContainEqual({
      role: 'data',
      path: '.codex',
      env: 'CODEX_HOME',
      type: 'dir',
      kind: 'history',
      protectedFiles: ['auth.json'],
    })
  })

  it('keeps macOS app-bundle install hints scoped to macOS', () => {
    for (const agent of agentsWithoutBinaryOrPackageHints) {
      expect(agent.bins).toBeUndefined()
      expect(agent.packages).toBeUndefined()
      expect(agent.pipx).toBeUndefined()
    }
    expect(agents.flatMap(agent => agent.locations
      .filter(location => location.role !== 'data')
      .map(location => ({ id: agent.id, ...location })))).toEqual([
      {
        id: 'cursor',
        role: 'install',
        path: 'Programs/cursor',
        base: 'LOCALAPPDATA',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
      {
        id: 'cursor',
        role: 'install',
        path: 'Cursor.app',
        base: 'APPLICATIONS',
        type: 'dir',
        kind: 'config',
        platforms: ['darwin'],
      },
      {
        id: 'zed',
        role: 'install',
        path: 'Programs/Zed',
        base: 'LOCALAPPDATA',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
      {
        id: 'zed',
        role: 'install',
        path: 'Zed',
        base: 'PROGRAMFILES',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
      {
        id: 'zed',
        role: 'install',
        path: 'Zed',
        base: 'PROGRAMFILES_X86',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
      {
        id: 'zed',
        role: 'install',
        path: 'Zed.app',
        base: 'APPLICATIONS',
        type: 'dir',
        kind: 'config',
        platforms: ['darwin'],
      },
      {
        id: 'minimax-code',
        role: 'install',
        base: 'APPLICATIONS',
        path: 'MiniMax Code.app',
        type: 'dir',
        kind: 'config',
        platforms: ['darwin'],
      },
      {
        id: 'zcode',
        role: 'install',
        base: 'APPLICATIONS',
        path: 'ZCode.app',
        type: 'dir',
        kind: 'config',
        platforms: ['darwin'],
      },
    ])
  })

  it('keeps Zed binary hints and distinguishes data from install evidence', () => {
    const zed = agents.find(agent => agent.id === 'zed')!
    expect(zed.bins).toContain('zed')
    expect(zed.locations.filter(location => location.role === 'data').map(location => location.base)).toEqual([
      'XDG_CONFIG_HOME',
      'APPDATA',
      'LOCALAPPDATA',
      'FLATPAK_XDG_CONFIG_HOME',
    ])
    expect(zed.locations.some(location => location.role === 'install' && location.base === 'APPDATA')).toBe(false)
  })
})
