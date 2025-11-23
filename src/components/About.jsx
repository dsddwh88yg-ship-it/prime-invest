const benefits = [
  { title: 'Глубокий анализ', description: 'Финансовое моделирование и оценка рисков перед каждым вложением.' },
  { title: 'Полное сопровождение', description: 'Юридическая и финансовая поддержка на всех этапах сделки.' },
  { title: 'Управление капиталом', description: 'Создаем диверсифицированные портфели с прогнозируемой доходностью.' }
];

const About = () => {
  return (
    <section id="about" className="section section--muted">
      <div className="container">
        <p className="overline">О компании</p>
        <h2>Прайм Инвест — партнер для смелых и осознанных инвестиций</h2>
        <p className="lead">
          Мы объединяем экспертизу в инвестиционном консалтинге, развитии девелоперских и технологических проектов,
          чтобы помогать клиентам уверенно инвестировать и масштабировать бизнес. Наша команда — специалисты по
          стратегическому анализу, финансам и операционному управлению.
        </p>
        <p className="lead">
          Работая с Прайм Инвест, вы получаете прозрачные условия, защиту капитала и доступ к проектам с высоким
          потенциалом роста.
        </p>
        <div className="benefits">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="benefit-card">
              <div className="benefit-icon" aria-hidden="true">•</div>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
