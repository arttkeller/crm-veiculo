import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          CRM Concessionária
        </Link>
        
        <ul className="navbar-menu">
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/clientes">Clientes</Link></li>
          <li><Link to="/veiculos">Veículos</Link></li>
          <li><Link to="/vendas">Vendas</Link></li>
          <li><Link to="/testdrives">Test Drives</Link></li>
        </ul>

        <div className="navbar-user">
          <span>{usuario?.nome}</span>
          <button onClick={handleLogout} className="btn btn-danger">
            Sair
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
