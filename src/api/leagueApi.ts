export type Team = {
    id: number;
    name: string;
};

export type Match = {
  id?: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number | null;
  awayScore?: number | null;
  played?: boolean;
};

export type WeekFixture = {
    week: number;
    matches: Match[];
};

export type StandingsEntry = {
    team: string;
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goalDifference: number;
    points: number;
};

export type Prediction = {
    team: string;
    percentage: number;
};

type ApiTeamStatistics = {
  played?: number;
  wins?: number;
  draws?: number;
  losses?: number;
  goal_difference?: number;
  points?: number;
  won_matches_count?: number;
  lost_matches_count?: number;
  drawn_matches_count?: number;
  matches_played?: number;
};

type ApiTeam = {
  id: string;
  name: string;
  power?: number;
  statistics: ApiTeamStatistics;
};

type ApiMatch = {
  id: string;
  week?: number;
  home_team: { id: string; name: string } | string;
  away_team: { id: string; name: string } | string;
  home_team_goals?: number;
  away_team_goals?: number;
  home_goals?: number | null;
  away_goals?: number | null;
  is_played?: boolean;
};

type ApiStanding = {
  team: { id: string; name: string };
  played: number;
  won: number;
  draw: number;
  lost: number;
  goal_difference: number;
  points: number;
};

type LeagueResponse = {
  league_id?: string;
  id?: string;
  status: string;
  teams: ApiTeam[];
  matches?: ApiMatch[] | ApiMatch[][];
  standings?: ApiStanding[];
};

const API_BASE_URL = "http://localhost:8080/v1";

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
            "Content-Type": "application/json",
            ...options?.headers,
        },
        ...options,
    });

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
};

const chunkMatches = (matches: ApiMatch[], chunkSize: number): ApiMatch[][] => {
  const grouped: ApiMatch[][] = [];
  for (let i = 0; i < matches.length; i += chunkSize) {
    grouped.push(matches.slice(i, i + chunkSize));
    }
    return grouped;
};

export const normalizeFixtures = (matches?: LeagueResponse["matches"]): WeekFixture[] => {
  if (!matches || matches.length === 0) {
    return [];
  }

    const matchGroups = Array.isArray(matches[0])
        ? (matches as ApiMatch[][])
        : chunkMatches(matches as ApiMatch[], 2);

  return matchGroups.map((group, index) => ({
    week: index + 1,
    matches: group.map((match) => {
      const homeTeam =
        typeof match.home_team === "string" ? match.home_team : match.home_team.name;
      const awayTeam =
        typeof match.away_team === "string" ? match.away_team : match.away_team.name;
      return {
        id: match.id,
        homeTeam,
        awayTeam,
        homeScore:
          match.home_goals !== undefined && match.home_goals !== null
            ? match.home_goals
            : match.home_team_goals,
        awayScore:
          match.away_goals !== undefined && match.away_goals !== null
            ? match.away_goals
            : match.away_team_goals,
        played: match.is_played,
      };
    }),
  }));
};

export const mapStandings = (teams: ApiTeam[], standings?: ApiStanding[]): StandingsEntry[] => {
  if (standings && standings.length > 0) {
    return standings.map((entry) => ({
      team: entry.team.name,
      played: entry.played,
      won: entry.won,
      drawn: entry.draw,
      lost: entry.lost,
      goalDifference: entry.goal_difference,
      points: entry.points,
    }));
  }

  return teams.map((team) => {
    const stats = team.statistics ?? {};
    const won = stats.wins ?? stats.won_matches_count ?? 0;
    const drawn = stats.draws ?? stats.drawn_matches_count ?? 0;
    const lost = stats.losses ?? stats.lost_matches_count ?? 0;
    const played = stats.played ?? stats.matches_played ?? won + drawn + lost;
    return {
      team: team.name,
      played,
      won,
      drawn,
      lost,
      goalDifference: stats.goal_difference ?? 0,
      points: stats.points ?? 0,
    };
  });
};

export const computePredictions = (standings: StandingsEntry[]): Prediction[] => {
    const totalPoints = standings.reduce((sum, entry) => sum + entry.points, 0);
    return standings.map((entry) => ({
        team: entry.team,
        percentage: totalPoints === 0 ? 0 : Math.round((entry.points / totalPoints) * 100),
    }));
};

export const fetchLeague = async (leagueId: string): Promise<LeagueResponse> =>
  request<LeagueResponse>(`/leagues/${leagueId}`);

export const createLeague = async (
    teams: Array<{ name: string; power: number }>,
): Promise<{ league_id: string }> =>
    request<{ league_id: string }>("/leagues", {
        method: "POST",
        body: JSON.stringify({ teams }),
    });

export const generateFixtures = async (leagueId: string): Promise<void> =>
    request<void>(`/leagues/${leagueId}/fixtures`, { method: "POST" });

export const startSimulation = async (leagueId: string): Promise<void> =>
    request<void>(`/leagues/${leagueId}/simulation`, { method: "POST" });

export const playNextWeek = async (leagueId: string): Promise<void> =>
    request<void>(`/leagues/${leagueId}/simulation/weeks/next`, { method: "POST" });

export const playAllWeeks = async (leagueId: string): Promise<void> =>
    request<void>(`/leagues/${leagueId}/simulation/weeks`, { method: "POST" });

export const resetSimulation = async (leagueId: string): Promise<void> =>
    request<void>(`/leagues/${leagueId}/simulation`, { method: "DELETE" });

export const updateMatchResult = async (
    leagueId: string,
    matchId: string,
    payload: { home_team_goals: number; away_team_goals: number },
): Promise<ApiMatch> =>
    request<ApiMatch>(`/leagues/${leagueId}/matches/${matchId}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });

export const DEFAULT_TEAMS = [
    { name: "Liverpool", power: 90 },
    { name: "Manchester City", power: 88 },
    { name: "Chelsea", power: 85 },
    { name: "Arsenal", power: 80 },
];
