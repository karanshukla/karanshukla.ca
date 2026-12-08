import * as React from 'react';
import { NavLink, useLocation } from 'react-router';
import { useHaptic } from 'use-haptic';
import {
  emailLink,
  githubLink,
  linkedinLink,
  blueskyLink,
  mastodonLink,
  huggingFaceLink,
} from '../constants/CommonConstants';

type OrbKind = 'magic' | 'support' | 'command' | 'independent' | 'summon';

const MateriaOrb: React.FC<{ kind: OrbKind }> = ({ kind }) => (
  <span className={`mako-materia-orb mako-materia-orb--${kind}`} aria-hidden="true" />
);

const KeyHint: React.FC<{ children: string }> = ({ children }) => (
  <span className="mako-num key-hint" aria-label={`keyboard shortcut: press ${children}`}>
    {children}
  </span>
);

interface PageLinkProps {
  to: string;
  label: string;
  shortcut?: string;
  orb?: OrbKind;
  disabled?: boolean;
}

const PageLink: React.FC<PageLinkProps> = ({ to, label, shortcut, orb = 'magic', disabled }) => {
  const { triggerHaptic } = useHaptic(1);

  return (
    <li>
      <NavLink
        to={to}
        end={to === '/'}
        className="mako-list-item nav-item"
        aria-label={shortcut ? `${label}, press ${shortcut}` : label}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={triggerHaptic}
      >
        <MateriaOrb kind={orb} />
        <span className="nav-text">{label}</span>
        {shortcut && <KeyHint>{shortcut}</KeyHint>}
      </NavLink>
    </li>
  );
};

interface ExternalNavLinkProps {
  href: string;
  label: string;
  ariaLabel?: string;
  rel?: string;
}

const ExternalNavLink: React.FC<ExternalNavLinkProps> = ({
  href,
  label,
  ariaLabel = `${label} (opens in new tab)`,
  rel = 'noopener noreferrer',
}) => {
  const opensNewTab = !href.startsWith('mailto:');

  return (
    <li>
      <a
        href={href}
        className="mako-list-item nav-item"
        target={opensNewTab ? '_blank' : undefined}
        rel={opensNewTab ? rel : undefined}
        aria-label={ariaLabel}
      >
        <MateriaOrb kind="support" />
        <span className="nav-text">{label}</span>
      </a>
    </li>
  );
};

export const MainListItems: React.FC = () => {
  const { pathname } = useLocation();
  const isAsherZone = pathname === '/asher-zone';

  return (
    <>
      <PageLink to="/" label="home" shortcut="1" />
      <PageLink to="/experience" label="experience" shortcut="2" />
      <PageLink to="/hobbies" label="hobbies" shortcut="3" />
      <PageLink to="/blog" label="blog" shortcut="4" />
      <PageLink to="/vinopilot" label="vinopilot" shortcut="5" />
      <PageLink
        to="/asher-zone"
        label="asher zone"
        shortcut="6"
        orb="independent"
        disabled={isAsherZone}
      />
      {isAsherZone && <PageLink to="/" label="exit the asher zone" orb="command" />}
    </>
  );
};

export const SecondaryListItems: React.FC = () => (
  <>
    <ExternalNavLink href={githubLink} label="github" />
    <ExternalNavLink href={huggingFaceLink} label="hugging face" />
    <ExternalNavLink href={linkedinLink} label="linkedin" />
    <ExternalNavLink href={blueskyLink} label="bluesky" />
    <ExternalNavLink href={mastodonLink} label="mastodon" rel="me noopener noreferrer" />
    <ExternalNavLink href={emailLink} label="email" ariaLabel="send email to karan" />
  </>
);
