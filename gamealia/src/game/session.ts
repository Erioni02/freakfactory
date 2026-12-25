import { GameState } from './state';

let instance: GameState | null = null;

/** The single game state, created after the platform SDK has loaded saved data. */
export function getState(): GameState {
  if (!instance) instance = new GameState();
  return instance;
}
