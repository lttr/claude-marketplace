#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"

const CONFIG_DIR = process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), ".claude")
const CACHE_DIR = join(CONFIG_DIR, "custom-cache")
const STATE_PATH = join(CACHE_DIR, "cc-changelog-state.json")

// The version comes from the caller, not from `claude --version`: Claude Code can
// auto-update mid-run, and that would skip a release that was never shown.
const version = process.argv[2]
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  console.error(
    "Usage: cc-changelog-advance.ts <last-shown-version>, e.g. 2.1.354",
  )
  process.exit(1)
}

const state = {
  lastRun: new Date().toISOString().slice(0, 10),
  lastVersion: version,
}
mkdirSync(CACHE_DIR, { recursive: true })
writeFileSync(STATE_PATH, JSON.stringify(state, null, 2) + "\n")

console.log(JSON.stringify({ advanced: true, version }))
