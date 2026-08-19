import { useState } from 'react';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';

function App() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div>
      <div className="text-center mt-3">
        <button
          className="btn btn-outline-secondary me-2"
          onClick={() => setShowLogin(true)}
        >
          Вхід
        </button>
        <button
          className="btn btn-outline-secondary"
          onClick={() => setShowLogin(false)}
        >
          Реєстрація
        </button>
      </div>

      {showLogin ? <LoginPage /> : <RegisterPage />}
    </div>
  );
}

export default App;