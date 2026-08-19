import { useState } from 'react';

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Паролі не збігаються!');
      return;
    }

    alert(`Реєстрація успішна!\nІм'я: ${name}\nEmail: ${email}`);
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: '350px' }}>
        <h2 className="text-center mb-4">Реєстрація</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Ім'я</label>
            <input
              type="text"
              className="form-control"
              placeholder="Введіть ім'я"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Введіть email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Пароль</label>
            <input
              type="password"
              className="form-control"
              placeholder="Введіть пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Підтвердіть пароль</label>
            <input
              type="password"
              className="form-control"
              placeholder="Повторіть пароль"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-success w-100">
            Зареєструватися
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;