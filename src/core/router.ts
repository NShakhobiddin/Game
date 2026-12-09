import { signal } from '@preact/signals';
import type { GameId } from '@/content/games';

export type Route =
  | { name: 'boot' }
  | { name: 'welcome' }
  | { name: 'setup'; first: boolean }
  | { name: 'interests' }
  | { name: 'who' }
  | { name: 'map' }
  | { name: 'game'; id: GameId; journey: boolean }
  | { name: 'album'; game?: GameId; sticker?: string }
  | { name: 'sleep'; why: 'limit' | 'bedtime' | 'done' }
  | { name: 'break' }
  | { name: 'gate'; then: 'parent' | 'extra' | 'setup' }
  | { name: 'parent' };

export const route = signal<Route>({ name: 'boot' });

export function go(r: Route): void {
  route.value = r;
}
