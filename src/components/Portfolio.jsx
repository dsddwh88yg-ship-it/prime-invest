const projects = [
  {
    title: 'Бизнес-центр Aurora',
    description: 'Девелопмент и вывод на рынок класса A с долгосрочной окупаемостью.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=60'
  },
  {
    title: 'Технопарк NorthPoint',
    description: 'Инфраструктура для резидентов IT и высоких технологий.',
    image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=900&q=60'
  },
  {
    title: 'Логистический хаб Drive',
    description: 'Мультимодальный складской комплекс с автоматизацией процессов.',
    image: 'https://images.unsplash.com/photo-1541866203-76bc3997d9ea?auto=format&fit=crop&w=900&q=60'
  },
  {
    title: 'Городской квартал Balance',
    description: 'Жилой проект с акцентом на ESG и умные сервисы для жителей.',
    image: 'https://images.unsplash.com/photo-1465808887386-79521a541174?auto=format&fit=crop&w=900&q=60'
  },
  {
    title: 'Венчурный фонд Scale',
    description: 'Инвестиции в early-stage стартапы с фокусом на AI и B2B SaaS.',
    image: 'https://images.unsplash.com/photo-1454165205744-3b78555e5572?auto=format&fit=crop&w=900&q=60'
  },
  {
    title: 'Энергетический кластер Nova',
    description: 'Портфель проектов в области ВИЭ и распределенной генерации.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=60'
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="section">
      <div className="container">
        <p className="overline">Портфолио проектов</p>
        <h2>Инвестиции, которые работают</h2>
        <p className="lead">
          Мы отбираем проекты с понятной экономикой и потенциалом роста. Ниже — часть реализованных и текущих кейсов,
          отражающих нашу экспертизу в различных отраслях.
        </p>
        <div className="portfolio-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-image" style={{ backgroundImage: `url(${project.image})` }} aria-hidden="true" />
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
