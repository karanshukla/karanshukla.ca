import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { defaultWindowTheme, windowThemes, type WindowTheme } from '../constants/windowThemes';

// --- GitHub API ---

interface GitHubRepo {
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

export const useGitHubRepo = (owner: string, repo: string) => {
  const [data, setData] = useState<GitHubRepo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.github.com/repos/${owner}/${repo}`)
      .then((r) => r.json())
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [owner, repo]);

  return { data, loading };
};

// --- Keyboard shortcuts ---

export const navShortcuts: Record<string, string> = {
  '1': '/',
  '2': '/experience',
  '3': '/hobbies',
  '4': '/blog',
  '5': '/vinopilot',
  '6': '/asher-zone',
};

export const useKeyboardShortcuts = (): void => {
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;

      const route = navShortcuts[e.key];
      if (route !== undefined) {
        e.preventDefault();
        navigate(route);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [navigate]);
};

// --- Page title ---

export const usePageTitle = (title: string): void => {
  useEffect(() => {
    const base = 'karan shukla';
    document.title = title ? `${title} | ${base}` : base;
    return () => {
      document.title = base;
    };
  }, [title]);
};

// --- Media queries ---

export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(() => window.matchMedia?.(query).matches ?? false);

  useEffect(() => {
    const list = window.matchMedia?.(query);
    if (!list) return;
    const onChange = (event: MediaQueryListEvent): void => setMatches(event.matches);
    list.addEventListener('change', onChange);
    return () => list.removeEventListener('change', onChange);
  }, [query]);

  return matches;
};

// --- Window colour theme ---

const WINDOW_THEME_KEY = 'windowTheme';

const savedWindowTheme = (): WindowTheme =>
  windowThemes.find((theme) => theme.id === localStorage.getItem(WINDOW_THEME_KEY)) ??
  defaultWindowTheme;

export const useWindowTheme = (): {
  windowTheme: WindowTheme;
  nextWindowTheme: WindowTheme;
  cycleWindowTheme: () => void;
} => {
  const [windowTheme, setWindowTheme] = useState<WindowTheme>(savedWindowTheme);
  const nextWindowTheme =
    windowThemes[(windowThemes.indexOf(windowTheme) + 1) % windowThemes.length];

  const cycleWindowTheme = (): void => {
    setWindowTheme(nextWindowTheme);
    localStorage.setItem(WINDOW_THEME_KEY, nextWindowTheme.id);
  };

  useEffect(() => {
    const root = document.documentElement;
    if (windowTheme === defaultWindowTheme) root.removeAttribute('data-mako-theme');
    else root.setAttribute('data-mako-theme', windowTheme.id);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', windowTheme.topLeft);
  }, [windowTheme]);

  return { windowTheme, nextWindowTheme, cycleWindowTheme };
};

// --- Menu sound effects ---

const SOUND_KEY = 'sound';

export const useSoundPreference = (): { soundOn: boolean; toggleSound: () => void } => {
  const [soundOn, setSoundOn] = useState(() => localStorage.getItem(SOUND_KEY) === 'on');

  const toggleSound = (): void => {
    const next = !soundOn;
    setSoundOn(next);
    localStorage.setItem(SOUND_KEY, next ? 'on' : 'off');
  };

  return { soundOn, toggleSound };
};
