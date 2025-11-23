const navItems = [
  { label: 'Главная', href: '#home' },
  { label: 'О компании', href: '#about' },
  { label: 'Портфолио проектов', href: '#portfolio' },
  { label: 'Контакты', href: '#contacts' }
];

const Header = () => {
  return (
    <header className="header">
      <div className="container header__content">
        <div className="logo" aria-label="Прайм Инвест">Прайм Инвест</div>
        <nav className="nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a key={item.href} className="nav__link" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
