import { useState } from 'react';

const Contacts = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Feedback submitted:', form);
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contacts" className="section section--muted">
      <div className="container contacts">
        <div className="contacts__info">
          <p className="overline">Контакты</p>
          <h2>Свяжитесь с Прайм Инвест</h2>
          <p className="lead">
            Расскажите о своих инвестиционных планах — мы предложим решения под ваши цели.
          </p>
          <ul className="contact-list">
            <li><strong>Телефон:</strong> <a href="tel:+74951234567">+7 (495) 123-45-67</a></li>
            <li><strong>Email:</strong> <a href="mailto:hello@prime-invest.ru">hello@prime-invest.ru</a></li>
            <li><strong>Адрес:</strong> Москва, Пресненская набережная, 12</li>
          </ul>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Имя
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ваше имя"
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
            />
          </label>
          <label>
            Сообщение
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Кратко опишите задачу"
              required
              rows="4"
            />
          </label>
          <button type="submit" className="button">Отправить</button>
          {submitted && <p className="form-success">Спасибо! Мы свяжемся с вами в ближайшее время.</p>}
        </form>
      </div>
    </section>
  );
};

export default Contacts;
