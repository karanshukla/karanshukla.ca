import { Badge, Skeleton, Window } from '@bruceblay/materia-ui';
import { useGitHubRepo } from '../hooks/CommonHooks';

interface ProjectCardProps {
  owner: string;
  repo: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
}

export function RepoStats({ owner, repo, url }: { owner: string; repo: string; url: string }) {
  const { data, loading } = useGitHubRepo(owner, repo);

  if (loading) return <Skeleton height={24} />;
  if (!data) return null;

  const updatedAt = new Date(data.updated_at).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="meta-row">
      {data.language && <Badge>{data.language}</Badge>}
      <span className="repo-stat" aria-label={`${data.stargazers_count} stars`}>
        <span className="mako-label" aria-hidden="true">
          STR
        </span>
        <span className="mako-num" aria-hidden="true">
          {data.stargazers_count}
        </span>
      </span>
      <span className="repo-stat" aria-label={`${data.forks_count} forks`}>
        <span className="mako-label" aria-hidden="true">
          FRK
        </span>
        <span className="mako-num" aria-hidden="true">
          {data.forks_count}
        </span>
      </span>
      <span className="muted">updated {updatedAt}</span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`view ${repo} on github (opens in new tab)`}
      >
        view on github
      </a>
    </div>
  );
}

export default function ProjectCard({
  owner,
  repo,
  title,
  subtitle,
  description,
  techStack,
  liveUrl,
}: ProjectCardProps) {
  const githubUrl = `https://github.com/${owner}/${repo}`;

  return (
    <Window className="panel">
      <div className="panel-header">
        <h3 className="panel-title">{title}</h3>
        <a
          href={liveUrl ?? githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="header-link"
          aria-label={`${title} ${liveUrl ? 'live site' : 'on github'} (opens in new tab)`}
        >
          {liveUrl ? liveUrl.replace(/^https?:\/\//, '') : 'github'}
        </a>
      </div>

      <p className="panel-subtitle">{subtitle}</p>

      <p className="panel-grow">{description}</p>

      <div className="badge-row">
        {techStack.map((t) => (
          <Badge key={t} variant="cyan">
            {t}
          </Badge>
        ))}
      </div>

      <RepoStats owner={owner} repo={repo} url={githubUrl} />
    </Window>
  );
}
