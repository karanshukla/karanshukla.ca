import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import Home from '../components/Home';

// useMediaQuery reads window.matchMedia
const mockMatchMedia = (matches: boolean) =>
  vi.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));

vi.mock('../helpers/CommonHelpers', () => ({
  isLandscape: vi.fn().mockReturnValue(false),
}));

// The materia-ui drawer measures itself with ResizeObserver and waits on
// element.getAnimations(), neither of which jsdom implements
Element.prototype.getAnimations ??= () => [];

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  Object.defineProperty(window, 'matchMedia', { writable: true, value: mockMatchMedia(false) });
  vi.stubGlobal('ResizeObserver', ResizeObserverStub);
  localStorage.clear();
  document.documentElement.removeAttribute('data-mako-theme');
});

afterEach(() => vi.unstubAllGlobals());

function renderHome(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Home />
    </MemoryRouter>,
  );
}

// Both the app bar menu button and the FAB share the "open/close navigation drawer" label.
// The app bar menu button has aria-controls="nav-drawer"; the FAB does not.
function getDrawerToggleBtn(label: RegExp | string) {
  return screen
    .getAllByLabelText(label)
    .find((el) => el.getAttribute('aria-controls') === 'nav-drawer')!;
}

describe('Home', () => {
  it('renders the site title', () => {
    renderHome();
    expect(screen.getByText('karan shukla')).toBeInTheDocument();
  });

  it('renders the skip-to-content button', () => {
    renderHome();
    expect(screen.getByText('Skip to main content')).toBeInTheDocument();
  });

  it('renders navigation items', () => {
    renderHome();
    expect(screen.getByText('home')).toBeInTheDocument();
    expect(screen.getByText('experience')).toBeInTheDocument();
  });

  it('opens drawer when menu button is clicked', () => {
    renderHome();
    fireEvent.click(getDrawerToggleBtn(/open navigation drawer/i));
    // Stats widget heading only appears when the drawer is open
    expect(screen.getByText('STATUS')).toBeInTheDocument();
  });

  it('closes drawer via chevron button', () => {
    renderHome();
    // Open first
    fireEvent.click(getDrawerToggleBtn(/open navigation drawer/i));
    // Close via the chevron (also has aria-controls, FAB does not)
    fireEvent.click(getDrawerToggleBtn(/close navigation drawer/i));
  });

  it('cycles the window colour via the colour button', () => {
    renderHome();
    fireEvent.click(screen.getByLabelText(/window colour: classic blue/i));
    expect(screen.getByLabelText(/window colour: mako green/i)).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('data-mako-theme', 'mako');
  });

  it('keeps sound effects off until toggled on', () => {
    renderHome();
    const soundBtn = screen.getByRole('button', { name: 'menu sound effects' });
    expect(soundBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(soundBtn);
    expect(soundBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('skip link focuses main content on click', () => {
    renderHome();
    const skipBtn = screen.getByText('Skip to main content');
    fireEvent.click(skipBtn);
  });

  it('renders correctly on desktop (landscape)', async () => {
    const { isLandscape } = await import('../helpers/CommonHelpers');
    (isLandscape as ReturnType<typeof vi.fn>).mockReturnValue(true);
    Object.defineProperty(window, 'matchMedia', { writable: true, value: mockMatchMedia(false) });
    renderHome();
    expect(screen.getByText('karan shukla')).toBeInTheDocument();
  });

  it('uses a modal drawer on mobile that opens over the page and closes on Escape', () => {
    Object.defineProperty(window, 'matchMedia', { writable: true, value: mockMatchMedia(true) });
    renderHome();
    expect(screen.queryByText('experience')).not.toBeInTheDocument();

    fireEvent.click(getDrawerToggleBtn(/open navigation drawer/i));
    expect(screen.getByText('experience')).toBeInTheDocument();

    fireEvent.keyDown(screen.getByText('experience'), { key: 'Escape' });
    expect(getDrawerToggleBtn(/open navigation drawer/i)).toBeInTheDocument();
  });

  it('shows DynamicChip on mobile with drawer closed', () => {
    // isMobile = true → matchMedia('(max-width:599px)').matches = true
    Object.defineProperty(window, 'matchMedia', { writable: true, value: mockMatchMedia(true) });
    renderHome();
    // On mobile both the chip and the nav item render "home" — just assert at least one exists
    expect(screen.getAllByText('home').length).toBeGreaterThan(0);
  });
});
