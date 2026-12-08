import { Badge, Window } from '@bruceblay/materia-ui';
import SectionDivider from './SectionDivider';
import { usePageTitle } from '../hooks/CommonHooks';
import { huggingFaceLink } from '../constants/CommonConstants';
import {
  deepDives,
  modelFixes,
  suiteApps,
  testHardware,
  type DeepDive,
  type SuiteApp,
  type VinopilotLink,
} from '../constants/vinopilotApps';

function ExternalLink({
  href,
  label,
  ariaLabel,
}: {
  href: string;
  label: string;
  ariaLabel: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${ariaLabel} (opens in new tab)`}
    >
      {label}
    </a>
  );
}

function ProjectFooter({
  name,
  stack,
  links,
}: {
  name: string;
  stack: string;
  links: VinopilotLink[];
}) {
  return (
    <div className="meta-row">
      <span className="muted">{stack}</span>
      {links.map((link) => (
        <ExternalLink
          key={link.href}
          href={link.href}
          label={link.label}
          ariaLabel={`${name} ${link.label}`}
        />
      ))}
    </div>
  );
}

function DeepDiveSection({ project }: { project: DeepDive }) {
  return (
    <section className="mako-window panel" aria-labelledby={`${project.name}-heading`}>
      <h3 id={`${project.name}-heading`} className="panel-title">
        {project.name}
      </h3>
      <p className="panel-subtitle">{project.summary}</p>
      <div className="badge-row">
        {project.numbers.map((number) => (
          <Badge key={number} variant="yellow">
            {number}
          </Badge>
        ))}
      </div>
      <dl className="definition-list">
        {project.workarounds.map((workaround) => (
          <div key={workaround.problem}>
            <dt>{workaround.problem}</dt>
            <dd>{workaround.detail}</dd>
          </div>
        ))}
      </dl>
      <ProjectFooter name={project.name} stack={project.stack} links={project.links} />
    </section>
  );
}

function SuiteAppCard({ app }: { app: SuiteApp }) {
  return (
    <Window className="panel">
      <h3 className="panel-title">{app.name}</h3>
      <p className="panel-grow">{app.summary}</p>
      <ProjectFooter name={app.name} stack={app.stack} links={app.links} />
    </Window>
  );
}

function VinopilotContent() {
  usePageTitle('vinopilot');
  return (
    <div className="page">
      <Window className="panel">
        <h2 className="panel-title">vinopilot</h2>
        <p className="panel-subtitle">local ai for linux on intel npus</p>
        <p>
          nine open source linux projects that run ai models on the npu in intel laptops. most of
          the work was getting around what the npu can't do: it only runs fixed sizes, rejects some
          models outright, and resets if the driver and software versions don't match.
        </p>
        <div className="meta-row">
          <ExternalLink href="https://vinopilot.ca" label="vinopilot.ca" ariaLabel="vinopilot.ca" />
          <ExternalLink
            href={huggingFaceLink}
            label="models on hugging face"
            ariaLabel="re-exported models on hugging face"
          />
        </div>
      </Window>

      <SectionDivider>the hard parts</SectionDivider>

      {deepDives.map((project) => (
        <DeepDiveSection key={project.name} project={project} />
      ))}

      <SectionDivider>fixing the models</SectionDivider>

      <Window className="panel">
        <dl className="definition-list">
          {modelFixes.map((model) => (
            <div key={model.model}>
              <dt>
                <a
                  href={model.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${model.model} (opens in new tab)`}
                >
                  {model.model}
                </a>{' '}
                <span className="muted small">· {model.usedBy}</span>
              </dt>
              <dd>{model.fix}</dd>
            </div>
          ))}
        </dl>
      </Window>

      <SectionDivider>the other apps</SectionDivider>

      <div className="grid grid--2">
        {suiteApps.map((app) => (
          <SuiteAppCard key={app.name} app={app} />
        ))}
      </div>

      <p className="muted small centered">{testHardware}</p>
    </div>
  );
}

export default VinopilotContent;
