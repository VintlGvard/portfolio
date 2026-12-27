'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/i18n';
import { Arrow, emblem, Language, Mark, useInteractive } from '../identity';
import { Contact, ProjectLinks } from '../portfolio';
import { Example } from '../examples';
import { works } from '../works';

function Plate({ twist, count }: { twist: number; count: number }) {
  return (
    <svg
      className="plate"
      viewBox="0 0 1440 700"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="ribbon" x1="0" y1="0.08" x2="1" y2="0.34">
          <stop stopColor="#ff316a" />
          <stop offset=".18" stopColor="#e51353" />
          <stop offset=".32" stopColor="#ffabb4" />
          <stop offset=".39" stopColor="#ff356e" />
          <stop offset=".53" stopColor="#cb084b" />
          <stop offset=".63" stopColor="#ff2261" />
          <stop offset=".78" stopColor="#ff5283" />
          <stop offset=".9" stopColor="#ffadbb" />
          <stop offset="1" stopColor="#ff2461" />
        </linearGradient>
        <linearGradient id="reflection" x1=".1" y1=".38" x2=".9" y2=".6">
          <stop stopColor="#ff276a" stopOpacity="0" />
          <stop offset=".32" stopColor="#ff6092" stopOpacity=".5" />
          <stop offset=".5" stopColor="#ffe6ce" stopOpacity=".95" />
          <stop offset=".62" stopColor="#ff9fb1" stopOpacity=".68" />
          <stop offset="1" stopColor="#ff326f" stopOpacity="0" />
        </linearGradient>
        <mask
          id="etching"
          maskUnits="userSpaceOnUse"
          x="-200"
          y="-100"
          width="1840"
          height="900"
        >
          {Array.from({ length: count }, (_, i) => {
            const t = i / (count - 1);
            const phase = t * Math.PI * 2;
            const x = 1720 * t - 140;
            const y = 411 - 122 * t + 56 * Math.sin(phase * 2 + 1);
            const radius = Math.round(78 + 126 * Math.sin(Math.PI * t) ** 4);
            const angle = twist * t + 20 * Math.sin(phase * 2);
            const position = `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(2)})`;
            return (
              <rect
                key={i}
                x={-radius}
                y={(-radius * 0.66).toFixed(2)}
                width={2 * radius}
                height={(1.32 * radius).toFixed(2)}
                rx={(radius * 0.14).toFixed(2)}
                transform={`${position} skewX(-30)`}
                fill="black"
                stroke="white"
              />
            );
          })}
        </mask>
      </defs>
      <g mask="url(#etching)">
        <rect x="-100" y="-80" width="1640" height="860" fill="url(#ribbon)" />
        <rect
          className="reflection"
          x="415"
          width="610"
          height="700"
          fill="url(#reflection)"
        />
      </g>
    </svg>
  );
}

function Print({ ru }: { ru: boolean }) {
  const [twist, setTwist] = useState(310);
  const [count, setCount] = useState(210);
  const [editing, setEditing] = useState(false);
  const [paused, setPaused] = useState(false);
  const art = useRef<HTMLDivElement>(null);
  const ready = useInteractive();
  useEffect(() => {
    const node = art.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) =>
      node.classList.toggle('in-view', entry.isIntersecting)
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <div
        className="print"
        data-paused={paused}
        ref={art}
        onPointerMove={(e) => {
          if (
            e.pointerType !== 'mouse' ||
            paused ||
            matchMedia('(prefers-reduced-motion: reduce)').matches
          )
            return;
          const bounds = e.currentTarget.getBoundingClientRect();
          const horizontal = (e.clientX - bounds.left) / bounds.width - 0.5;
          e.currentTarget.style.setProperty('--glint', `${horizontal * 88}%`);
          art.current?.style.setProperty('--tilt', `${horizontal * 7}deg`);
          art.current?.style.setProperty(
            '--lift',
            `${((e.clientY - bounds.top) / bounds.height - 0.5) * 30}px`
          );
        }}
        onPointerLeave={() => {
          art.current?.style.removeProperty('--lift');
          art.current?.style.removeProperty('--tilt');
          art.current?.style.removeProperty('--glint');
        }}
      >
        <div className="slices">
          <Plate twist={twist} count={count} />
        </div>
        <h1>
          <span>{ru ? 'Виталий' : 'Vitaliy'}</span>{' '}
          <span>{ru ? 'Смирнов' : 'Smirnov'}</span>
        </h1>
        <div className="discipline">
          {ru
            ? 'Фулстек-инженер цифровых продуктов'
            : 'Fullstack product engineer'}
        </div>
        <p>
          {ru
            ? 'Делаю веб-приложения на TypeScript и инструменты для разработчиков на Go.'
            : 'I build web apps in TypeScript and developer tools in Go.'}
        </p>
      </div>
      <div className="caption">
        <a href="#projects">
          {ru ? 'К проектам' : 'Explore work'} <Arrow kind="down" />
        </a>
        {ready && (
          <button
            className="pause"
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
            aria-label={
              paused
                ? ru
                  ? 'Запустить волну'
                  : 'Play wave'
                : ru
                  ? 'Остановить волну'
                  : 'Pause wave'
            }
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d={paused ? 'M5 3L17 10 5 17Z' : 'M4 3H8V17H4ZM12 3H16V17H12Z'}
              />
            </svg>
          </button>
        )}
        {ready && (
          <button
            aria-expanded={editing}
            aria-controls="settings"
            onClick={() => {
              setEditing(!editing);
              if (!editing)
                requestAnimationFrame(() =>
                  document
                    .getElementById('settings')
                    ?.scrollIntoView({ block: 'nearest' })
                );
            }}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M2 7h20M2 17h20" />
              <circle cx="8.5" cy="7" r="2.5" />
              <circle cx="15.5" cy="17" r="2.5" />
            </svg>
            {editing
              ? ru
                ? 'Закрыть'
                : 'Close'
              : ru
                ? 'Настроить'
                : 'Tune wave'}
          </button>
        )}
      </div>
      <div
        className="tuning"
        id="settings"
        hidden={!editing}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setEditing(false);
            document
              .querySelector<HTMLButtonElement>('[aria-controls="settings"]')
              ?.focus();
          }
        }}
      >
        <label>
          {ru ? 'Поворот' : 'Twist'} <span>{twist}°</span>
          <input
            type="range"
            name="twist"
            aria-label={ru ? 'Поворот' : 'Twist'}
            aria-valuetext={`${twist}°`}
            min="-540"
            max="540"
            value={twist}
            onChange={(e) => setTwist(e.target.valueAsNumber)}
          />
        </label>
        <label>
          {ru ? 'Срезы' : 'Slices'} <span>{count}</span>
          <input
            type="range"
            name="slices"
            aria-label={ru ? 'Срезы' : 'Slices'}
            min="12"
            max="300"
            value={count}
            onChange={(e) => setCount(e.target.valueAsNumber)}
          />
        </label>
        <button
          onClick={() => {
            setTwist(310);
            setCount(210);
          }}
        >
          {ru ? 'Сбросить' : 'Reset'} <Arrow kind="reset" />
        </button>
      </div>
    </>
  );
}

export default function Trace() {
  const ru = useLang().lang === 'ru';
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('on-stage');
          } else if (entry.target.classList.contains('on-stage')) {
            entry.target.classList.remove('on-stage');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px 24px' }
    );
    page.current
      ?.querySelectorAll(
        '.directory, .case-copy, .sample, .plot, .seal, .seal a, #skills dt, footer'
      )
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="trace" id="hero" ref={page}>
      <svg
        className="contours"
        aria-hidden="true"
        viewBox="0 0 1440 960"
        preserveAspectRatio="none"
      >
        <defs>
          <g id="ridges">
            {Array.from({ length: 34 }, (_, i) => (
              <path
                key={i}
                d={`M${180 + i * 18} -20 C${-320 + i * 24} 306 ${540 - i * 6} 360 -20 ${610 + i * 13}`}
              />
            ))}
          </g>
        </defs>
        <use href="#ridges" />
        <use href="#ridges" transform="rotate(180 720 480)" />
      </svg>
      <a href="#main" className="skip">
        {ru ? 'К содержанию' : 'Skip to content'}
      </a>
      <header>
        <a className="signature" href="#hero">
          <Mark />
          VintlGvard
        </a>
        <nav>
          <a href="#projects">{ru ? 'Проекты' : 'Work'}</a>
          <a href="#info">{ru ? 'Обо мне' : 'About'}</a>
          <a href="#contact">{ru ? 'Контакты' : 'Contact'}</a>
        </nav>
        <Language />
      </header>
      <main id="main" tabIndex={-1}>
        <Print ru={ru} />
        <section id="projects">
          <div className="directory">
            <h2>{ru ? 'Избранные проекты' : 'Selected work'}</h2>
            <nav aria-label={ru ? 'К проекту' : 'Jump to project'}>
              {works.map((w) => (
                <a key={w.name} href={`#work-${w.project.id}`}>
                  {w.name}
                </a>
              ))}
            </nav>
          </div>
          {works.map((w, i) => (
            <article
              key={w.name}
              id={`work-${w.project.id}`}
              aria-labelledby={`title-${w.project.id}`}
            >
              <div className="case-copy">
                <span>{w.type[Number(ru)]}</span>
                <h3 id={`title-${w.project.id}`}>{w.name}</h3>
                <p>{w.body[Number(ru)]}</p>
                <small>{w.project.tech}</small>
                <ProjectLinks i={i} ru={ru} />
              </div>
              <Example index={i} ru={ru} orbit />
            </article>
          ))}
        </section>
        <section id="info">
          <div className="seal">
            <h2>{ru ? 'Обо мне' : 'About'}</h2>
            <p className="statement">
              {ru ? 'От прототипа ' : 'From prototype '}
              <span>{ru ? 'до запуска.' : 'to launch.'}</span>
            </p>
            <p className="bio">
              {ru
                ? 'Я Виталий Смирнов, фулстек-инженер. Люблю подключаться, когда идея ещё на бумаге. Собираю первую версию, а дальше развиваю продукт с учётом того, как им пользуются.'
                : 'I’m Vitaliy Smirnov, a fullstack product engineer. I like joining when the idea is still a sketch. Once the first version is out, I look at how people use it to decide what to build next.'}
            </p>
            <a href="https://github.com/VintlGvard">
              <svg viewBox="-10 -10 1220 1096" aria-hidden="true">
                {Array.from({ length: 21 }, (_, i) => (
                  <path
                    key={i}
                    d={emblem}
                    transform={`translate(${200 - i * 10} ${200 - i * 10}) scale(4)`}
                    style={{
                      animationDelay: `${i * 22}ms`,
                      translate: `calc(${i - 20}px * var(--spread)) calc(${i - 20}px * var(--spread))`,
                    }}
                  />
                ))}
              </svg>
              GitHub / VintlGvard
            </a>
          </div>
          <dl id="skills">
            <dt>{ru ? 'Прототипы и MVP' : 'Prototypes & MVPs'}</dt>
            <dd>
              {ru
                ? 'Собираю рабочий прототип вокруг одной задачи, чтобы сразу проверить идею с пользователями.'
                : 'I pick one core task and build enough for early users to try it from start to finish.'}
            </dd>
            <dt>{ru ? 'Фулстек-разработка' : 'Fullstack development'}</dt>
            <dd>
              {ru
                ? 'Проектирую API, пишу серверную логику на Go и веб-интерфейсы на TypeScript.'
                : 'I design APIs, write backend services in Go and build web interfaces in TypeScript.'}
            </dd>
            <dt>{ru ? 'Инженерные задачи' : 'Engineering R&D'}</dt>
            <dd>
              {ru
                ? 'Начинаю с самого спорного вопроса. Например, как обновить экран терминала, пока человек печатает, и сохранить фокус ввода?'
                : 'I test the trickiest part first. For example, how can a terminal redraw its layout while someone is typing without losing focus?'}
            </dd>
          </dl>
        </section>
      </main>
      <Contact ru={ru} lab={false} />
    </div>
  );
}
