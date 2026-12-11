import { assertNever } from "../../types/assertNever";
export interface TableUiState { searchInput: string }
export type TableUiAction =
  | { type: "search/changed"; payload: string }
  | { type: "search/cleared" };
export const initialTableUiState: TableUiState = { searchInput: "" };
export function tableUiReducer(state: TableUiState, action: TableUiAction): TableUiState {
  switch (action.type) {
    case "search/changed": return { ...state,searchInput: action.payload };
    case "search/cleared": return { ...state,searchInput: "" };
    default: return assertNever(action);
  }
}
