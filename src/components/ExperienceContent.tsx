import { Window } from '@bruceblay/materia-ui';
import ProjectCard from './ProjectCard';
import SectionDivider from './SectionDivider';
import { usePageTitle } from '../hooks/CommonHooks';

const projects = [
  {
    owner: 'karanshukla',
    repo: 'kodamachi',
    title: 'kodamachi',
    subtitle: 'anonymous q&a platform on bluesky, formerly navyfragen',
    description:
      "a q&a messaging system built on top of bluesky's AT Protocol, similar to ask.fm or curiouscat. users receive anonymous questions and post answers directly to their bluesky followers. node.js backend, react/mantine ui frontend, waf-protected. includes a microservice for answer card image generation and cron jobs for notification processing, plus a companion feed generator for the network.",
    techStack: ['TypeScript', 'Node.js', 'React', 'Mantine UI', 'AT Protocol'],
    liveUrl: 'https://kodamachi.app',
  },
  {
    owner: 'karanshukla',
    repo: 'asher-cli',
    title: 'asher-cli',
    subtitle: 'cli application for managing litter robot products with real time monitoring',
    description:
      "a claude code style program that can monitor and manage the litter robot line of products, as well as gather cat data from the device in real time, including litter box cycles, waste levels, and pet weight trends. uses a reverse engineered python library to interact with whisker's cloud API, and is published as a pip package for easy installation and updates. also bundles and exposes an MCP Connector that auto configures to Claude Desktop and other LLM harnesses.",
    techStack: ['Python'],
    liveUrl: 'https://pypi.org/project/asher-cli/',
  },
  {
    owner: 'karanshukla',
    repo: 'waydroid-tray',
    title: 'waydroid-tray',
    subtitle: 'kde plasma tray icon for waydroid',
    description:
      "waydroid runs android in the background with no tray icon of its own, so there's no way to see or stop a session without a terminal. this adds one: a monochrome icon that follows the panel's colours and shows whether the session is stopped, frozen, or running, with a menu to start and stop it, freeze it, stop the leftover container service over d-bus, and launch installed android apps straight from the panel.",
    techStack: ['Rust', 'KDE Plasma', 'D-Bus'],
    liveUrl: 'https://crates.io/crates/waydroid-tray',
  },
  {
    owner: 'karanshukla',
    repo: 'vinoWhisper',
    title: 'vinowhisper',
    subtitle: 'npu-accelerated local live captioning for linux',
    description:
      'captions whatever is playing on the machine directly in the terminal, with nothing leaving the device. runs whisper on an intel npu through openvino genai, capturing system audio or the mic via pipewire, and commits words only once two overlapping cycles agree so the transcript stays stable. ships as a pip package with a guided setup that handles the npu driver, model export, and systemd units, plus doctor and replay tools for tuning offline.',
    techStack: ['Python', 'OpenVINO', 'Whisper', 'PipeWire'],
    liveUrl: 'https://pypi.org/project/vinowhisper/',
  },
];

function ExperienceContent() {
  usePageTitle('experience');
  return (
    <div className="page">
      <div className="grid grid--main-aside">
        <Window className="panel min-height">
          <h2 className="panel-title">software developer / technical support engineer</h2>
          <ul className="orb-list">
            <li>
              working with a php backend and react frontend to build and ship new features and bug
              fixes
            </li>
            <li>
              developing restful apis and integrations with other saas platforms to improve customer
              workflows
            </li>
            <li>reworked in-app user permission systems to improve access control</li>
            <li>built internal tooling to improve efficiency across customer experience teams</li>
          </ul>
        </Window>

        <Window className="panel min-height">
          <h2 className="panel-title panel-title--small">prior experience</h2>
          <ul className="orb-list">
            <li>technical lead and analyst (saas support, escalations, sql reporting)</li>
            <li>engineering intern (plm automation, .net/c++, cad workflows)</li>
          </ul>
        </Window>
      </div>

      <Window className="panel">
        <h2 className="panel-title">education</h2>
        <ul className="orb-list">
          <li>b.a.sc in mechanical engineering (university of toronto)</li>
          <li>minor in sustainable energy engineering</li>
        </ul>
      </Window>

      <SectionDivider>open source projects</SectionDivider>

      <div className="grid grid--2">
        {projects.map((p) => (
          <ProjectCard key={p.repo} {...p} />
        ))}
      </div>
    </div>
  );
}

export default ExperienceContent;
