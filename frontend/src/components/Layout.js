import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(window.innerWidth > 1024);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const menuItems = [
    { 
      path: '/consultar', 
      label: 'Consultar quejas', 
      key: 'consultar',
      icon: '/resources/Icon search.png',
      description: 'Busca quejas por entidad'
    },
    { 
      path: '/escribir', 
      label: 'Escribir queja', 
      key: 'escribir',
      icon: '/resources/Icon write.png',
      description: 'Registra una nueva queja'
    },
    { 
      path: '/reportes', 
      label: 'Generar reporte', 
      key: 'reportes',
      icon: '/resources/Icon check.png',
      description: 'Ve estadísticas y reportes'
    }
  ];

  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      const tablet = window.innerWidth <= 1024;
      setIsMobile(mobile);
      
      // Auto-close menu on mobile, auto-open on desktop
      if (mobile) {
        setIsMenuOpen(false);
      } else if (!tablet) {
        setIsMenuOpen(true);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial check

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close menu when navigating on mobile
  useEffect(() => {
    if (isMobile && isMenuOpen) {
      setIsMenuOpen(false);
    }
  }, [location.pathname, isMobile]);

  const isActive = (path) => {
    if (path === '/consultar' && location.pathname.startsWith('/quejas/')) {
      return true;
    }
    return location.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleHomeNavigation = () => {
    navigate('/');
  };

  return React.createElement('div', { className: 'app' },
    // Header with enhanced design
    React.createElement('header', { className: 'app-header' },
      React.createElement('button', { 
        className: 'menu-toggle',
        onClick: toggleMenu,
        'aria-label': isMenuOpen ? 'Cerrar menú' : 'Abrir menú'
      },
        React.createElement('div', { className: 'hamburger-icon' },
          React.createElement('span', { 
            className: `hamburger-line ${isMenuOpen ? 'open' : ''}` 
          }),
          React.createElement('span', { 
            className: `hamburger-line ${isMenuOpen ? 'open' : ''}` 
          }),
          React.createElement('span', { 
            className: `hamburger-line ${isMenuOpen ? 'open' : ''}` 
          })
        ),
        React.createElement('span', { className: 'menu-text' }, 'Menú')
      ),
      
      React.createElement('h1', { 
        className: 'header-title',
        onClick: handleHomeNavigation,
        style: { cursor: 'pointer' }
      },
        'Sistema de Quejas - Boyacá'
      )
    ),

    // Overlay for mobile menu
    isMobile && isMenuOpen && React.createElement('div', {
      className: 'menu-overlay',
      onClick: toggleMenu,
      style: {
        position: 'fixed',
        top: '80px',
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        zIndex: 998,
        backdropFilter: 'blur(4px)'
      }
    }),

    // Enhanced Sidebar Menu
    React.createElement('div', { 
      className: `sidebar ${isMenuOpen ? 'sidebar-open' : 'sidebar-closed'}`,
      role: 'navigation',
      'aria-label': 'Menú principal'
    },
      React.createElement('nav', { className: 'nav-menu' },
        React.createElement('div', { 
          className: 'nav-header',
          style: {
            padding: '0 24px 16px 24px',
            borderBottom: '1px solid rgba(248, 204, 111, 0.2)',
            marginBottom: '16px'
          }
        },
          React.createElement('h3', {
            style: {
              fontSize: '14px',
              fontWeight: '600',
              color: '#6c757d',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              margin: 0
            }
          }, 'Navegación')
        ),
        
        menuItems.map((item) =>
          React.createElement('div', {
            key: item.key,
            className: `nav-item ${isActive(item.path) ? 'active' : ''}`,
            onClick: () => handleNavigation(item.path),
            role: 'button',
            tabIndex: 0,
            'aria-label': item.description,
            onKeyPress: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleNavigation(item.path);
              }
            }
          }, 
            React.createElement('div', { className: 'nav-item-content' },
              React.createElement('img', {
                src: item.icon,
                alt: '',
                className: 'nav-icon',
                loading: 'lazy'
              }),
              React.createElement('div', { className: 'nav-text' },
                React.createElement('span', { className: 'nav-label' }, item.label),
                React.createElement('span', { 
                  className: 'nav-description',
                  style: {
                    fontSize: '12px',
                    color: isActive(item.path) ? 'rgba(255, 255, 255, 0.8)' : '#6c757d',
                    fontWeight: '400',
                    marginTop: '2px',
                    display: 'block'
                  }
                }, item.description)
              )
            ),
            isActive(item.path) && React.createElement('div', {
              className: 'nav-indicator',
              style: {
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '4px',
                height: '20px',
                background: '#ffffff',
                borderRadius: '2px'
              }
            })
          )
        ),
        
        // Footer del sidebar
        React.createElement('div', {
          className: 'nav-footer',
          style: {
            position: 'absolute',
            bottom: '24px',
            left: '24px',
            right: '24px',
            padding: '16px',
            background: 'rgba(248, 204, 111, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(248, 204, 111, 0.2)'
          }
        },
          React.createElement('div', {
            style: {
              fontSize: '12px',
              color: '#6c757d',
              textAlign: 'center',
              lineHeight: '1.4'
            }
          },
            React.createElement('div', {
              style: { fontWeight: '600', marginBottom: '4px' }
            }, 'Gobierno de Boyacá'),
            React.createElement('div', null, 'Sistema de Quejas Ciudadanas'),
            React.createElement('div', {
              style: { marginTop: '8px', fontSize: '11px', opacity: 0.8 }
            }, 'v1.0.0')
          )
        )
      )
    ),
    
    // Main content with enhanced layout
    React.createElement('main', { 
      className: `main-content ${isMenuOpen && !isMobile ? 'content-shifted' : ''}`,
      role: 'main'
    },
      children
    )
  );
};

export default Layout;