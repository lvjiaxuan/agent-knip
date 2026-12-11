import type { Ctx } from '../types'
import { extname, join } from 'node:path'
import { isFileSync } from '../fs'

export interface BinaryHit {
  bin: string
  path: string
  /** `.cmd` / `.bat` need a shell, so they are installed evidence but never probed. */
  probeable: boolean
}

const UNPROBEABLE = new Set(['.cmd', '.bat', '.ps1'])

/**
 * Resolve a command on PATH without spawning anything. On Windows the
 * extensions from PATHEXT are appended; commands are never run here.
 */
export function findBinary(ctx: Ctx, bins: string[] = []): BinaryHit | undefined {
  if (bins.length > 0 && ctx.env.PATH === undefined && ctx.env.Path === undefined) {
    throw new Error('PATH 不可用；未执行命令检测')
  }
  const dirs = searchDirs(ctx)
  const extensions = candidateExtensions(ctx)

  for (const bin of bins) {
    const hit = findInDirs(bin, dirs, extensions)
    if (hit) {
      return hit
    }
  }
}

function searchDirs(ctx: Ctx): string[] {
  const rawPath = ctx.env.PATH ?? ctx.env.Path ?? ''
  const delimiter = ctx.platform === 'win32'
    ? ';'
    : ':'
  const dirs = rawPath
    .split(delimiter)
    .map(dir => dir.trim().replace(/^"(.*)"$/, '$1'))
    .filter(Boolean)
  // PATH is not the whole story: installers write beside it, and a GUI or
  // an old shell may hold a PATH from before the install. These are the
  // well-known launcher folders, never a shelled-out lookup.
  return [
    ...new Set([
      ...dirs,
      ...userBinDirs(ctx),
    ]),
  ]
}

function userBinDirs(ctx: Ctx): string[] {
  if (ctx.platform === 'win32') {
    const appData = ctx.env.APPDATA?.trim()
    const localAppData = ctx.env.LOCALAPPDATA?.trim()
    return [
      appData && join(appData, 'npm'),
      localAppData && join(localAppData, 'pnpm'),
      localAppData && join(localAppData, 'Volta', 'bin'),
      join(ctx.home, '.local', 'bin'),
      join(ctx.home, '.bun', 'bin'),
      join(ctx.home, '.volta', 'bin'),
      join(ctx.home, '.cargo', 'bin'),
    ].filter((dir): dir is string => Boolean(dir))
  }
  return [
    join(ctx.home, '.local', 'bin'),
    join(ctx.home, 'bin'),
    join(ctx.home, '.npm-global', 'bin'),
    join(ctx.home, '.bun', 'bin'),
    join(ctx.home, '.volta', 'bin'),
    join(ctx.home, '.cargo', 'bin'),
    ...(ctx.platform === 'darwin'
      ? [
          join(ctx.home, 'Library', 'pnpm'),
          '/opt/homebrew/bin',
        ]
      : [
          join(ctx.home, '.local', 'share', 'pnpm'),
        ]),
    '/usr/local/bin',
    '/usr/bin',
  ]
}

function candidateExtensions(ctx: Ctx): string[] {
  if (ctx.platform !== 'win32') {
    return ['']
  }
  return [
    ...(ctx.env.PATHEXT ?? '.COM;.EXE;.BAT;.CMD').split(';').filter(Boolean),
    '',
  ]
}

function findInDirs(bin: string, dirs: string[], extensions: string[]): BinaryHit | undefined {
  for (const dir of dirs) {
    for (const extension of extensions) {
      if (extension && bin.toLowerCase().endsWith(extension.toLowerCase())) {
        continue
      }
      const candidate = join(dir, bin + extension)
      if (!isFileSync(candidate)) {
        continue
      }
      return { bin, path: candidate, probeable: !UNPROBEABLE.has(extname(candidate).toLowerCase()) }
    }
  }
}
