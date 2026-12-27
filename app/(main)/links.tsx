'use client';

import { useEffect, useState } from 'react';
import { Arrow, useInteractive } from './identity';
import { works } from './works';

const email = 'me@vintlgvard.com';

export function Contact({ ru }: { ru: boolean }) {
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
      <svg
        className="imprint"
        viewBox="0 0 640 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <use href="#ridges" />
      </svg>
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
        <a href="#hero">
          {ru ? 'Наверх' : 'Top'} <Arrow kind="up" />
        </a>
      </div>
    </footer>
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
