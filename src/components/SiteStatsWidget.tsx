import { Gauge, StatTable } from '@bruceblay/materia-ui';
import statsData from '../data/stats.json';

type Score = 'good' | 'fair' | 'poor';

const scoreInk: Record<Score, string> = {
  good: 'mako-green',
  fair: 'mako-yellow',
  poor: 'mako-red',
};

function rateScore(val: number, high = 90, mid = 70): Score {
  if (val >= high) return 'good';
  if (val >= mid) return 'fair';
  return 'poor';
}

function rateLcp(ms: number): Score {
  if (ms <= 2500) return 'good';
  if (ms <= 4000) return 'fair';
  return 'poor';
}

function rateCls(shift: number): Score {
  if (shift <= 0.1) return 'good';
  if (shift <= 0.25) return 'fair';
  return 'poor';
}

function timeAgo(isoString: string): string {
  const days = Math.floor((Date.now() - new Date(isoString).getTime()) / 86400000);
  if (days === 0) return 'today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
}

const isPending = statsData.coverage.lines === 0 && statsData.lighthouse.accessibility === 0;

interface StatGaugeProps {
  label: string;
  name: string;
  variant: 'hp' | 'mp';
  value: number;
  displayValue: string;
}

function StatGauge({ label, name, variant, value, displayValue }: StatGaugeProps) {
  const score = rateScore(value);
  return (
    <div className="stat-row" data-score={score}>
      <Gauge
        variant={variant}
        value={value}
        max={100}
        label={<abbr title={name}>{label}</abbr>}
        valueText={<span className={scoreInk[score]}>{displayValue}</span>}
      />
    </div>
  );
}

const scored = (value: string, score: Score) => <span className={scoreInk[score]}>{value}</span>;

interface SiteStatsWidgetProps {
  open: boolean;
}

function SiteStatsWidget({ open }: SiteStatsWidgetProps) {
  const { coverage, lighthouse, generatedAt } = statsData;

  if (!open) {
    if (isPending) return null;
    return (
      <div className="site-stats-rail">
        <span
          className={`mako-num ${scoreInk[rateScore(coverage.lines)]}`}
          title={`coverage ${coverage.lines}%`}
        >
          {Math.round(coverage.lines)}
        </span>
        <span
          className={`mako-num ${scoreInk[rateScore(lighthouse.accessibility)]}`}
          title={`accessibility ${lighthouse.accessibility}`}
        >
          {lighthouse.accessibility}
        </span>
        <span
          className={`mako-num ${scoreInk[rateScore(lighthouse.performance)]}`}
          title={`performance ${lighthouse.performance}`}
        >
          {lighthouse.performance}
        </span>
      </div>
    );
  }

  return (
    <div className="site-stats">
      <span className="mako-label site-stats-heading">STATUS</span>

      {isPending ? (
        <span className="muted stat-caption">pending first run</span>
      ) : (
        <>
          <StatGauge
            label="COV"
            name="code coverage"
            variant="hp"
            value={coverage.lines}
            displayValue={`${coverage.lines}/100`}
          />
          <StatGauge
            label="A11Y"
            name="accessibility"
            variant="mp"
            value={lighthouse.accessibility}
            displayValue={`${lighthouse.accessibility}/100`}
          />
          <StatGauge
            label="PERF"
            name="performance"
            variant="hp"
            value={lighthouse.performance}
            displayValue={`${lighthouse.performance}/100`}
          />
          <StatTable
            className="stat-table"
            rows={[
              {
                label: 'Statements',
                value: scored(`${coverage.statements}%`, rateScore(coverage.statements)),
              },
              {
                label: 'Branches',
                value: scored(`${coverage.branches}%`, rateScore(coverage.branches)),
              },
              {
                label: 'Functions',
                value: scored(`${coverage.functions}%`, rateScore(coverage.functions)),
              },
              {
                label: 'Paint',
                value: scored(`${(lighthouse.lcp / 1000).toFixed(1)}s`, rateLcp(lighthouse.lcp)),
              },
              {
                label: 'Shift',
                value: scored(lighthouse.cls.toFixed(3), rateCls(lighthouse.cls)),
              },
            ]}
          />
        </>
      )}

      <span className="muted stat-caption">updated {timeAgo(generatedAt)}</span>
    </div>
  );
}

export default SiteStatsWidget;
