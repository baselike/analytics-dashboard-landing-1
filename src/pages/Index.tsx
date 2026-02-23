import Icon from '@/components/ui/icon';
import { useState } from 'react';

const DASHBOARD_IMG = "https://cdn.poehali.dev/projects/94efe5a8-c982-4152-b10e-85a026bfced4/files/f2c316e9-0792-4d01-bd95-f72244fdade3.jpg";
const CHAOS_IMG = "https://cdn.poehali.dev/projects/94efe5a8-c982-4152-b10e-85a026bfced4/files/0e52682c-189c-49c7-9828-ff7fdcad017d.jpg";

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
  { icon: 'BarChart2', label: 'По отделу продаж', color: 'text-bl-purple' },
  { icon: 'User', label: 'По каждому менеджеру', color: 'text-bl-purple' },
  { icon: 'Filter', label: 'По воронке', color: 'text-bl-purple' },
  { icon: 'TrendingUp', label: 'По динамике выручки', color: 'text-bl-purple' },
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
    desc: 'Деньги есть ощущение что "утекают", но куда — непонятно',
  },
  {
    icon: 'Lightbulb',
    title: 'Решения — интуитивно',
    desc: 'Хочется управлять данными, а не догадками',
  },
];

export default function Index() {
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="font-sans bg-bl-white text-bl-dark min-h-screen">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bl-white/95 backdrop-blur border-b border-bl-light">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-bold text-xl tracking-tight text-bl-dark">
            base<span className="text-bl-purple">like</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} className="text-sm text-bl-dark/60 hover:text-bl-dark transition-colors">
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#cta"
            className="bg-bl-purple text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-bl-purple/90 transition-colors"
          >
            Получить демо
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-bl-yellow/20 text-bl-dark text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-bl-yellow inline-block"></span>
                Аналитический дашборд
              </div>
              <h1 className="text-5xl lg:text-6xl font-black leading-none tracking-tight mb-6">
                От хаоса<br />к управляемым<br />
                <span className="text-bl-purple">цифрам</span>
              </h1>
              <p className="text-lg text-bl-dark/60 mb-8 leading-relaxed max-w-md">
                Аналитика продаж на базе вашей CRM.<br />
                Внедрение за <strong className="text-bl-dark">2–4 недели</strong>.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#cta"
                  className="bg-bl-dark text-white font-semibold px-8 py-4 rounded-xl hover:bg-bl-dark/90 transition-colors text-base"
                >
                  Начать внедрение
                </a>
                <a
                  href="#process"
                  className="bg-bl-light text-bl-dark font-semibold px-8 py-4 rounded-xl hover:bg-bl-light/70 transition-colors text-base"
                >
                  Как это работает
                </a>
              </div>
            </div>
            <div className="animate-scale-in">
              <div className="relative">
                <div className="absolute -inset-4 bg-bl-purple/5 rounded-3xl"></div>
                <img
                  src={DASHBOARD_IMG}
                  alt="Аналитический дашборд"
                  className="relative rounded-2xl w-full object-cover shadow-2xl border border-bl-light"
                />
                <div className="absolute -bottom-4 -left-4 bg-bl-yellow px-4 py-3 rounded-xl shadow-lg">
                  <div className="text-xl font-black text-bl-dark">2–4</div>
                  <div className="text-xs font-medium text-bl-dark/70">недели</div>
                </div>
                <div className="absolute -top-4 -right-4 bg-bl-purple px-4 py-3 rounded-xl shadow-lg">
                  <div className="text-xl font-black text-white">5 мин</div>
                  <div className="text-xs font-medium text-white/70">обновление</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS STRIP */}
      <section className="py-12 bg-bl-dark">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {METRICS.map(m => (
              <div key={m.value} className="text-center">
                <div className="text-4xl font-black text-bl-yellow">{m.value}</div>
                <div className="text-base font-semibold text-white mt-1">{m.label}</div>
                <div className="text-sm text-white/50 mt-0.5">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="problem" className="py-24 px-6 bg-bl-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-bl-purple mb-4">Проблема</p>
              <h2 className="text-4xl font-black leading-tight mb-6">
                Большинство компаний принимают решения <span className="text-bl-purple">«по ощущениям»</span>
              </h2>
              <p className="text-bl-dark/60 mb-10 text-lg leading-relaxed">
                Менеджеры работают, сделки идут… но никто не знает, где реально теряются деньги.
              </p>
              <div className="space-y-4">
                {PROBLEMS.map(p => (
                  <div key={p.text} className="flex items-center gap-4 p-4 bg-bl-light rounded-xl">
                    <div className="w-10 h-10 rounded-lg bg-bl-purple/10 flex items-center justify-center flex-shrink-0">
                      <Icon name={p.icon} size={18} className="text-bl-purple" />
                    </div>
                    <span className="font-medium text-bl-dark">{p.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src={CHAOS_IMG}
                alt="Хаос в CRM"
                className="rounded-2xl w-full object-cover aspect-square shadow-xl"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-bl-dark/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur rounded-xl p-4">
                <p className="font-semibold text-bl-dark text-sm">Мы делаем так, чтобы у собственника были <span className="text-bl-purple">цифры</span>, а не догадки.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="solution" className="py-24 px-6 bg-bl-light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-bl-purple mb-4">Решение</p>
            <h2 className="text-4xl font-black">Что мы делаем</h2>
          </div>
          <div id="process" className="grid md:grid-cols-2 gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.num}
                className={`p-8 rounded-2xl ${i === 0 ? 'bg-bl-purple text-white' : 'bg-bl-white'}`}
              >
                <div className={`text-5xl font-black mb-4 ${i === 0 ? 'text-white/20' : 'text-bl-purple/20'}`}>
                  {step.num}
                </div>
                <h3 className={`text-xl font-bold mb-3 ${i === 0 ? 'text-white' : 'text-bl-dark'}`}>
                  {step.title}
                </h3>
                <p className={`leading-relaxed ${i === 0 ? 'text-white/70' : 'text-bl-dark/60'}`}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DASHBOARDS */}
      <section id="dashboards" className="py-24 px-6 bg-bl-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-bl-purple mb-4">Дашборды</p>
            <h2 className="text-4xl font-black mb-4">Аналитика в действии</h2>
            <p className="text-bl-dark/60 max-w-xl mx-auto text-lg">
              Без Excel, без ручных сводных таблиц, без «подсчитайте к понедельнику»
            </p>
          </div>
          <div className="relative mb-10">
            <img
              src={DASHBOARD_IMG}
              alt="Дашборд аналитики продаж"
              className="rounded-2xl w-full object-cover shadow-2xl border border-bl-light"
            />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-bl-purple/10"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {DASHBOARD_METRICS.map(m => (
              <div key={m.label} className="bg-bl-light rounded-xl p-5 flex items-center gap-3">
                <div className="w-10 h-10 bg-bl-purple/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={m.icon} size={18} className="text-bl-purple" />
                </div>
                <span className="text-sm font-semibold text-bl-dark">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="py-24 px-6 bg-bl-dark">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-bl-yellow mb-4">Результат</p>
              <h2 className="text-4xl font-black text-white mb-6 leading-tight">
                Что меняется<br />после внедрения
              </h2>
              <p className="text-white/50 text-lg leading-relaxed">
                Если после внедрения собственник начинает требовать правильного ведения CRM — значит система работает.
              </p>
            </div>
            <div className="space-y-3">
              {RESULTS.map((r, i) => (
                <div key={r} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-8 h-8 bg-bl-yellow rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name="Check" size={14} className="text-bl-dark" />
                  </div>
                  <span className="text-white font-medium">{r}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section id="clients" className="py-24 px-6 bg-bl-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-bl-purple mb-4">Кому это нужно</p>
            <h2 className="text-4xl font-black mb-4">Аналитика особенно нужна, когда…</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CLIENTS.map(c => (
              <div key={c.title} className="p-6 border border-bl-light rounded-2xl hover:border-bl-purple/30 hover:shadow-lg transition-all group">
                <div className="w-12 h-12 bg-bl-purple/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-bl-purple/20 transition-colors">
                  <Icon name={c.icon} size={22} className="text-bl-purple" />
                </div>
                <h3 className="font-bold text-bl-dark mb-2 leading-tight">{c.title}</h3>
                <p className="text-sm text-bl-dark/60 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-24 px-6 bg-bl-light">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-bl-white rounded-3xl p-12 shadow-sm border border-bl-light/80">
            <div className="w-16 h-16 bg-bl-purple rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Icon name="BarChart3" size={28} className="text-white" />
            </div>
            <h2 className="text-3xl font-black mb-3">Начните с консультации</h2>
            <p className="text-bl-dark/60 mb-8 text-lg leading-relaxed">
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
                    className="w-full px-4 py-3.5 rounded-xl border border-bl-light bg-bl-light text-bl-dark placeholder-bl-dark/40 focus:outline-none focus:border-bl-purple text-base"
                  />
                  <input
                    type="tel"
                    placeholder="Телефон или Telegram"
                    value={formPhone}
                    onChange={e => setFormPhone(e.target.value)}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-bl-light bg-bl-light text-bl-dark placeholder-bl-dark/40 focus:outline-none focus:border-bl-purple text-base"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-bl-purple text-white font-bold py-4 rounded-xl hover:bg-bl-purple/90 transition-colors text-lg"
                >
                  Получить бесплатную консультацию
                </button>
                <p className="text-xs text-bl-dark/40">Без спама. Ответим в течение рабочего дня.</p>
              </form>
            ) : (
              <div className="py-8">
                <div className="w-14 h-14 bg-bl-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Check" size={24} className="text-bl-dark" />
                </div>
                <p className="text-xl font-bold text-bl-dark mb-2">Заявка принята!</p>
                <p className="text-bl-dark/60">Свяжемся с вами в течение рабочего дня.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 bg-bl-dark border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <a href="#" className="font-bold text-xl text-white tracking-tight">
            base<span className="text-bl-purple">like</span>
          </a>
          <p className="text-white/40 text-sm">© 2024 Baselike. Аналитика на базе CRM.</p>
          <a href="https://baselike.ru" className="text-white/40 text-sm hover:text-white transition-colors">
            baselike.ru
          </a>
        </div>
      </footer>

    </div>
  );
}
