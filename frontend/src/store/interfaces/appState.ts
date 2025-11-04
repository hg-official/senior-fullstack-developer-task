import { User } from "./user";

export interface AppState {
  errorMessage: string | null;
  user: User | null;
}
