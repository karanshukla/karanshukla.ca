export interface WindowTheme {
  id: string;
  label: string;
  topLeft: string;
}

export const windowThemes: readonly WindowTheme[] = [
  { id: 'classic', label: 'classic blue', topLeft: '#0000b0' },
  { id: 'mako', label: 'mako green', topLeft: '#007458' },
  { id: 'crimson', label: 'shinra crimson', topLeft: '#941628' },
  { id: 'amethyst', label: 'midgar purple', topLeft: '#5c1c94' },
  { id: 'midnight', label: 'midnight dark', topLeft: '#242636' },
  { id: 'gold', label: 'gold saucer', topLeft: '#8a6410' },
];

export const defaultWindowTheme = windowThemes[0];
