"use client";

import { useState } from "react";

type Language = "et" | "ru" | "en";

const copy = {
  et: {
    demo: "Kontseptsiooni-demo · mitte ametlik menüü",
    eyebrow: "Kodune kohvik Tallinna südames",
    title: "Seitse C",
    intro: "Soe lõuna, head hinnad ja mõnus kohtumispaik Lauteri tänaval.",
    today: "Tänane näidismenüü",
    note: "Näidispositsioonid — päris menüü saab omanik muuta ühe minutiga.",
    soup: "Supid",
    mains: "Praed",
    salad: "Salatid",
    sweets: "Magus",
    call: "Helista ja küsi tänast menüüd",
    map: "Ava kaart",
    catering: "Catering ja peod",
    cateringText: "Sünnipäevad, juubelid, pulmad, firmaüritused ja peielauad kuni 60 külalisele.",
    ask: "Küsi pakkumist",
    open: "E–L · 10:00–22:00",
    discount: "Soodustused pensionäridele ja paljulapselistele peredele.",
    sellTitle: "Soovid sellist menüüd oma kohvikule?",
    sellText: "Vali 3-punkti audit summaga alates 1 €, broneeri piloot 1 € eest või telli kogu menüü 19 €. Kolm keelt, sinu menüü ja QR-kood. Kuutasu puudub.",
    auditCta: "3-punkti audit · alates 1 €",
    reserveCta: "Broneeri piloot · 1 €",
    sellCta: "Maksa kohe · 19 €",
  },
  ru: {
    demo: "Концепт-демо · неофициальное меню",
    eyebrow: "Домашнее кафе в центре Таллина",
    title: "Seitse C",
    intro: "Тёплый обед, хорошие цены и уютное место для встреч на улице Лаутери.",
    today: "Пример меню на сегодня",
    note: "Позиции для примера — владелец сможет обновлять настоящее меню за минуту.",
    soup: "Супы",
    mains: "Горячее",
    salad: "Салаты",
    sweets: "Десерты",
    call: "Позвонить и узнать меню",
    map: "Открыть карту",
    catering: "Кейтеринг и праздники",
    cateringText: "Дни рождения, юбилеи, свадьбы, корпоративы и поминальные обеды до 60 гостей.",
    ask: "Запросить предложение",
    open: "Пн–Сб · 10:00–22:00",
    discount: "Скидки пенсионерам и многодетным семьям.",
    sellTitle: "Хотите такое меню для своего кафе?",
    sellText: "Выберите аудит из 3 пунктов за любую сумму от 1 €, бронь пилота за 1 € или готовое меню за 19 €. Три языка, ваше меню и QR-код. Без абонентской платы.",
    auditCta: "Аудит из 3 пунктов · от 1 €",
    reserveCta: "Забронировать · 1 €",
    sellCta: "Оплатить полностью · 19 €",
  },
  en: {
    demo: "Concept demo · not the official menu",
    eyebrow: "A homely café in central Tallinn",
    title: "Seitse C",
    intro: "Warm lunches, friendly prices and an easy meeting place on Lauteri Street.",
    today: "Today’s sample menu",
    note: "Sample dishes — the owner can update the live menu in one minute.",
    soup: "Soups",
    mains: "Mains",
    salad: "Salads",
    sweets: "Desserts",
    call: "Call for today’s menu",
    map: "Open map",
    catering: "Catering & events",
    cateringText: "Birthdays, anniversaries, weddings, company events and memorial gatherings for up to 60 guests.",
    ask: "Ask for an offer",
    open: "Mon–Sat · 10:00–22:00",
    discount: "Discounts for seniors and large families.",
    sellTitle: "Want a menu like this for your café?",
    sellText: "Choose a 3-point audit for any amount from €1, reserve a pilot for €1, or order the full menu for €19. Three languages, your menu and a QR code. No subscription.",
    auditCta: "3-point audit · from €1",
    reserveCta: "Reserve pilot · €1",
    sellCta: "Pay in full · €19",
  },
} as const;

const dishes = [
  { category: "soup", et: "Kreemine kanasupp", ru: "Кремовый куриный суп", en: "Creamy chicken soup", price: "4,50 €" },
  { category: "soup", et: "Päeva köögiviljasupp", ru: "Овощной суп дня", en: "Vegetable soup of the day", price: "4,00 €" },
  { category: "mains", et: "Kodune kotlet kartuli ja salatiga", ru: "Домашняя котлета с картофелем и салатом", en: "Homestyle cutlet, potatoes & salad", price: "8,90 €" },
  { category: "mains", et: "Ahjukana riisi ja kastmega", ru: "Запечённая курица с рисом и соусом", en: "Roast chicken with rice & sauce", price: "9,20 €" },
  { category: "salad", et: "Värske salat fetaga", ru: "Свежий салат с фетой", en: "Fresh salad with feta", price: "6,50 €" },
  { category: "sweets", et: "Kohupiimakook", ru: "Творожный пирог", en: "Curd cake", price: "3,80 €" },
] as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("et");
  const t = copy[language];

  return (
    <main>
      <div className="demo-bar">{t.demo}</div>
      <header className="hero">
        <nav className="topline" aria-label="Language selection">
          <a className="wordmark" href="#top">7C</a>
          <div className="languages">
            {(["et", "ru", "en"] as Language[]).map((lang) => (
              <button key={lang} className={language === lang ? "active" : ""} onClick={() => setLanguage(lang)}>
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </nav>

        <div id="top" className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="intro">{t.intro}</p>
          <div className="quick-facts">
            <span>{t.open}</span>
            <span>Lauteri 7C, Tallinn</span>
          </div>
          <div className="actions">
            <a className="primary" href="tel:+37256076767">{t.call}</a>
            <a className="secondary" href="https://maps.google.com/?q=Lauteri+7C+Tallinn" target="_blank" rel="noreferrer">{t.map}</a>
          </div>
        </div>
        <div className="plate" aria-hidden="true">
          <div className="plate-inner"><span>7</span><small>C</small></div>
        </div>
      </header>

      <section className="menu-section" aria-labelledby="menu-title">
        <div className="section-heading">
          <div>
            <p className="section-number">01 · MENÜÜ</p>
            <h2 id="menu-title">{t.today}</h2>
          </div>
          <p>{t.note}</p>
        </div>

        <div className="menu-grid">
          {(["soup", "mains", "salad", "sweets"] as const).map((category) => (
            <article key={category}>
              <h3>{t[category]}</h3>
              <div className="dish-list">
                {dishes.filter((dish) => dish.category === category).map((dish) => (
                  <div className="dish" key={dish.et}>
                    <span>{dish[language]}</span>
                    <strong>{dish.price}</strong>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="discount">{t.discount}</p>
      </section>

      <section className="events">
        <div>
          <p className="section-number">02 · SÜNDMUSED</p>
          <h2>{t.catering}</h2>
          <p>{t.cateringText}</p>
        </div>
        <a href="mailto:illro@hot.ee?subject=Peo%20või%20cateringi%20päring">{t.ask}</a>
      </section>

      <aside className="sales-card">
        <div>
          <span>MenuMobi</span>
          <h2>{t.sellTitle}</h2>
          <p>{t.sellText}</p>
        </div>
        <div className="sales-actions">
          <a className="audit" href="https://buy.stripe.com/00wbJ04UQ4OD7eN4lK2Ry03">{t.auditCta}</a>
          <a className="reserve" href="https://buy.stripe.com/aFadR8872epdcz719y2Ry02">{t.reserveCta}</a>
          <a className="full" href="https://buy.stripe.com/aFa6oG8725SH0QpcSg2Ry01">{t.sellCta}</a>
        </div>
      </aside>

      <footer>
        <div><strong>Kohvik-baar Seitse C</strong><span>Lauteri 7C, Tallinn</span></div>
        <div><a href="tel:+37256076767">+372 5607 6767</a><a href="mailto:illro@hot.ee">illro@hot.ee</a></div>
        <p>MenuMobi concept demo · Source information: seitsec.ee</p>
      </footer>
    </main>
  );
}
