const Hero = () => {
  return (
    <section id="home" className="section hero">
      <div className="container hero__content">
        <div className="hero__text">
          <p className="overline">Прайм Инвест</p>
          <h1>Инвестиционные проекты под ключ</h1>
          <p className="hero__subtitle">
            Мы соединяем капитал и перспективные идеи, создавая устойчивые инвестиционные решения для бизнеса и
            частных клиентов.
          </p>
          <div className="hero__actions">
            <a className="button" href="#contacts">Связаться с нами</a>
            <a className="button button--ghost" href="#portfolio">Портфолио проектов</a>
          </div>
        </div>
        <div className="hero__banner" role="presentation" aria-hidden="true">
          <div className="hero__badge">15+ лет экспертизы</div>
          <div className="hero__image" />
          <div className="hero__note">Сопровождаем сделки от идеи до результата</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
