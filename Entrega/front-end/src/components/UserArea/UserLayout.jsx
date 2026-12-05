import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Lock, LogOut } from 'lucide-react';
import './UserLayout.css';

const UserLayout = () => {
  const location = useLocation();

  const menuItems = [
    {
      path: '/dashboard',
      icon: <LayoutDashboard size={20} />,
      label: 'Dashboard'
    },
    {
      path: '/meus-cursos',
      icon: <BookOpen size={20} />,
      label: 'Meus cursos'
    },
    {
      path: '/alterar-senha',
      icon: <Lock size={20} />,
      label: 'Alterar senha'
    },
    {
      path: '/login',
      icon: <LogOut size={20} />,
      label: 'Sair'
    }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="user-area">
      {/* Sidebar */}
      <aside className="user-sidebar">
        <div className="sidebar-content">
          <div className="sidebar-logo">
            <Link to="/">
              <h1>UPSHIFT</h1>
            </Link>
          </div>

          <nav className="sidebar-nav">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="user-main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default UserLayout;

