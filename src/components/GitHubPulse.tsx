import { Badge, Window } from '@bruceblay/materia-ui';
import pulseData from '../data/pulse.json';

function formatUTC(isoString: string): string {
  const d = new Date(isoString);
  const date = d.toLocaleDateString('en-CA', { timeZone: 'UTC' });
  const time = d.toLocaleTimeString('en-US', {
    timeZone: 'UTC',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  return `${date} ${time} UTC`;
}

function GitHubPulse() {
  return (
    <Window className="panel">
      <div className="panel-header">
        <span className="mako-label">github pulse (llm summarised)</span>
        <Badge variant="yellow">{`${pulseData.commitCount} commits`}</Badge>
      </div>
      <p className="panel-grow">"{pulseData.summary}"</p>
      <p className="muted small">generated at {formatUTC(pulseData.generatedAt)}</p>
    </Window>
  );
}

export default GitHubPulse;
