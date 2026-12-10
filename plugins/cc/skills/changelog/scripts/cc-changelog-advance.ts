#!/usr/bin/env node
import { execFileSync } from "node:child_process"
import { mkdirSync, writeFileSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"

const CONFIG_DIR = process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), ".claude")
const CACHE_DIR = join(CONFIG_DIR, "custom-cache")
const STATE_PATH = join(CACHE_DIR, "cc-changelog-state.json")

const currentVersion = execFileSync("claude", ["--version"], {
  encoding: "utf8",
  stdio: ["ignore", "pipe", "inherit"],
})
  .trim()
  .replace(/[^0-9.]/g, "")
  .replace(/^\.+|\.+$/g, "")

const state = {
  lastRun: new Date().toISOString().slice(0, 10),
  lastVersion: currentVersion,
}
mkdirSync(CACHE_DIR, { recursive: true })
writeFileSync(STATE_PATH, JSON.stringify(state, null, 2) + "\n")

console.log(JSON.stringify({ advanced: true, version: currentVersion }))
