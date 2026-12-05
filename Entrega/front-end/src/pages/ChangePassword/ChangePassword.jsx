import React from 'react';
import './ChangePassword.css';

const ChangePassword = () => {
  return (
    <div className="change-password-page">
      <div className="password-container">
        <div className="page-header">
          <h1 className="page-title">Alterar Senha</h1>
          <p className="page-subtitle">Atualize sua senha para manter sua conta segura</p>
        </div>

        <div className="password-form-container">
          <form className="password-form">
            <div className="form-group">
              <label htmlFor="current-password">Senha Atual</label>
              <input
                type="password"
                id="current-password"
                className="form-input"
                placeholder="Digite sua senha atual"
              />
            </div>

            <div className="form-group">
              <label htmlFor="new-password">Nova Senha</label>
              <input
                type="password"
                id="new-password"
                className="form-input"
                placeholder="Digite sua nova senha"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirm-password">Confirmar Nova Senha</label>
              <input
                type="password"
                id="confirm-password"
                className="form-input"
                placeholder="Confirme sua nova senha"
              />
            </div>

            <button type="submit" className="submit-btn">
              Alterar Senha
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;

