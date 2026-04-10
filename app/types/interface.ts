export interface CommentBoxPropTypes {
  user: {
    first_name: string;
    last_name: string;
  };
  comment: string;
  created_at: string;
}

export interface ContextType {
  token?: string | null;
  setToken: React.Dispatch<React.SetStateAction<string | null>>;
  isLoadToken?: boolean;
}

export interface userStateTypes {
  id: number | null;
  state: boolean;
}
