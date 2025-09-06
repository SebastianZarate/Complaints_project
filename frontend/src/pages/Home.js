import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('es-CO', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('es-CO', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const quickActions = [
    {
      title: 'Consultar Quejas',
      description: 'Busca y consulta quejas existentes por entidad',
      path: '/consultar',
      icon: '🔍',
      color: '#4f46e5'
    },
    {
      title: 'Escribir Queja',
      description: 'Registra una nueva queja ciudadana',
      path: '/escribir',
      icon: '✍️',
      color: '#059669'
    },
    {
      title: 'Ver Reportes',
      description: 'Consulta estadísticas y reportes generales',
      path: '/reportes',
      icon: '📊',
      color: '#dc2626'
    }
  ];

  const handleQuickAction = (path) => {
    navigate(path);
  };

  return React.createElement('div', { 
    className: 'page-container',
    style: { minHeight: '100vh', justifyContent: 'flex-start', paddingTop: '2rem' }
  },
    // Hero Section
    React.createElement('div', { 
      className: 'home-hero',
      style: {
        textAlign: 'center',
        marginBottom: '3rem',
        animation: 'fadeInUp 0.8s ease-out'
      }
    },
      React.createElement('div', {
        style: {
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          padding: '2rem',
          border: '1px solid rgba(248, 204, 111, 0.3)',
          marginBottom: '2rem'
        }
      },
        React.createElement('h1', {
          style: {
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #ffffff 0%, #f8cc6f 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '1rem',
            letterSpacing: '-0.02em'
          }
        }, 'Bienvenido al Sistema de Quejas'),
        
        React.createElement('p', {
          style: {
            fontSize: '1.2rem',
            color: 'rgba(255, 255, 255, 0.9)',
            marginBottom: '1.5rem',
            lineHeight: '1.6',
            maxWidth: '600px',
            margin: '0 auto 1.5rem'
          }
        }, 'Departamento de Boyacá - Portal ciudadano para gestión de quejas y reclamos'),
        
        React.createElement('div', {
          style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.9rem',
            color: 'rgba(255, 255, 255, 0.7)'
          }
        },
          React.createElement('div', {
            style: { fontWeight: '600', fontSize: '1.1rem' }
          }, formatTime(currentTime)),
          React.createElement('div', {
            style: { textTransform: 'capitalize' }
          }, formatDate(currentTime))
        )
      )
    ),

    // Main Image Section
    React.createElement('div', { 
      className: 'home-container',
      style: {
        marginBottom: '3rem',
        animation: imageLoaded ? 'zoomIn 0.6s ease-out 0.3s both' : 'none'
      }
    },
      React.createElement('div', { 
        className: 'home-wallpaper',
        style: { position: 'relative' }
      },
        React.createElement('img', { 
          src: '/resources/wallpaper.png',
          alt: 'Logo Sistema de Quejas Boyacá',
          className: 'home-wallpaper-img',
          onLoad: () => setImageLoaded(true),
          style: {
            maxWidth: '100%',
            maxHeight: '50vh',
            height: 'auto',
            objectFit: 'contain',
            filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3))',
            transition: 'all 0.6s ease'
          }
        }),
        
        // Floating particles effect
        React.createElement('div', {
          style: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            pointerEvents: 'none',
            overflow: 'hidden'
          }
        },
          ...Array.from({ length: 6 }, (_, i) => 
            React.createElement('div', {
              key: i,
              style: {
                position: 'absolute',
                width: '4px',
                height: '4px',
                background: '#f8cc6f',
                borderRadius: '50%',
                opacity: '0.6',
                animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`
              }
            })
          )
        )
      )
    ),

    // Quick Actions Section
    React.createElement('div', {
      style: {
        width: '100%',
        maxWidth: '900px',
        animation: 'slideInUp 0.8s ease-out 0.6s both'
      }
    },
      React.createElement('h2', {
        style: {
          fontSize: '2rem',
          fontWeight: '700',
          color: '#ffffff',
          textAlign: 'center',
          marginBottom: '2rem',
          letterSpacing: '-0.01em'
        }
      }, 'Acciones Rápidas'),
      
      React.createElement('div', {
        style: {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          padding: '0 1rem'
        }
      },
        quickActions.map((action, index) =>
          React.createElement('div', {
            key: action.path,
            onClick: () => handleQuickAction(action.path),
            style: {
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '2rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              border: '1px solid rgba(248, 204, 111, 0.2)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
              position: 'relative',
              overflow: 'hidden',
              animation: `fadeInUp 0.6s ease-out ${0.8 + index * 0.1}s both`
            },
            onMouseEnter: (e) => {
              e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            },
            onMouseLeave: (e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            }
          },
            // Gradient overlay
            React.createElement('div', {
              style: {
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: `linear-gradient(135deg, ${action.color} 0%, ${action.color}88 100%)`
              }
            }),
            
            React.createElement('div', {
              style: {
                fontSize: '3rem',
                marginBottom: '1rem',
                display: 'block'
              }
            }, action.icon),
            
            React.createElement('h3', {
              style: {
                fontSize: '1.5rem',
                fontWeight: '700',
                color: '#0e1621',
                marginBottom: '0.5rem',
                letterSpacing: '-0.01em'
              }
            }, action.title),
            
            React.createElement('p', {
              style: {
                color: '#6c757d',
                lineHeight: '1.5',
                fontSize: '1rem'
              }
            }, action.description),
            
            React.createElement('div', {
              style: {
                marginTop: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                color: action.color,
                fontWeight: '600',
                fontSize: '0.9rem'
              }
            },
              React.createElement('span', null, 'Acceder'),
              React.createElement('span', {
                style: {
                  marginLeft: '0.5rem',
                  transition: 'transform 0.3s ease'
                }
              }, '→')
            )
          )
        )
      )
    ),

    // Footer Section
    React.createElement('div', {
      style: {
        marginTop: '4rem',
        padding: '2rem',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '1px solid rgba(248, 204, 111, 0.2)',
        textAlign: 'center',
        maxWidth: '600px',
        animation: 'fadeIn 1s ease-out 1.2s both'
      }
    },
      React.createElement('h3', {
        style: {
          color: '#ffffff',
          marginBottom: '1rem',
          fontSize: '1.2rem',
          fontWeight: '600'
        }
      }, 'Sistema de Gestión Ciudadana'),
      
      React.createElement('p', {
        style: {
          color: 'rgba(255, 255, 255, 0.7)',
          lineHeight: '1.6',
          fontSize: '0.95rem'
        }
      }, 'Plataforma digital para la gestión transparente y eficiente de quejas ciudadanas en el departamento de Boyacá. Tu voz es importante para nosotros.'),
      
      React.createElement('div', {
        style: {
          marginTop: '1.5rem',
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap'
        }
      },
        React.createElement('div', {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.9rem'
          }
        },
          React.createElement('span', null, '🏛️'),
          React.createElement('span', null, 'Gobierno Transparente')
        ),
        React.createElement('div', {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.9rem'
          }
        },
          React.createElement('span', null, '⚡'),
          React.createElement('span', null, 'Respuesta Rápida')
        ),
        React.createElement('div', {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.9rem'
          }
        },
          React.createElement('span', null, '🛡️'),
          React.createElement('span', null, 'Datos Seguros')
        )
      )
    ),

    // CSS Animations
    React.createElement('style', null, `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes zoomIn {
        from {
          opacity: 0;
          transform: scale(0.8);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
      
      @keyframes slideInUp {
        from {
          opacity: 0;
          transform: translateY(50px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      
      @keyframes float {
        0%, 100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-10px);
        }
      }
      
      @media (max-width: 768px) {
        .home-hero h1 {
          font-size: 2rem !important;
        }
        .home-hero p {
          font-size: 1rem !important;
        }
      }
    `)
  );
};

export default Home;