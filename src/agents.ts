import type { AgentSpec } from './types'

// One-time inventory: vercel-labs/skills src/agents.ts at 7ae8e2c63a163fcade6dd36f4223d37befa9b6f9 (2026-11-05).
// Keep local IDs claude/gemini for upstream claude-code/gemini-cli; all entries are maintained here.
/** Data locations are not install evidence; platforms only limit where a path applies. */
export const agents: AgentSpec[] = [
  {
    id: 'claude',
    name: 'Claude Code',
    bins: ['claude'],
    packages: ['@anthropic-ai/claude-code'],
    locations: [
      {
        role: 'data',
        path: '.claude',
        env: 'CLAUDE_CONFIG_DIR',
        type: 'dir',
        kind: 'history',
        protectedFiles: ['.credentials.json'],
      },
      {
        role: 'data',
        path: '.claude.json',
        type: 'file',
        kind: 'credentials',
      },
    ],
  },
  {
    id: 'codex',
    name: 'Codex CLI',
    bins: ['codex'],
    packages: ['@openai/codex'],
    locations: [
      {
        role: 'data',
        path: '.codex',
        env: 'CODEX_HOME',
        type: 'dir',
        kind: 'history',
        protectedFiles: ['auth.json'],
      },
    ],
  },
  {
    id: 'gemini',
    name: 'Gemini CLI',
    bins: ['gemini'],
    packages: ['@google/gemini-cli'],
    locations: [
      {
        role: 'data',
        path: '.gemini',
        type: 'dir',
        kind: 'history',
        protectedFiles: ['oauth_creds.json', 'google_accounts.json'],
      },
    ],
  },
  {
    id: 'cursor',
    name: 'Cursor',
    bins: ['cursor-agent', 'cursor'],
    locations: [
      {
        role: 'data',
        path: '.cursor',
        type: 'dir',
        kind: 'cache',
      },
      {
        role: 'install',
        path: 'Programs/cursor',
        base: 'LOCALAPPDATA',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
      {
        role: 'install',
        path: 'Cursor.app',
        base: 'APPLICATIONS',
        type: 'dir',
        kind: 'config',
        platforms: ['darwin'],
      },
    ],
  },
  {
    id: 'aider',
    name: 'Aider',
    bins: ['aider'],
    pipx: ['aider-chat'],
    locations: [
      {
        role: 'data',
        path: '.aider.chat.history.md',
        type: 'file',
        kind: 'history',
      },
      {
        role: 'data',
        path: '.aider.input.history',
        type: 'file',
        kind: 'history',
      },
      {
        role: 'data',
        path: '.aider.conf.yml',
        type: 'file',
        kind: 'config',
      },
    ],
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    bins: ['opencode'],
    packages: ['opencode-ai'],
    locations: [
      {
        role: 'data',
        path: 'opencode',
        base: 'XDG_CONFIG_HOME',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'data',
        path: '.local/share/opencode',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'zed',
    name: 'Zed',
    bins: ['zed'],
    locations: [
      {
        role: 'data',
        path: 'zed',
        base: 'XDG_CONFIG_HOME',
        type: 'dir',
        kind: 'config',
        platforms: ['linux', 'darwin'],
      },
      {
        role: 'data',
        path: 'Zed',
        base: 'APPDATA',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
      // Local Zed data includes conversations/databases, not only disposable caches.
      {
        role: 'data',
        path: 'Zed',
        base: 'LOCALAPPDATA',
        type: 'dir',
        kind: 'history',
        platforms: ['win32'],
      },
      {
        role: 'data',
        path: 'zed',
        base: 'FLATPAK_XDG_CONFIG_HOME',
        type: 'dir',
        kind: 'config',
        platforms: ['linux'],
      },
      {
        role: 'install',
        path: 'Programs/Zed',
        base: 'LOCALAPPDATA',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
      {
        role: 'install',
        path: 'Zed',
        base: 'PROGRAMFILES',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
      {
        role: 'install',
        path: 'Zed',
        base: 'PROGRAMFILES_X86',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
      {
        role: 'install',
        path: 'Zed.app',
        base: 'APPLICATIONS',
        type: 'dir',
        kind: 'config',
        platforms: ['darwin'],
      },
    ],
  },
  {
    id: 'adal',
    name: 'AdaL',
    locations: [
      {
        role: 'data',
        path: '.adal',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'aider-desk',
    name: 'AiderDesk',
    locations: [
      {
        role: 'data',
        path: '.aider-desk',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'amp',
    name: 'Amp',
    locations: [
      {
        role: 'data',
        path: '.config/amp',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    locations: [
      {
        role: 'data',
        path: '.gemini/antigravity',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'antigravity-cli',
    name: 'Antigravity CLI',
    bins: ['agy'],
    locations: [
      {
        role: 'data',
        path: '.gemini/antigravity-cli',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'astrbot',
    name: 'AstrBot',
    bins: ['astrbot'],
    locations: [
      {
        role: 'data',
        path: '.astrbot',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'augment',
    name: 'Augment',
    locations: [
      {
        role: 'data',
        path: '.augment',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'autohand-code',
    name: 'Autohand Code CLI',
    locations: [
      {
        role: 'data',
        path: '.autohand',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'bob',
    name: 'IBM Bob',
    locations: [
      {
        role: 'data',
        path: '.bob',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'cline',
    name: 'Cline',
    bins: ['cline'],
    locations: [
      {
        role: 'data',
        path: '.cline',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'codearts-agent',
    name: 'CodeArts Agent',
    locations: [
      {
        role: 'data',
        path: '.codeartsdoer',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'codebuddy',
    name: 'CodeBuddy',
    bins: ['codebuddy'],
    locations: [
      {
        role: 'data',
        path: '.codebuddy',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'codemaker',
    name: 'Codemaker',
    locations: [
      {
        role: 'data',
        path: '.codemaker',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'codestudio',
    name: 'Code Studio',
    locations: [
      {
        role: 'data',
        path: '.codestudio',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'command-code',
    name: 'Command Code',
    bins: ['command-code'],
    locations: [
      {
        role: 'data',
        path: '.commandcode',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'continue',
    name: 'Continue',
    locations: [
      {
        role: 'data',
        path: '.continue',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'cortex',
    name: 'Cortex Code',
    locations: [
      {
        role: 'data',
        path: '.snowflake/cortex',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'crush',
    name: 'Crush',
    bins: ['crush'],
    locations: [
      {
        role: 'data',
        path: '.config/crush',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'deepagents',
    name: 'Deep Agents',
    locations: [
      {
        role: 'data',
        path: '.deepagents',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'devin',
    name: 'Devin for Terminal',
    bins: ['devin'],
    locations: [
      {
        role: 'data',
        path: '.config/devin',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'dexto',
    name: 'Dexto',
    locations: [
      {
        role: 'data',
        path: '.dexto',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'droid',
    name: 'Droid',
    bins: ['droid'],
    locations: [
      {
        role: 'data',
        path: '.factory',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'firebender',
    name: 'Firebender',
    locations: [
      {
        role: 'data',
        path: '.firebender',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'forgecode',
    name: 'ForgeCode',
    locations: [
      {
        role: 'data',
        path: '.forge',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'fx',
    name: 'fx',
    locations: [
      {
        role: 'data',
        path: '.fx',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    bins: ['copilot'],
    locations: [
      {
        role: 'data',
        path: '.copilot',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'goose',
    name: 'Goose',
    bins: ['goose'],
    locations: [
      {
        role: 'data',
        path: '.config/goose',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'grok',
    name: 'Grok Build',
    locations: [
      {
        role: 'data',
        path: '.grok',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'hermes-agent',
    name: 'Hermes Agent',
    bins: ['hermes'],
    locations: [
      {
        role: 'data',
        path: '.hermes',
        env: 'HERMES_HOME',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'iflow-cli',
    name: 'iFlow CLI',
    locations: [
      {
        role: 'data',
        path: '.iflow',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'inference-sh',
    name: 'inference.sh',
    locations: [
      {
        role: 'data',
        path: '.inferencesh',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'jazz',
    name: 'Jazz',
    locations: [
      {
        role: 'data',
        path: '.jazz',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'junie',
    name: 'Junie',
    locations: [
      {
        role: 'data',
        path: '.junie',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'kilo',
    name: 'Kilo Code',
    locations: [
      {
        role: 'data',
        path: '.kilo',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'data',
        path: '.kilocode',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'kimchi',
    name: 'Kimchi',
    locations: [
      {
        role: 'data',
        path: '.config/kimchi',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'kimi-code-cli',
    name: 'Kimi Code CLI',
    bins: ['kimi'],
    locations: [
      {
        role: 'data',
        path: '.kimi-code',
        env: 'KIMI_CODE_HOME',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'data',
        path: '.kimi',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'kiro-cli',
    name: 'Kiro CLI',
    locations: [
      {
        role: 'data',
        path: '.kiro',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'kode',
    name: 'Kode',
    locations: [
      {
        role: 'data',
        path: '.kode',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'lingma',
    name: 'Lingma',
    locations: [
      {
        role: 'data',
        path: '.lingma',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'loaf',
    name: 'Loaf',
    locations: [
      {
        role: 'data',
        path: '.loaf',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'mcpjam',
    name: 'MCPJam',
    locations: [
      {
        role: 'data',
        path: '.mcpjam',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'minimax-code',
    name: 'MiniMax Code',
    bins: ['mcode'],
    locations: [
      {
        role: 'data',
        path: '.minimax',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'install',
        base: 'APPLICATIONS',
        path: 'MiniMax Code.app',
        type: 'dir',
        kind: 'config',
        platforms: ['darwin'],
      },
    ],
  },
  {
    id: 'mistral-vibe',
    name: 'Mistral Vibe',
    locations: [
      {
        role: 'data',
        path: '.vibe',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'moxby',
    name: 'Moxby',
    locations: [
      {
        role: 'data',
        path: '.moxby',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'mux',
    name: 'Mux',
    locations: [
      {
        role: 'data',
        path: '.mux',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'neovate',
    name: 'Neovate',
    locations: [
      {
        role: 'data',
        path: '.neovate',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'ona',
    name: 'Ona',
    locations: [
      {
        role: 'data',
        path: '.ona',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'openclaw',
    name: 'OpenClaw',
    bins: ['openclaw'],
    locations: [
      {
        role: 'data',
        path: '.openclaw',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'data',
        path: '.clawdbot',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'data',
        path: '.moltbot',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'openhands',
    name: 'OpenHands',
    locations: [
      {
        role: 'data',
        path: '.openhands',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'pi',
    name: 'Pi',
    bins: ['pi'],
    locations: [
      {
        role: 'data',
        path: '.pi/agent',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'pochi',
    name: 'Pochi',
    locations: [
      {
        role: 'data',
        path: '.pochi',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'posit-assistant',
    name: 'Posit Assistant',
    locations: [
      {
        role: 'data',
        path: '.posit/assistant',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'data',
        path: '.positai',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'qoder',
    name: 'Qoder',
    bins: ['qoder'],
    locations: [
      {
        role: 'data',
        path: '.qoder',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'qoder-cn',
    name: 'Qoder CN',
    bins: ['qoder-cn'],
    locations: [
      {
        role: 'data',
        path: '.qoder-cn',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'qwen-code',
    name: 'Qwen Code',
    bins: ['qwen'],
    locations: [
      {
        role: 'data',
        path: '.qwen',
        env: 'QWEN_HOME',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'reasonix',
    name: 'Reasonix',
    bins: ['reasonix'],
    locations: [
      {
        role: 'data',
        path: '.reasonix',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'roo',
    name: 'Roo Code',
    locations: [
      {
        role: 'data',
        path: '.roo',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'rovodev',
    name: 'Rovo Dev',
    locations: [
      {
        role: 'data',
        path: '.rovodev',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'sarvam-code',
    name: 'Sarvam Code',
    locations: [
      {
        role: 'data',
        path: '.sarvam',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'tabnine-cli',
    name: 'Tabnine CLI',
    locations: [
      {
        role: 'data',
        path: '.tabnine',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'terramind',
    name: 'Terramind',
    locations: [
      {
        role: 'data',
        path: '.terramind',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'tinycloud',
    name: 'Tinycloud',
    locations: [
      {
        role: 'data',
        path: '.tinycloud',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'trae',
    name: 'Trae',
    locations: [
      {
        role: 'data',
        path: '.trae',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'trae-cn',
    name: 'Trae CN',
    locations: [
      {
        role: 'data',
        path: '.trae-cn',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'warp',
    name: 'Warp',
    locations: [
      {
        role: 'data',
        path: '.warp',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    locations: [
      {
        role: 'data',
        path: '.codeium/windsurf',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'zcode',
    name: 'ZCode',
    locations: [
      {
        role: 'data',
        path: '.zcode',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'install',
        base: 'APPLICATIONS',
        path: 'ZCode.app',
        type: 'dir',
        kind: 'config',
        platforms: ['darwin'],
      },
    ],
  },
  {
    id: 'zencoder',
    name: 'Zencoder',
    locations: [
      {
        role: 'data',
        path: '.zencoder',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'zenflow',
    name: 'Zenflow',
    locations: [
      {
        role: 'data',
        path: '.zencoder',
        type: 'dir',
        kind: 'config',
      },
    ],
  },

  // Additional inventory cross-checked against yetone/magpie's registry
  // (internal/agent, 2026-12). Only data locations and verifiable bin hints.
  {
    id: 'aionui',
    name: 'AionUi',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'AionUi',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'air',
    name: 'JetBrains Air',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'JetBrains/Air',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'air-ide',
    name: 'Air (JetBrains IDEs)',
    locations: [
      {
        role: 'data',
        path: '.jetbrains/acp.json',
        type: 'file',
        kind: 'config',
      },
    ],
  },
  {
    id: 'alma',
    name: 'Alma',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'alma',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'data',
        base: 'XDG_DATA_HOME',
        path: 'alma',
        type: 'dir',
        kind: 'history',
        platforms: ['linux'],
      },
    ],
  },
  {
    id: 'ante',
    name: 'Ante',
    bins: ['ante'],
    locations: [
      {
        role: 'data',
        path: '.ante',
        env: 'ANTE_HOME',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'aside',
    name: 'Aside',
    bins: ['aside'],
    locations: [
      {
        role: 'data',
        path: '.aside',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'atomcode',
    name: 'AtomCode',
    bins: ['atomcode'],
    locations: [
      {
        role: 'data',
        path: '.atomcode',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'avibe',
    name: 'Avibe',
    locations: [
      {
        role: 'data',
        path: '.avibe',
        env: 'AVIBE_HOME',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'data',
        path: '.vibe_remote',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'cherrystudio',
    name: 'Cherry Studio',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'CherryStudio',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'cindy',
    name: 'Cindy',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'Cindy',
        type: 'dir',
        kind: 'history',
      },
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'CindyGlobal',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'claude-desktop',
    name: 'Claude Desktop',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'Claude',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'craft-agents',
    name: 'Craft Agents',
    locations: [
      {
        role: 'data',
        path: '.craft-agent',
        env: 'CRAFT_CONFIG_DIR',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'dim',
    name: 'Dim',
    bins: ['dima'],
    locations: [
      {
        role: 'data',
        path: '.dimcode-alpha',
        env: 'DIMCODE_HOME',
        type: 'dir',
        kind: 'config',
      },
      {
        role: 'data',
        path: '.dimcode',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'dsh',
    name: 'dsh',
    bins: ['dsh'],
    locations: [
      {
        role: 'data',
        path: '.dsh',
        env: 'DSH_HOME',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'empryo',
    name: 'Empryo',
    bins: ['empryo'],
    locations: [
      {
        role: 'data',
        path: '.empryo',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'grok-app',
    name: 'Grok App',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'com.grokapp.grok-app',
        type: 'dir',
        kind: 'history',
        platforms: ['darwin'],
      },
      {
        role: 'data',
        base: 'APPDATA',
        path: 'grokapp/grok-app/data',
        type: 'dir',
        kind: 'history',
        platforms: ['win32'],
      },
      {
        role: 'data',
        base: 'XDG_DATA_HOME',
        path: 'grok-app',
        type: 'dir',
        kind: 'history',
        platforms: ['linux'],
      },
    ],
  },
  {
    id: 'hanako',
    name: 'OpenHanako',
    locations: [
      {
        role: 'data',
        path: '.hanako',
        env: 'HANA_HOME',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'jcode',
    name: 'jcode',
    bins: ['jcode'],
    locations: [
      {
        role: 'data',
        path: '.jcode',
        env: 'JCODE_HOME',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'kun',
    name: 'Kun',
    locations: [
      {
        role: 'data',
        path: '.kun',
        env: 'KUN_DATA_DIR',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'liveagent',
    name: 'LiveAgent',
    locations: [
      {
        role: 'data',
        path: '.liveagent',
        env: 'LIVEAGENT_HOME',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'miniq',
    name: 'miniQ',
    bins: ['miniq'],
    locations: [
      {
        role: 'data',
        base: 'XDG_DATA_HOME',
        path: 'miniq',
        env: 'MINIQ_DATA_DIR',
        type: 'dir',
        kind: 'config',
        platforms: ['darwin', 'linux'],
      },
      {
        role: 'data',
        base: 'LOCALAPPDATA',
        path: 'miniq',
        env: 'MINIQ_DATA_DIR',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
    ],
  },
  {
    id: 'morph',
    name: 'Mister Morph',
    locations: [
      {
        role: 'data',
        path: '.morph',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'mothx',
    name: 'MothX',
    bins: ['mothx'],
    locations: [
      {
        role: 'data',
        base: 'APPDATA',
        path: 'mothx',
        env: 'MOTHX_DIR',
        type: 'dir',
        kind: 'config',
        platforms: ['win32'],
      },
      {
        role: 'data',
        path: '.mothx',
        env: 'MOTHX_DIR',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'muse',
    name: 'Muse Code',
    bins: ['muse'],
    locations: [
      {
        role: 'data',
        base: 'XDG_CONFIG_HOME',
        path: 'muse',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'nanobot',
    name: 'nanobot',
    locations: [
      {
        role: 'data',
        path: '.nanobot',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'newmax',
    name: 'NewMax',
    locations: [
      {
        role: 'data',
        path: '.newmax',
        env: 'NEWMAX_USER_DATA_DIR',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'nowledge-mem',
    name: 'Nowledge Mem',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'co.nowledge.mem.desktop',
        env: 'NMEM_APP_CONFIG_DIR',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'obsidian',
        type: 'dir',
        kind: 'history',
      },
      {
        role: 'data',
        path: '.var/app/md.obsidian.Obsidian/config/obsidian',
        type: 'dir',
        kind: 'history',
        platforms: ['linux'],
      },
      {
        role: 'data',
        path: 'snap/obsidian/current/.config/obsidian',
        type: 'dir',
        kind: 'history',
        platforms: ['linux'],
      },
    ],
  },
  {
    id: 'omp',
    name: 'omp',
    bins: ['omp'],
    locations: [
      {
        role: 'data',
        path: '.omp/agent',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'openbot',
    name: 'OpenBot',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'OpenBot',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'openchamber',
    name: 'OpenChamber',
    bins: ['openchamber'],
    locations: [
      {
        role: 'data',
        base: 'XDG_CONFIG_HOME',
        path: 'openchamber',
        env: 'OPENCHAMBER_DATA_DIR',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'openmausbot',
    name: 'OpenMausBot',
    locations: [
      {
        role: 'data',
        path: '.openmausbot',
        env: 'OMB_DATA_DIR',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'openpencil',
    name: 'OpenPencil',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'openpencil',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'orca',
    name: 'Orca',
    locations: [
      {
        role: 'data',
        base: 'USER_CONFIG',
        path: 'Orca',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'paimon',
    name: 'Paimon',
    bins: ['paimon'],
    locations: [
      {
        role: 'data',
        base: 'XDG_CONFIG_HOME',
        path: 'paimon',
        env: 'PAIMON_CONFIG_HOME',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'paseo',
    name: 'Paseo',
    locations: [
      {
        role: 'data',
        path: '.paseo',
        env: 'PASEO_HOME',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'pencil',
    name: 'Pencil',
    locations: [
      {
        role: 'data',
        path: '.pencil',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'pi-desktop',
    name: 'PI-Desktop',
    locations: [
      {
        role: 'data',
        path: '.pi-desktop',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'qwenpaw',
    name: 'QwenPaw',
    bins: ['qwenpaw'],
    locations: [
      {
        role: 'data',
        path: '.qwenpaw',
        env: 'QWENPAW_WORKING_DIR',
        type: 'dir',
        kind: 'history',
      },
      {
        role: 'data',
        path: '.copaw',
        type: 'dir',
        kind: 'history',
      },
    ],
  },
  {
    id: 'raycast',
    name: 'Raycast',
    locations: [
      {
        role: 'data',
        base: 'XDG_CONFIG_HOME',
        path: 'raycast',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'shelley',
    name: 'Shelley',
    bins: ['shelley'],
    locations: [
      {
        role: 'data',
        base: 'XDG_CONFIG_HOME',
        path: 'shelley',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'snow',
    name: 'Snow CLI',
    bins: ['snow'],
    locations: [
      {
        role: 'data',
        path: '.snow',
        env: 'SNOW_CONFIG_DIR',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'stepcode',
    name: 'StepCode',
    bins: ['step'],
    locations: [
      {
        role: 'data',
        path: '.stepcode',
        env: 'STEPCODE_CONFIG_DIR',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 't3code',
    name: 'T3 Code',
    locations: [
      {
        role: 'data',
        path: '.t3',
        env: 'T3CODE_HOME',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'wox',
    name: 'Wox',
    locations: [
      {
        role: 'data',
        path: '.wox',
        type: 'dir',
        kind: 'history',
      },
    ],
  },

  // Eve and PromptScript only identify project files; do not invent home cleanup targets.
  {
    id: 'eve',
    name: 'Eve',
    locations: [],
  },
  {
    id: 'promptscript',
    name: 'PromptScript',
    locations: [],
  },
  // These are shared global skill locations, not evidence of a Replit/Universal installation.
  {
    id: 'replit',
    name: 'Replit',
    locations: [
      {
        role: 'data',
        path: 'agents/skills',
        base: 'XDG_CONFIG_HOME',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
  {
    id: 'universal',
    name: 'Universal',
    locations: [
      {
        role: 'data',
        path: 'agents/skills',
        base: 'XDG_CONFIG_HOME',
        type: 'dir',
        kind: 'config',
      },
    ],
  },
]
