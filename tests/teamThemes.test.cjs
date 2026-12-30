const { test } = require('node:test')
const assert = require('node:assert/strict')
const {
  TEAMS,
  DEFAULT_THEME,
  TEAM_GROUPS,
  findTheme,
} = require('../.test-dist/teamThemes.js')

const expectedIds =
  'ATL BOS BKN CHA CHI CLE DAL DEN DET GSW HOU IND LAC LAL MEM MIA MIL MIN NOP NYK OKC ORL PHI PHX POR SAC SAS TOR UTA WAS'.split(
    ' ',
  )

test('includes all 30 unique NBA teams and 15 in each conference', () => {
  assert.deepEqual(TEAMS.map((team) => team.id).sort(), expectedIds.sort())
  assert.equal(new Set(TEAMS.map((team) => team.name)).size, 30)
  assert.deepEqual(
    TEAM_GROUPS.map((group) => group.teams.length),
    [15, 15],
  )
})

test('all theme values are valid hex colors and lookup is safe', () => {
  for (const theme of [DEFAULT_THEME, ...TEAMS]) {
    assert.match(theme.primary, /^#[0-9A-F]{6}$/i)
    assert.match(theme.accent, /^#[0-9A-F]{6}$/i)
    assert.equal(findTheme(theme.id), theme)
  }
  for (const id of [
    null,
    undefined,
    '',
    'unknown',
    '__proto__',
    'constructor',
  ]) {
    assert.equal(findTheme(id), DEFAULT_THEME)
  }
})

function luminance(hex) {
  const channels = hex
    .slice(1)
    .match(/../g)
    .map((n) => {
      const c = parseInt(n, 16) / 255
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}
function contrast(a, b) {
  const colors = [luminance(a), luminance(b)].sort((a, b) => b - a)
  return (colors[0] + 0.05) / (colors[1] + 0.05)
}

test('accent stays readable against the dark base for every theme', () => {
  for (const theme of [DEFAULT_THEME, ...TEAMS]) {
    assert.ok(contrast(theme.accent, '#161619') >= 4.5, theme.name)
    assert.ok(contrast(theme.accent, '#242427') >= 4.5, theme.name)
  }
})
