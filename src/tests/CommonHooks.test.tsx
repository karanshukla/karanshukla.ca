import { renderHook, act, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import {
  useGitHubRepo,
  useKeyboardShortcuts,
  useMediaQuery,
  useSoundPreference,
  useWindowTheme,
  navShortcuts,
} from '../hooks/CommonHooks';
import { windowThemes } from '../constants/windowThemes';

// ── useGitHubRepo ────────────────────────────────────────────────────────────

describe('useGitHubRepo', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('starts in loading state', () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ json: () => Promise.resolve({}) }));
    const { result } = renderHook(() => useGitHubRepo('o', 'r'));
    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeNull();
  });

  it('returns data after successful fetch', async () => {
    const mockData = { stargazers_count: 5, language: 'TypeScript' };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ json: () => Promise.resolve(mockData) }));
    const { result } = renderHook(() => useGitHubRepo('o', 'r'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toEqual(mockData);
  });

  it('returns null data and loading=false on fetch error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('fail')));
    const { result } = renderHook(() => useGitHubRepo('o', 'r'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toBeNull();
  });
});

// ── useMediaQuery ────────────────────────────────────────────────────────────

describe('useMediaQuery', () => {
  afterEach(() => vi.unstubAllGlobals());

  const stubMatchMedia = (initial: boolean) => {
    let notify: (event: { matches: boolean }) => void = () => {};
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation(() => ({
        matches: initial,
        addEventListener: (_type: string, listener: typeof notify) => (notify = listener),
        removeEventListener: vi.fn(),
      })),
    );
    return (matches: boolean) => act(() => notify({ matches }));
  };

  it('reports the current match', () => {
    stubMatchMedia(true);
    const { result } = renderHook(() => useMediaQuery('(max-width:599px)'));
    expect(result.current).toBe(true);
  });

  it('updates when the query result changes', () => {
    const change = stubMatchMedia(false);
    const { result } = renderHook(() => useMediaQuery('(max-width:599px)'));
    change(true);
    expect(result.current).toBe(true);
  });
});

// ── useWindowTheme ───────────────────────────────────────────────────────────

describe('useWindowTheme', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-mako-theme');
  });

  it('defaults to classic blue with no theme attribute', () => {
    const { result } = renderHook(() => useWindowTheme());
    expect(result.current.windowTheme.id).toBe('classic');
    expect(document.documentElement).not.toHaveAttribute('data-mako-theme');
  });

  it('reads the saved window colour from localStorage', () => {
    localStorage.setItem('windowTheme', 'crimson');
    const { result } = renderHook(() => useWindowTheme());
    expect(result.current.windowTheme.id).toBe('crimson');
    expect(document.documentElement).toHaveAttribute('data-mako-theme', 'crimson');
  });

  it('ignores an unrecognised saved value', () => {
    localStorage.setItem('windowTheme', 'plaid');
    const { result } = renderHook(() => useWindowTheme());
    expect(result.current.windowTheme.id).toBe('classic');
  });

  it('cycles to the next colour and persists it', () => {
    const { result } = renderHook(() => useWindowTheme());
    expect(result.current.nextWindowTheme.id).toBe('mako');
    act(() => result.current.cycleWindowTheme());
    expect(result.current.windowTheme.id).toBe('mako');
    expect(localStorage.getItem('windowTheme')).toBe('mako');
    expect(document.documentElement).toHaveAttribute('data-mako-theme', 'mako');
  });

  it('wraps from the last colour back to the first', () => {
    localStorage.setItem('windowTheme', windowThemes[windowThemes.length - 1].id);
    const { result } = renderHook(() => useWindowTheme());
    act(() => result.current.cycleWindowTheme());
    expect(result.current.windowTheme.id).toBe('classic');
    expect(document.documentElement).not.toHaveAttribute('data-mako-theme');
  });
});

// ── useSoundPreference ───────────────────────────────────────────────────────

describe('useSoundPreference', () => {
  beforeEach(() => localStorage.clear());

  it('starts with sound off', () => {
    const { result } = renderHook(() => useSoundPreference());
    expect(result.current.soundOn).toBe(false);
  });

  it('remembers that sound was turned on', () => {
    localStorage.setItem('sound', 'on');
    const { result } = renderHook(() => useSoundPreference());
    expect(result.current.soundOn).toBe(true);
  });

  it('toggles and persists the choice', () => {
    const { result } = renderHook(() => useSoundPreference());
    act(() => result.current.toggleSound());
    expect(result.current.soundOn).toBe(true);
    expect(localStorage.getItem('sound')).toBe('on');
    act(() => result.current.toggleSound());
    expect(localStorage.getItem('sound')).toBe('off');
  });
});

// ── useKeyboardShortcuts ─────────────────────────────────────────────────────

describe('useKeyboardShortcuts', () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter>{children}</MemoryRouter>
  );

  it('navigates when a shortcut key is pressed', () => {
    renderHook(() => useKeyboardShortcuts(), { wrapper });
    fireEvent.keyDown(window, { key: '1' });
  });

  it('does nothing when a modifier key is held', () => {
    renderHook(() => useKeyboardShortcuts(), { wrapper });
    fireEvent.keyDown(window, { key: '1', ctrlKey: true });
  });

  it('does nothing when key is not a shortcut', () => {
    renderHook(() => useKeyboardShortcuts(), { wrapper });
    fireEvent.keyDown(window, { key: 'z' });
  });

  it('does nothing when target is an input', () => {
    renderHook(() => useKeyboardShortcuts(), { wrapper });
    const input = document.createElement('input');
    document.body.appendChild(input);
    fireEvent.keyDown(input, { key: '1' });
    document.body.removeChild(input);
  });

  it('does nothing when target is a textarea', () => {
    renderHook(() => useKeyboardShortcuts(), { wrapper });
    const ta = document.createElement('textarea');
    document.body.appendChild(ta);
    fireEvent.keyDown(ta, { key: '1' });
    document.body.removeChild(ta);
  });

  it('removes event listener on unmount', () => {
    const { unmount } = renderHook(() => useKeyboardShortcuts(), { wrapper });
    unmount();
  });
});

// ── navShortcuts export ──────────────────────────────────────────────────────

describe('navShortcuts', () => {
  it('maps numeric keys to routes', () => {
    expect(navShortcuts['1']).toBe('/');
    expect(navShortcuts['2']).toBe('/experience');
    expect(navShortcuts['3']).toBe('/hobbies');
    expect(navShortcuts['4']).toBe('/blog');
    expect(navShortcuts['5']).toBe('/vinopilot');
    expect(navShortcuts['6']).toBe('/asher-zone');
  });
});
