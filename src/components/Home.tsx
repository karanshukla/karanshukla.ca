import * as React from 'react';
import { Outlet, useLocation } from 'react-router';
import { useHaptic } from 'use-haptic';
import {
  Button,
  Drawer,
  DrawerContent,
  DrawerTitle,
  Separator,
  SoundProvider,
} from '@bruceblay/materia-ui';
import DynamicChip from './DynamicChip.tsx';
import { MainListItems, SecondaryListItems } from './ListItems.tsx';
import SiteStatsWidget from './SiteStatsWidget.tsx';
import { isLandscape } from '../helpers/CommonHelpers.ts';
import {
  useKeyboardShortcuts,
  useMediaQuery,
  useSoundPreference,
  useWindowTheme,
} from '../hooks/CommonHooks.tsx';

function SkipLink() {
  const handleClick = () => {
    const main = document.getElementById('main-content');
    if (main) {
      main.focus();
      main.scrollIntoView();
    }
  };

  return (
    <Button className="skip-link" size="sm" onClick={handleClick}>
      Skip to main content
    </Button>
  );
}

function NavContents({ open }: { open: boolean }) {
  return (
    <>
      <nav aria-label="main navigation">
        <ul className="nav-list">
          <MainListItems />
        </ul>
        <Separator className="nav-separator" />
        <ul className="nav-list">
          <SecondaryListItems />
        </ul>
      </nav>
      <Separator className="nav-separator" />
      <SiteStatsWidget open={open} />
    </>
  );
}

export default function Home() {
  const isMobile = useMediaQuery('(max-width:599px)');
  const [drawerOpen, setDrawerOpen] = React.useState(!isMobile && isLandscape());
  const location = useLocation();

  // Adjusted during render rather than in an effect, per
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  const [prevPathname, setPrevPathname] = React.useState(location.pathname);
  const [prevIsMobile, setPrevIsMobile] = React.useState(isMobile);

  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname);
    if (isMobile) setDrawerOpen(false);
  }

  if (isMobile !== prevIsMobile) {
    setPrevIsMobile(isMobile);
    setDrawerOpen(!isMobile && isLandscape());
  }

  React.useEffect(() => {
    const el = document.getElementById('main-content');
    if (el?.scrollTo) el.scrollTo({ top: 0 });
  }, [location.pathname]);

  const { windowTheme, nextWindowTheme, cycleWindowTheme } = useWindowTheme();
  const { soundOn, toggleSound } = useSoundPreference();
  useKeyboardShortcuts();
  const { triggerHaptic } = useHaptic(1);

  const toggleDrawer = () => {
    triggerHaptic();
    setDrawerOpen((prev) => !prev);
  };
  const closeDrawer = () => {
    triggerHaptic();
    setDrawerOpen(false);
  };

  const drawerToggleLabel = drawerOpen ? 'close navigation drawer' : 'open navigation drawer';

  return (
    <SoundProvider enabled={soundOn} autoCursorSound={soundOn}>
      <div className="mako-root app-shell">
        <SkipLink />

        <header className="mako-window mako-window--compact app-bar">
          {!(drawerOpen && !isMobile) && (
            <button
              type="button"
              className="icon-button"
              aria-label={drawerToggleLabel}
              aria-expanded={drawerOpen}
              aria-controls="nav-drawer"
              onClick={toggleDrawer}
            >
              <span className="mako-materia-orb mako-materia-orb--magic" aria-hidden="true" />
              <span className="icon-button-text">menu</span>
            </button>
          )}

          <h1 className="app-bar-title">karan shukla</h1>

          {isMobile && !drawerOpen && <DynamicChip />}

          <div className="app-bar-actions">
            <button
              type="button"
              className="icon-button"
              aria-pressed={soundOn}
              aria-label="menu sound effects"
              onClick={toggleSound}
            >
              <span className="mako-label">SFX</span>
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label={`window colour: ${windowTheme.label}. switch to ${nextWindowTheme.label}`}
              onClick={cycleWindowTheme}
            >
              <span className="mako-materia-orb mako-materia-orb--summon" aria-hidden="true" />
              <span className="mako-label icon-button-text">COLOR</span>
            </button>
          </div>
        </header>

        <div className="app-body">
          {isMobile ? (
            <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} side="left">
              <DrawerContent className="nav-drawer">
                <div id="nav-drawer" aria-label="site navigation">
                  <div className="side-nav-header">
                    <DrawerTitle className="visually-hidden">site navigation</DrawerTitle>
                    <button
                      type="button"
                      className="icon-button"
                      aria-label="close navigation drawer"
                      aria-controls="nav-drawer"
                      onClick={closeDrawer}
                    >
                      close
                    </button>
                  </div>
                  <NavContents open />
                </div>
              </DrawerContent>
            </Drawer>
          ) : (
            <aside
              id="nav-drawer"
              className="mako-window side-nav mako-scroll"
              aria-label="site navigation"
              data-open={drawerOpen || undefined}
            >
              <div className="side-nav-header">
                <button
                  type="button"
                  className="icon-button"
                  onClick={closeDrawer}
                  aria-label="close navigation drawer"
                  aria-controls="nav-drawer"
                  tabIndex={drawerOpen ? 0 : -1}
                  aria-hidden={!drawerOpen}
                  style={{ visibility: drawerOpen ? 'visible' : 'hidden' }}
                >
                  &lt;
                </button>
              </div>
              <NavContents open={drawerOpen} />
            </aside>
          )}

          <main id="main-content" className="app-main" tabIndex={-1} aria-label="main content">
            <div className="app-container">
              <Outlet />
            </div>
          </main>
        </div>

        <Button className="fab" aria-label={drawerToggleLabel} onClick={toggleDrawer}>
          {drawerOpen ? 'close' : 'menu'}
        </Button>
      </div>
    </SoundProvider>
  );
}
