import { Window } from '@bruceblay/materia-ui';
import { Link } from 'react-router';
import { RepoStats } from './ProjectCard';
import GitHubPulse from './GitHubPulse';
import LatestPostWidget from './LatestPostWidget';
import SectionDivider from './SectionDivider';
import { usePageTitle } from '../hooks/CommonHooks';

function HomeContent() {
  usePageTitle('');
  return (
    <div className="page">
      <Window className="panel hero">
        <h2 className="hero-title">
          software/
          <wbr />
          mechanical engineer
        </h2>
        <p className="hero-subtitle">karan@karanshukla.ca</p>
      </Window>

      <Window className="panel">
        <p className="centered">
          hello! if you've made it here, you're probably curious about my background. i'm a software
          developer with a mechanical engineering degree, working primarily in web development and
          saas. as this is a public website, i keep things intentionally vague, but feel free to
          reach out via linkedin or email if you'd like to connect! my main project right now is{' '}
          <Link to="/vinopilot">vinopilot</Link>, and below are a couple of side projects i'm
          particularly proud of.
        </p>
      </Window>

      <SectionDivider>side projects</SectionDivider>

      <div className="grid grid--2">
        <Window className="panel">
          <h3 className="panel-title">openresto</h3>
          <p className="panel-subtitle">open source restaurant booking system</p>
          <p className="panel-grow">
            a self-hosted, cloudless table booking system for restaurants - no fees, no data
            collection, no vendor lock-in. asp.net backend with sqlite, a react native mobile
            frontend, and full brand customisability built in. supports multiple restaurant
            instances per deployment, customer email confirmations via your own smtp address, fully
            dockerised deployment, and playwright covering e2e testing.
          </p>
          <RepoStats
            owner="karanshukla"
            repo="openresto"
            url="https://github.com/karanshukla/openresto"
          />
        </Window>
        <Window className="panel">
          <h3 className="panel-title">bluejays.space</h3>
          <p className="panel-subtitle">
            parody blue jays headline site plus free bluesky custom domain handles
          </p>
          <p className="panel-grow">
            a monorepo of three services: an astro ssr site serving fax sports-style parody
            headlines for blue jays fans, backed by postgres with an admin review and publish
            workflow; a go service issuing free @username.bluejays.space bluesky custom-domain
            handles; and a claude-powered cron job that classifies and safety-checks draft headlines
            before a human publishes them.
          </p>
          <RepoStats
            owner="karanshukla"
            repo="bluejays-space"
            url="https://github.com/karanshukla/bluejays-space"
          />
        </Window>
      </div>

      <SectionDivider>currently</SectionDivider>

      <div className="grid grid--2">
        <GitHubPulse />
        <LatestPostWidget />
      </div>
    </div>
  );
}

export default HomeContent;
