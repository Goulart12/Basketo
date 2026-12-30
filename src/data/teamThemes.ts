export type Conference = 'Leste' | 'Oeste'

export interface TeamTheme {
  readonly id: string
  readonly name: string
  readonly primary: string
  readonly accent: string
  readonly conference?: Conference
}

export const DEFAULT_THEME: TeamTheme = {
  id: 'NBA',
  name: 'Tema Basketo',
  primary: '#F9A03F',
  accent: '#FFD5A4',
}

// Paletas inspiradas nas franquias, ajustadas para leitura em superfícies escuras.
// Não representam necessariamente os valores exatos dos manuais de marca.
export const TEAMS: readonly TeamTheme[] = [
  {
    id: 'ATL',
    name: 'Atlanta Hawks',
    conference: 'Leste',
    primary: '#E03A3E',
    accent: '#FFB5B5',
  },
  {
    id: 'BOS',
    name: 'Boston Celtics',
    conference: 'Leste',
    primary: '#007A33',
    accent: '#8DE2AA',
  },
  {
    id: 'BKN',
    name: 'Brooklyn Nets',
    conference: 'Leste',
    primary: '#A3A3A3',
    accent: '#F3F3F3',
  },
  {
    id: 'CHA',
    name: 'Charlotte Hornets',
    conference: 'Leste',
    primary: '#1D8C91',
    accent: '#B2EEED',
  },
  {
    id: 'CHI',
    name: 'Chicago Bulls',
    conference: 'Leste',
    primary: '#CE1141',
    accent: '#FF95A9',
  },
  {
    id: 'CLE',
    name: 'Cleveland Cavaliers',
    conference: 'Leste',
    primary: '#860038',
    accent: '#FFB81C',
  },
  {
    id: 'DAL',
    name: 'Dallas Mavericks',
    conference: 'Oeste',
    primary: '#00538C',
    accent: '#A5D5F7',
  },
  {
    id: 'DEN',
    name: 'Denver Nuggets',
    conference: 'Oeste',
    primary: '#24478F',
    accent: '#FEC524',
  },
  {
    id: 'DET',
    name: 'Detroit Pistons',
    conference: 'Leste',
    primary: '#C8102E',
    accent: '#A7C7FF',
  },
  {
    id: 'GSW',
    name: 'Golden State Warriors',
    conference: 'Oeste',
    primary: '#285CB4',
    accent: '#FFC72C',
  },
  {
    id: 'HOU',
    name: 'Houston Rockets',
    conference: 'Oeste',
    primary: '#CE1141',
    accent: '#E8E8E8',
  },
  {
    id: 'IND',
    name: 'Indiana Pacers',
    conference: 'Leste',
    primary: '#294E84',
    accent: '#FDBB30',
  },
  {
    id: 'LAC',
    name: 'LA Clippers',
    conference: 'Oeste',
    primary: '#1D428A',
    accent: '#FF9FA7',
  },
  {
    id: 'LAL',
    name: 'Los Angeles Lakers',
    conference: 'Oeste',
    primary: '#7743B7',
    accent: '#FDB927',
  },
  {
    id: 'MEM',
    name: 'Memphis Grizzlies',
    conference: 'Oeste',
    primary: '#5D76A9',
    accent: '#C6DAFF',
  },
  {
    id: 'MIA',
    name: 'Miami Heat',
    conference: 'Leste',
    primary: '#98002E',
    accent: '#F9A01B',
  },
  {
    id: 'MIL',
    name: 'Milwaukee Bucks',
    conference: 'Leste',
    primary: '#00471B',
    accent: '#EEE1C6',
  },
  {
    id: 'MIN',
    name: 'Minnesota Timberwolves',
    conference: 'Oeste',
    primary: '#236192',
    accent: '#A6E952',
  },
  {
    id: 'NOP',
    name: 'New Orleans Pelicans',
    conference: 'Oeste',
    primary: '#263B60',
    accent: '#E7C88B',
  },
  {
    id: 'NYK',
    name: 'New York Knicks',
    conference: 'Leste',
    primary: '#1760B2',
    accent: '#F58426',
  },
  {
    id: 'OKC',
    name: 'Oklahoma City Thunder',
    conference: 'Oeste',
    primary: '#007AC1',
    accent: '#FFC49D',
  },
  {
    id: 'ORL',
    name: 'Orlando Magic',
    conference: 'Leste',
    primary: '#0077C0',
    accent: '#A4D8FF',
  },
  {
    id: 'PHI',
    name: 'Philadelphia 76ers',
    conference: 'Leste',
    primary: '#006BB6',
    accent: '#FF9EAA',
  },
  {
    id: 'PHX',
    name: 'Phoenix Suns',
    conference: 'Oeste',
    primary: '#673F93',
    accent: '#FFA76E',
  },
  {
    id: 'POR',
    name: 'Portland Trail Blazers',
    conference: 'Oeste',
    primary: '#E03A3E',
    accent: '#E8E8E8',
  },
  {
    id: 'SAC',
    name: 'Sacramento Kings',
    conference: 'Oeste',
    primary: '#5A2D81',
    accent: '#CEC1EB',
  },
  {
    id: 'SAS',
    name: 'San Antonio Spurs',
    conference: 'Oeste',
    primary: '#787E86',
    accent: '#E2E8EF',
  },
  {
    id: 'TOR',
    name: 'Toronto Raptors',
    conference: 'Leste',
    primary: '#CE1141',
    accent: '#E4B8C5',
  },
  {
    id: 'UTA',
    name: 'Utah Jazz',
    conference: 'Oeste',
    primary: '#6850A4',
    accent: '#B4A2F3',
  },
  {
    id: 'WAS',
    name: 'Washington Wizards',
    conference: 'Leste',
    primary: '#C8102E',
    accent: '#C4D4F1',
  },
]

export const TEAM_GROUPS = (['Leste', 'Oeste'] as const).map((conference) => ({
  conference,
  teams: TEAMS.filter((team) => team.conference === conference),
}))

export function findTheme(id: string | null | undefined): TeamTheme {
  return TEAMS.find((team) => team.id === id) ?? DEFAULT_THEME
}
