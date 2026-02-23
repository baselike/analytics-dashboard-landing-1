import Icon from '@/components/ui/icon';
import { useState, useEffect } from 'react';

const DASHBOARD_IMG = "https://cdn.poehali.dev/projects/94efe5a8-c982-4152-b10e-85a026bfced4/files/f2c316e9-0792-4d01-bd95-f72244fdade3.jpg";

const NAV_LINKS = [
  { label: 'Проблема', href: '#problem' },
  { label: 'Решение', href: '#solution' },
  { label: 'Как работает', href: '#process' },
  { label: 'Дашборды', href: '#dashboards' },
  { label: 'Кому нужно', href: '#clients' },
];

const PROBLEMS = [
  { icon: 'HelpCircle', text: 'Где теряются лиды — непонятно' },
  { icon: 'TrendingDown', text: 'Почему падает выручка — непонятно' },
  { icon: 'Users', text: 'Кто реально эффективен — непонятно' },
  { icon: 'AlertTriangle', text: 'Где тормозит воронка — неизвестно' },
];

const METRICS = [
  { value: '2–4', label: 'недели', desc: 'до первых цифр' },
  { value: '5–15', label: 'минут', desc: 'обновление данных' },
  { value: '10+', label: 'метрик', desc: 'управленческого слоя' },
  { value: '100%', label: 'данных', desc: 'из вашей CRM' },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Подключаемся к CRM',
    desc: 'Собираем все данные: сделки, этапы, пользователей, задачи, бюджеты, причины отказов, историю движения по воронке.',
  },
  {
    num: '02',
    title: 'Нормализуем данные',
    desc: 'CRM почти всегда ведётся с ошибками — задним числом, не заполняются поля, дублируются сделки. Мы приводим всё в порядок.',
  },
  {
    num: '03',
    title: 'Создаём систему метрик',
    desc: 'Лиды, конверсия по этапам, средний чек, выручка, цикл сделки, активность менеджеров, причины отказов, просроченные задачи.',
  },
  {
    num: '04',
    title: 'Запускаем дашборды',
    desc: 'Понятные визуальные панели по отделу, по каждому менеджеру, по воронке, по динамике выручки. Без Excel и ручных сводных.',
  },
];

const DASHBOARD_METRICS = [
  { icon: 'BarChart2', label: 'По отделу продаж' },
  { icon: 'User', label: 'По каждому менеджеру' },
  { icon: 'Filter', label: 'По воронке' },
  { icon: 'TrendingUp', label: 'По динамике выручки' },
];

const RESULTS = [
  'Руководитель видит реальные цифры',
  'Видно узкие места воронки',
  'Появляется контроль дисциплины',
  'Решения принимаются на основе данных',
  'Отдел продаж становится управляемым',
];

const CLIENTS = [
  {
    icon: 'Building2',
    title: 'Отдел продаж 2+ человек',
    desc: 'Когда нужно управлять командой, а не интуицией',
  },
  {
    icon: 'Database',
    title: 'CRM уже есть',
    desc: 'Вы вложили деньги в систему, но она не даёт цифр',
  },
  {
    icon: 'Activity',
    title: 'Рост замедлился',
    desc: 'Деньги есть — ощущение что «утекают», но куда — непонятно',
  },
  {
    icon: 'Lightbulb',
    title: 'Решения — интуитивно',
    desc: 'Хочется управлять данными, а не догадками',
  },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-scale');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  });
}

const Logo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="#9050FF"/>
    <rect x="7" y="7" width="7" height="7" rx="2" fill="#D4F236"/>
    <rect x="18" y="7" width="7" height="7" rx="2" fill="white" fillOpacity="0.45"/>
    <rect x="7" y="18" width="7" height="7" rx="2" fill="white" fillOpacity="0.45"/>
    <rect x="18" y="18" width="7" height="7" rx="2" fill="white"/>
  </svg>
);

export default function Index() {
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [sent, setSent] = useState(false);

  useReveal();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="font-sans bg-white text-bl-dark min-h-screen">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-bl-light">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <Logo />
            <span className="font-black text-xl tracking-tight text-bl-dark">
              base<span className="text-bl-purple">like</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-bl-dark/50 hover:text-bl-purple transition-colors duration-200 relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[2px] after:bg-bl-purple after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#cta"
            className="bg-bl-yellow text-bl-dark text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-bl-yellow/75 hover:scale-105 transition-all duration-200 active:scale-95"
          >
            Получить демо
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-36 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="reveal inline-flex items-center gap-2 bg-bl-purple/8 text-bl-purple text-xs font-bold px-4 py-2 rounded-full mb-8 uppercase tracking-widest border border-bl-purple/15">
                <span className="w-1.5 h-1.5 rounded-full bg-bl-purple inline-block"></span>
                Аналитический дашборд
              </div>
              <h1 className="reveal text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight mb-8" style={{transitionDelay:'0.08s'}}>
                От хаоса<br />к управляемым<br />
                <span className="text-bl-purple">цифрам</span>
              </h1>
              <p className="reveal text-xl text-bl-dark/55 mb-10 leading-relaxed max-w-md" style={{transitionDelay:'0.16s'}}>
                Аналитика продаж на базе вашей CRM.<br />
                Внедрение за <strong className="text-bl-dark">2–4 недели</strong>.
              </p>
              <div className="reveal flex flex-wrap gap-4" style={{transitionDelay:'0.24s'}}>
                <a
                  href="#cta"
                  className="bg-bl-dark text-white font-bold px-10 py-5 rounded-xl hover:bg-bl-purple hover:scale-105 transition-all duration-250 text-lg active:scale-95 shadow-sm"
                >
                  Начать внедрение
                </a>
                <a
                  href="#process"
                  className="bg-bl-light text-bl-dark font-semibold px-10 py-5 rounded-xl hover:bg-bl-light/60 hover:scale-105 transition-all duration-200 text-lg active:scale-95"
                >
                  Как это работает
                </a>
              </div>
            </div>
            <div className="reveal-scale" style={{transitionDelay:'0.1s'}}>
              <div className="relative">
                <div className="absolute -inset-6 bg-bl-purple/5 rounded-3xl blur-sm"></div>
                <img
                  src={DASHBOARD_IMG}
                  alt="Аналитический дашборд"
                  className="relative rounded-2xl w-full object-cover shadow-2xl border border-bl-light"
                />
                <div className="absolute -bottom-5 -left-5 bg-bl-yellow px-5 py-3.5 rounded-2xl shadow-xl">
                  <div className="text-2xl font-black text-bl-dark">2–4</div>
                  <div className="text-xs font-semibold text-bl-dark/60">недели</div>
                </div>
                <div className="absolute -top-5 -right-5 bg-bl-purple px-5 py-3.5 rounded-2xl shadow-xl">
                  <div className="text-2xl font-black text-white">5 мин</div>
                  <div className="text-xs font-semibold text-white/60">обновление</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS STRIP */}
      <section className="py-16 bg-bl-purple/5 border-y border-bl-purple/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {METRICS.map((m, i) => (
              <div key={m.value} className="reveal text-center" style={{transitionDelay:`${i*0.08}s`}}>
                <div className="text-5xl font-black text-bl-purple">{m.value}</div>
                <div className="text-base font-bold text-bl-dark mt-1">{m.label}</div>
                <div className="text-sm text-bl-dark/45 mt-0.5">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="problem" className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="reveal text-xs font-black uppercase tracking-widest text-bl-purple mb-5">Проблема</p>
              <h2 className="reveal text-5xl font-black leading-[1.05] mb-7" style={{transitionDelay:'0.08s'}}>
                Большинство компаний принимают решения{' '}
                <span className="text-bl-purple">«по ощущениям»</span>
              </h2>
              <p className="reveal text-xl text-bl-dark/55 mb-12 leading-relaxed" style={{transitionDelay:'0.16s'}}>
                Менеджеры работают, сделки идут… но никто не знает, где реально теряются деньги.
              </p>
              <div className="space-y-3">
                {PROBLEMS.map((p, i) => (
                  <div
                    key={p.text}
                    className="reveal flex items-center gap-4 p-5 bg-bl-light rounded-2xl hover:bg-bl-purple/5 border border-transparent hover:border-bl-purple/20 transition-all duration-200 cursor-default"
                    style={{transitionDelay:`${0.24 + i*0.07}s`}}
                  >
                    <div className="w-11 h-11 rounded-xl bg-bl-purple/10 flex items-center justify-center flex-shrink-0">
                      <Icon name={p.icon} size={20} className="text-bl-purple" />
                    </div>
                    <span className="font-semibold text-bl-dark text-base">{p.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal-scale" style={{transitionDelay:'0.1s'}}>
              <div className="bg-gradient-to-br from-bl-purple/8 to-bl-purple/3 rounded-3xl p-10">
                <div className="text-8xl font-black text-bl-purple/10 leading-none mb-6">?</div>
                <p className="text-2xl font-black text-bl-dark leading-tight mb-8">
                  Мы делаем так, чтобы у собственника были{' '}
                  <span className="text-bl-purple">цифры</span>, а не догадки.
                </p>
                <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-bl-purple/15 shadow-sm">
                  <div className="w-10 h-10 bg-bl-purple rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="BarChart3" size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-bl-dark">Дашборд обновляется</div>
                    <div className="text-xs text-bl-dark/45">каждые 5–15 минут из CRM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="solution" className="py-28 px-6 bg-bl-light/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="reveal text-xs font-black uppercase tracking-widest text-bl-purple mb-5">Решение</p>
            <h2 className="reveal text-5xl font-black" style={{transitionDelay:'0.08s'}}>Что мы делаем</h2>
          </div>
          <div id="process" className="grid md:grid-cols-2 gap-5">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.num}
                className={`reveal p-10 rounded-3xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-default ${
                  i === 0
                    ? 'bg-bl-purple text-white'
                    : 'bg-white border border-bl-light hover:border-bl-purple/20'
                }`}
                style={{transitionDelay:`${i*0.1}s`}}
              >
                <div className={`text-6xl font-black mb-6 ${i === 0 ? 'text-white/15' : 'text-bl-purple/15'}`}>
                  {step.num}
                </div>
                <h3 className={`text-2xl font-black mb-4 ${i === 0 ? 'text-white' : 'text-bl-dark'}`}>
                  {step.title}
                </h3>
                <p className={`text-base leading-relaxed ${i === 0 ? 'text-white/65' : 'text-bl-dark/55'}`}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DASHBOARDS */}
      <section id="dashboards" className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="reveal text-xs font-black uppercase tracking-widest text-bl-purple mb-5">Дашборды</p>
            <h2 className="reveal text-5xl font-black mb-5" style={{transitionDelay:'0.08s'}}>Аналитика в действии</h2>
            <p className="reveal text-xl text-bl-dark/55 max-w-xl mx-auto" style={{transitionDelay:'0.16s'}}>
              Без Excel, без ручных сводных таблиц, без «подсчитайте к понедельнику»
            </p>
          </div>
          <div className="reveal-scale relative mb-8" style={{transitionDelay:'0.1s'}}>
            <div className="absolute -inset-4 bg-bl-purple/4 rounded-3xl"></div>
            <img
              src={DASHBOARD_IMG}
              alt="Дашборд аналитики продаж"
              className="relative rounded-2xl w-full object-cover shadow-2xl border border-bl-light"
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {DASHBOARD_METRICS.map((m, i) => (
              <div
                key={m.label}
                className="reveal flex items-center gap-3 p-5 bg-bl-light rounded-2xl hover:bg-bl-purple/8 border border-transparent hover:border-bl-purple/20 transition-all duration-200 cursor-default"
                style={{transitionDelay:`${i*0.08}s`}}
              >
                <div className="w-10 h-10 bg-bl-purple/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon name={m.icon} size={18} className="text-bl-purple" />
                </div>
                <span className="text-sm font-bold text-bl-dark">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="py-28 px-6 bg-bl-purple/5 border-y border-bl-purple/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="reveal text-xs font-black uppercase tracking-widest text-bl-purple mb-5">Результат</p>
              <h2 className="reveal text-5xl font-black text-bl-dark mb-7 leading-tight" style={{transitionDelay:'0.08s'}}>
                Что меняется<br />после внедрения
              </h2>
              <p className="reveal text-xl text-bl-dark/55 leading-relaxed" style={{transitionDelay:'0.16s'}}>
                Если после внедрения собственник начинает требовать правильного ведения CRM — значит система работает.
              </p>
            </div>
            <div className="space-y-3">
              {RESULTS.map((r, i) => (
                <div
                  key={r}
                  className="reveal flex items-center gap-4 p-5 bg-white rounded-2xl border border-bl-purple/10 hover:border-bl-purple/30 hover:shadow-md transition-all duration-200 cursor-default"
                  style={{transitionDelay:`${i*0.08}s`}}
                >
                  <div className="w-9 h-9 bg-bl-yellow rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name="Check" size={15} className="text-bl-dark" />
                  </div>
                  <span className="text-bl-dark font-semibold text-base">{r}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section id="clients" className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="reveal text-xs font-black uppercase tracking-widest text-bl-purple mb-5">Кому это нужно</p>
            <h2 className="reveal text-5xl font-black mb-4" style={{transitionDelay:'0.08s'}}>
              Аналитика особенно нужна, когда…
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLIENTS.map((c, i) => (
              <div
                key={c.title}
                className="reveal p-8 border border-bl-light rounded-3xl hover:border-bl-purple/30 hover:shadow-xl hover:scale-[1.03] transition-all duration-250 cursor-default"
                style={{transitionDelay:`${i*0.09}s`}}
              >
                <div className="w-14 h-14 bg-bl-purple/10 rounded-2xl flex items-center justify-center mb-7">
                  <Icon name={c.icon} size={24} className="text-bl-purple" />
                </div>
                <h3 className="font-black text-bl-dark mb-3 text-lg leading-tight">{c.title}</h3>
                <p className="text-sm text-bl-dark/55 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-28 px-6 bg-bl-light/60">
        <div className="max-w-xl mx-auto text-center">
          <div className="reveal-scale bg-white rounded-3xl p-14 shadow-sm border border-bl-light/80">
            <div className="w-20 h-20 bg-bl-purple rounded-3xl flex items-center justify-center mx-auto mb-8">
              <Icon name="BarChart3" size={36} className="text-white" />
            </div>
            <h2 className="text-4xl font-black mb-4">Начните с консультации</h2>
            <p className="text-lg text-bl-dark/55 mb-10 leading-relaxed">
              Разберём вашу CRM, покажем, какие данные уже есть и что можно получить за 2–4 недели.
            </p>
            {!sent ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    value={formName}
                    onChange={e => setFormName(e.target.value)}
                    required
                    className="w-full px-5 py-4 rounded-xl border border-bl-light bg-bl-light/60 text-bl-dark placeholder-bl-dark/35 focus:outline-none focus:border-bl-purple focus:bg-white transition-all text-base"
                  />
                  <input
                    type="tel"
                    placeholder="Телефон или Telegram"
                    value={formPhone}
                    onChange={e => setFormPhone(e.target.value)}
                    required
                    className="w-full px-5 py-4 rounded-xl border border-bl-light bg-bl-light/60 text-bl-dark placeholder-bl-dark/35 focus:outline-none focus:border-bl-purple focus:bg-white transition-all text-base"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-bl-yellow text-bl-dark font-black py-5 rounded-xl hover:bg-bl-yellow/75 hover:scale-[1.02] transition-all duration-200 text-lg active:scale-95 shadow-sm"
                >
                  Получить бесплатную консультацию
                </button>
                <p className="text-xs text-bl-dark/35">Без спама. Ответим в течение рабочего дня.</p>
              </form>
            ) : (
              <div className="py-8">
                <div className="w-16 h-16 bg-bl-yellow rounded-full flex items-center justify-center mx-auto mb-5">
                  <Icon name="Check" size={28} className="text-bl-dark" />
                </div>
                <p className="text-2xl font-black text-bl-dark mb-2">Заявка принята!</p>
                <p className="text-bl-dark/55 text-lg">Свяжемся с вами в течение рабочего дня.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 bg-bl-dark border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="32" height="32" rx="8" fill="#9050FF"/>
              <rect x="7" y="7" width="7" height="7" rx="2" fill="#D4F236"/>
              <rect x="18" y="7" width="7" height="7" rx="2" fill="white" fillOpacity="0.45"/>
              <rect x="7" y="18" width="7" height="7" rx="2" fill="white" fillOpacity="0.45"/>
              <rect x="18" y="18" width="7" height="7" rx="2" fill="white"/>
            </svg>
            <span className="font-black text-lg text-white tracking-tight">
              base<span className="text-bl-purple">like</span>
            </span>
          </div>
          <p className="text-white/35 text-sm">© 2024 Baselike. Аналитика на базе CRM.</p>
          <a href="https://baselike.ru" className="text-white/35 text-sm hover:text-white transition-colors">
            baselike.ru
          </a>
        </div>
      </footer>

    </div>
  );
}
