export interface MatchInterface {
  awayScore: number;
  awayTeam: TeamInterface;
  homeScore: number;
  homeTeam: TeamInterface;
  status: string;
  time: string;
  title: string;
}

export interface PlayerInterface {
  kills: number;
  username: string;
}

export interface TeamInterface {
  name: string;
  place: number;
  players: PlayerInterface[];
  points: number;
  total_kills: number;
}

export interface MatchRes {
  data: {
    matches: MatchInterface[];
    ok: boolean;
  };
}
