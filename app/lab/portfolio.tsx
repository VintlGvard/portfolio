'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLang } from '@/lib/i18n';
import { Example } from './examples';
import { Arrow, Language, Mark, useInteractive } from './identity';
import Signal from './signal';
import { works } from './works';

type Mode = 'precision' | 'signal' | 'product';
const email = 'me@vintlgvard.com';

function Fan() {
  return (
    <svg className="fold" viewBox="0 0 480 220" aria-hidden="true">
      {Array.from({ length: 31 }, (_, i) => (
        <rect
          key={i}
          x={10 + i * 9}
          y="43"
          width="184"
          height="134"
          rx="4"
          transform={`rotate(${i * 5.5} ${102 + i * 9} 110)`}
        />
      ))}
    </svg>
  );
}

export function Contact({ ru, lab = true }: { ru: boolean; lab?: boolean }) {
  const [result, setResult] = useState<'ok' | 'error'>();
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(
      () => setResult(undefined),
      result === 'ok' ? 2600 : 6000
    );
    return () => clearTimeout(timer);
  }, [result]);
  const ready = useInteractive();
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setResult('ok');
    } catch {
      setResult('error');
    }
  }
  return (
    <footer id="contact">
      {!lab && (
        <svg
          className="imprint"
          viewBox="0 0 640 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <use href="#ridges" />
        </svg>
      )}
      <span>{ru ? 'Связаться' : 'Get in touch'}</span>
      <a className="email" href={`mailto:${email}`}>
        {email}
      </a>
      <div className="actions">
        {ready && (
          <button onClick={copy}>
            {ru ? 'Копировать адрес' : 'Copy email'}
          </button>
        )}
        <span role="status">
          {result === 'ok'
            ? ru
              ? 'Скопировано'
              : 'Copied'
            : result === 'error'
              ? ru
                ? 'Выделите адрес вручную'
                : 'Select the address manually'
              : ''}
        </span>
        <a href="https://t.me/VintlGvard">Telegram</a>
        <a href="https://github.com/VintlGvard">GitHub</a>
        {lab && <Link href="/lab">← Lab</Link>}
        <a href="#hero">
          {ru ? 'Наверх' : 'Top'} <Arrow kind="up" />
        </a>
      </div>
    </footer>
  );
}

export function Case({ i, ru }: { i: number; ru: boolean }) {
  const work = works[i];
  const l = Number(ru);
  return (
    <article>
      <div className="case-copy">
        <span>{work.project.tech}</span>
        <h3>{work.headline[l]}</h3>
        <p>{work.body[l]}</p>
        <ProjectLinks i={i} ru={ru} />
      </div>
      <Example index={i} ru={ru} />
    </article>
  );
}

export function ProjectLinks({ i, ru }: { i: number; ru: boolean }) {
  const work = works[i];
  const l = Number(ru);
  return (
    <div className="actions">
      <a href={ru && work.ruUrl ? work.ruUrl : work.url}>
        {work.action[l]} <Arrow kind="external" />
      </a>
      {work.project.link !== work.url && (
        <a href={work.project.link}>
          GitHub <Arrow kind="external" />
        </a>
      )}
      {work.project.secondaryLinks?.map((link) => (
        <a key={link.href} href={link.href}>
          {link.label[ru ? 'ru' : 'en']} <Arrow kind="external" />
        </a>
      ))}
    </div>
  );
}

export function Engraving({ i }: { i: number }) {
  return (
    <svg className="engraving" viewBox="0 0 100 64" aria-hidden="true">
      {Array.from({ length: 13 }, (_, n) => {
        if (i === 0)
          return (
            <path key={n} d={`M${5 + n * 3} ${54 - n * 3}l28 8 23-10-28-9Z`} />
          );
        if (i === 1)
          return (
            <ellipse
              key={n}
              cx="50"
              cy="32"
              rx="30"
              ry="13"
              transform={`rotate(${n * 14} 50 32)`}
            />
          );
        return (
          <path
            key={n}
            d={`M${6 + n * 7} 59v-${53 / (1 + n * 0.22)}`}
            strokeWidth="4"
          />
        );
      })}
    </svg>
  );
}

function Work({ mode, ru }: { mode: Mode; ru: boolean }) {
  const [selected, setSelected] = useState(2);
  const product = mode === 'product';
  return (
    <section id="projects">
      <h2>{ru ? 'Избранные проекты' : 'Selected work'}</h2>
      {product ? (
        <>
          <div className="switcher">
            {works.map((work, i) => (
              <button
                key={work.name}
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
              >
                <Engraving i={i} />
                {work.name}
              </button>
            ))}
          </div>
          {works.map((work, i) => (
            <div
              key={work.name}
              className={i === selected ? 'chosen' : 'other'}
            >
              <h3 className="fallback-title">{work.name}</h3>
              <Case i={i} ru={ru} />
            </div>
          ))}
        </>
      ) : (
        works.map((work, i) => {
          const title = (
            <>
              <strong>{work.name}</strong>
              <span>{work.type[Number(ru)]}</span>
            </>
          );
          return mode === 'precision' ? (
            <details key={work.name} name="project">
              <summary>
                <Engraving i={i} />
                {title}
                <b aria-hidden="true">+</b>
              </summary>
              <Case i={i} ru={ru} />
            </details>
          ) : (
            <div key={work.name} className="chapter">
              <div>{title}</div>
              <Case i={i} ru={ru} />
            </div>
          );
        })
      )}
    </section>
  );
}

export default function Portfolio({ mode }: { mode: Mode }) {
  const ru = useLang().lang === 'ru';
  const name = ru ? ['Виталий', 'Смирнов'] : ['Vitaliy', 'Smirnov'];
  const role = ru
    ? 'Фулстек-разработчик цифровых продуктов'
    : 'Fullstack product engineer';
  const work = ru ? 'Работы' : 'Work';
  const about = ru ? 'Обо мне' : 'About';
  return (
    <div className={mode} id="hero">
      <a className="skip" href="#main">
        {ru ? 'К содержанию' : 'Skip to content'}
      </a>
      <header>
        <Link className="signature" href="/lab" aria-label="VintlGvard · Lab">
          <Mark />
          VintlGvard
        </Link>
        <nav>
          <a href="#projects">{work}</a>
          <a href="#info">{about}</a>
          <a href="#contact">{ru ? 'Контакты' : 'Contact'} ↘</a>
        </nav>
        <Language />
      </header>
      <main id="main">
        <div className="intro">
          {mode === 'signal' && <Signal ru={ru} />}
          <h1 aria-label={name.join(' ')}>
            {mode === 'precision' ? (
              <>
                <span>{name[0]}</span> <Fan /> <span>{name[1]}</span>
              </>
            ) : (
              name.join(' ')
            )}
          </h1>
          <div className="role">{role}</div>
          {mode === 'precision' && (
            <p>
              {ru
                ? 'Делаю веб-приложения на TypeScript и инструменты для разработчиков на Go.'
                : 'I build web apps with TypeScript and developer tools in Go.'}
            </p>
          )}
          {mode === 'signal' && (
            <a href="#projects">{ru ? 'Смотреть работы' : 'Explore work'} ↓</a>
          )}
        </div>
        <Work mode={mode} ru={ru} />
        <section id="info">
          <h2>{about}</h2>
          <div>
            <p>
              {ru
                ? 'Я Виталий, в сети VintlGvard. Мне нравится находить лишние шаги в привычных задачах и убирать их с помощью кода.'
                : 'I’m Vitaliy, online as VintlGvard. I like finding the extra steps in everyday tasks and writing software to remove them.'}
            </p>
            <p id="skills">
              {ru
                ? 'В работе над интерфейсом я обращаю внимание на то, что происходит между действиями. Например, в LugoTUI после изменения разметки можно продолжить ввод с того же места. Попробуйте это в Orbit.'
                : 'I pay attention to what happens between actions. In LugoTUI, for instance, you can change the layout mid-sentence and keep typing where you left off. Try it in Orbit.'}
            </p>
            <a href={works[0].url}>LugoTUI / Orbit ↗</a>
          </div>
        </section>
      </main>
      <Contact ru={ru} />
    </div>
  );
}
