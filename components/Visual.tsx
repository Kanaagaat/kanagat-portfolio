import Image from 'next/image';
import { Fragment } from 'react';
import type { Visual as VisualData } from '@/lib/content';

export function Visual({ visual, sizes = '(max-width: 760px) 100vw, 640px' }: { visual: VisualData; sizes?: string }) {
  switch (visual.kind) {
    case 'photo':
      return (
        <div className="vbox vphoto">
          <Image src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} sizes={sizes} />
        </div>
      );

    case 'flow':
      return (
        <div className="vbox vflow">
          {visual.steps.map((step, i) => (
            <Fragment key={i}>
              {i > 0 && <div className="vflow__arrow" aria-hidden="true">↓</div>}
              <div className="vflow__row">
                {(Array.isArray(step) ? step : [step]).map((node) => (
                  <span
                    key={node}
                    className={`vflow__node${i === visual.highlight ? ' vflow__node--hl' : i === 0 ? ' vflow__node--lime' : ''}`}
                  >
                    {node}
                  </span>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
      );

    case 'bars': {
      const max = Math.max(...visual.items.map((b) => b.value), visual.items.length === 1 ? 100 : 0);
      return (
        <div className="vbox vbars">
          <div className="vbars__plot">
            {visual.items.map((b) => (
              <div
                key={b.label}
                className={`vbars__bar${b.accent ? ' vbars__bar--hl' : ''}`}
                style={{ height: `${Math.max(6, (b.value / max) * 84)}%` }}
              >
                <span className="vbars__value">{b.display}</span>
              </div>
            ))}
          </div>
          <div className="vbars__labels">
            {visual.items.map((b) => (
              <span key={b.label}>{b.label}</span>
            ))}
          </div>
          <div className="vbars__unit">{visual.unit}</div>
        </div>
      );
    }

    case 'chat':
      return (
        <div className="vbox vchat" aria-hidden="true">
          {visual.lines.map((line, i) => (
            <span key={i} className={`vchat__msg vchat__msg--${line.from}`}>
              {line.text}
            </span>
          ))}
          {visual.lines.at(-1)?.from === 'user' && (
            <span className="vchat__typing">
              <i />
              <i />
              <i />
            </span>
          )}
        </div>
      );

    case 'scale':
      return (
        <div className="vbox vscale">
          <div className="vscale__ends">
            <span>{visual.from}</span>
            <span>{visual.to}</span>
          </div>
          <div className="vscale__bar" />
          <div className="vscale__stats">
            {visual.stats.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      );

    case 'models':
      return (
        <div className="vbox vmodels">
          {visual.models.map((m) => (
            <div key={m} className="vmodels__row">
              <span>{m}</span>
            </div>
          ))}
          <div className="vmodels__metrics">
            {visual.metrics.map((m) => (
              <span key={m} className="chip chip--sm chip--paper">
                {m}
              </span>
            ))}
          </div>
          <div className="vmodels__result">{visual.result}</div>
        </div>
      );

    case 'rank':
      return (
        <div className="vbox vrank">
          <div className="vrank__head">
            <span className="vrank__num">{visual.rank}</span>
            <span className="vrank__caption">{visual.caption}</span>
          </div>
          <ol className="vrank__tasks">
            {visual.tasks.map((t, i) => (
              <li key={t.name} className={t.highlight ? 'is-hl' : undefined}>
                <span className="vrank__idx">{String(i + 1).padStart(2, '0')}</span>
                <span>{t.name}</span>
                {t.score && <b>{t.score}</b>}
              </li>
            ))}
          </ol>
        </div>
      );
  }
}
