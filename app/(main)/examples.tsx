'use client';

import { useRef, useState } from 'react';
import { Arrow, useInteractive } from './identity';
import Signal from './signal';

function Price({ ru }: { ru: boolean }) {
  const [price, setPrice] = useState(30);
  const [hours, setHours] = useState(10);
  const money = (value: number) =>
    new Intl.NumberFormat(ru ? 'ru-RU' : 'en-US', {
      currency: 'USD',
      style: 'currency',
      maximumFractionDigits: 2,
    }).format(value);
  return (
    <>
      <div className="cost">
        <output>{hours ? money(price / hours) : '—'}</output>
        {hours
          ? ru
            ? ' / час'
            : ' / hour'
          : ru
            ? 'Укажите часы'
            : 'Set playtime'}
      </div>
      <svg
        className="plot"
        viewBox="0 0 480 116"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 60 }, (_, i) => {
          const height =
            2 + (110 * Math.log1p(price / (i + 1))) / Math.log(101);
          return (
            <rect
              key={i}
              x={i * 8}
              width="5"
              y={(116 - height).toFixed(2)}
              height={height.toFixed(2)}
              opacity={i < hours ? 1 : 0.18}
              style={{ animationDelay: `${i * 7}ms` }}
            />
          );
        })}
      </svg>
      <label>
        {ru ? 'Цена' : 'Game price'} <b>${price}</b>
        <input
          type="range"
          name="game-price"
          min="0"
          max="100"
          value={price}
          onChange={(e) => setPrice(e.target.valueAsNumber)}
        />
      </label>
      <label>
        {ru ? 'Часы игры' : 'Playtime'}{' '}
        <b>
          {hours} {ru ? 'ч' : 'h'}
        </b>
        <input
          type="range"
          name="playtime"
          min="0"
          max="60"
          value={hours}
          onChange={(e) => setHours(e.target.valueAsNumber)}
        />
      </label>
    </>
  );
}

function Recipe({ ru }: { ru: boolean }) {
  const [key, setKey] = useState('pink_rye');
  const [minutes, setMinutes] = useState(6);
  const valid = /^[a-z][a-z0-9_]{0,23}$/.test(key);
  return (
    <>
      <pre id="recipe-preview" aria-live={valid ? 'off' : 'polite'}>
        {valid ? (
          <>
            <span key={key}>{`'${key}'`}</span>
            {`:\n  ingredients:\n    - WHEAT/4\n  cookingtime: `}
            <span key={minutes}>{minutes}</span>
          </>
        ) : ru ? (
          'Начните с латинской буквы.\nИспользуйте a–z, 0–9 и _.'
        ) : (
          'Start with a–z.\nUse a–z, 0–9 and _.'
        )}
      </pre>
      <label>
        {ru ? 'Ключ рецепта' : 'Recipe ID'}
        <input
          name="recipe-id"
          value={key}
          maxLength={24}
          spellCheck={false}
          aria-invalid={!valid}
          aria-describedby={!valid ? 'recipe-preview' : undefined}
          autoCapitalize="none"
          autoCorrect="off"
          onChange={(e) => setKey(e.target.value)}
        />
      </label>
      <label>
        {ru ? 'Время варки' : 'Cooking time'}{' '}
        <b>
          {minutes} {ru ? 'мин' : 'min'}
        </b>
        <input
          type="range"
          name="cooking-time"
          min="1"
          max="30"
          value={minutes}
          onChange={(e) => setMinutes(e.target.valueAsNumber)}
        />
      </label>
    </>
  );
}

function Draft({ ru, orbit }: { ru: boolean; orbit?: boolean }) {
  const [stacked, setStacked] = useState(false);
  const [result, setResult] = useState<
    'initial' | 'applied' | 'rejected' | 'continued'
  >('initial');
  const field = useRef<HTMLInputElement>(null);
  const typo = result === 'rejected' || result === 'continued';
  function apply(slot: 'log' | 'lg') {
    if (slot !== 'log') {
      setResult('rejected');
    } else {
      setStacked(!stacked);
      setResult('applied');
    }
    field.current?.focus({ preventScroll: true });
  }
  function toggle() {
    apply('log');
  }
  const messages = ru
    ? {
        initial: 'Введите текст, затем смените раскладку. Следите за журналом.',
        applied:
          'Журнал переместился вместе с текстом. Теперь внесите опечатку в имя слота.',
        rejected:
          'Слот «lg» не найден. Раскладка прежняя. Печатайте дальше без клика по полю.',
        continued:
          'Ввод продолжился в том же поле. Ошибка в разметке не прервала работу.',
      }
    : {
        initial: 'Type in the log, then switch layouts. Watch the field move.',
        applied:
          'The log moved with its text. Now try a typo in the slot name.',
        rejected:
          'Unknown slot “lg”. Layout unchanged. Keep typing without clicking the field.',
        continued:
          'You kept typing in the same field despite the layout error.',
      };
  return (
    <>
      <div className={stacked ? 'draft stacked' : 'draft'}>
        {orbit ? (
          <div className="knot">
            <Signal ru={ru} compact />
          </div>
        ) : (
          <div aria-hidden="true">✳</div>
        )}
        <label>
          {ru && orbit ? 'Бортовой журнал' : 'Flight log'}
          <input
            ref={field}
            name="flight-log"
            defaultValue="Aλ"
            maxLength={80}
            onChange={() => {
              if (result === 'rejected') setResult('continued');
            }}
          />
        </label>
      </div>
      {orbit ? (
        <>
          <div className="slot-test">
            <span>{ru ? 'Слот в Lua' : 'Lua slot'}</span>
            <code>
              ui.slot(&quot;
              <span className={typo ? 'typo' : ''}>{typo ? 'lg' : 'log'}</span>
              &quot;)
            </code>
          </div>
          <p role="status" data-result={result}>
            {messages[result]}
          </p>
          <div className="layout-actions">
            <button onClick={toggle}>
              {ru ? 'Сменить раскладку' : 'Switch layout'} <Arrow kind="swap" />
            </button>
            <button onClick={() => apply('lg')}>
              {ru ? 'Внести опечатку' : 'Introduce typo'}
            </button>
          </div>
        </>
      ) : (
        <>
          <p>
            {ru
              ? 'Введите текст, смените раскладку и продолжите ввод.'
              : 'Type, switch the layout, then keep typing.'}
          </p>
          <button onClick={toggle}>
            {ru ? 'Сменить раскладку' : 'Switch layout'} ⇄
          </button>
        </>
      )}
    </>
  );
}

export function Example({
  index,
  ru,
  orbit,
}: {
  index: number;
  ru: boolean;
  orbit?: boolean;
}) {
  const ready = useInteractive();
  const names = ru
    ? [
        orbit ? 'Смена раскладки · симуляция' : 'Симуляция интерфейса',
        'Фрагмент YAML',
        'Пример расчёта',
      ]
    : [
        orbit ? 'Layout reload · simulation' : 'UI simulation',
        'YAML excerpt',
        'Sample calculation',
      ];
  return (
    <fieldset
      className="sample"
      aria-label={names[index]}
      disabled={!ready}
      onPointerMove={
        orbit && index < 2
          ? (event) => {
              if (
                event.pointerType !== 'mouse' ||
                matchMedia('(prefers-reduced-motion: reduce)').matches
              )
                return;
              const panel = event.currentTarget;
              const bounds = panel.getBoundingClientRect();
              panel.style.setProperty(
                '--spot-x',
                `${event.clientX - bounds.left}px`
              );
              panel.style.setProperty(
                '--spot-y',
                `${event.clientY - bounds.top}px`
              );
            }
          : undefined
      }
    >
      <span>{names[index]}</span>
      {index === 0 ? (
        <Draft ru={ru} orbit={orbit} />
      ) : index === 1 ? (
        <Recipe ru={ru} />
      ) : (
        <Price ru={ru} />
      )}
    </fieldset>
  );
}
