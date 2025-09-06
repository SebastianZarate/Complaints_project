import React, { useState, useEffect } from 'react';

const MathCaptcha = ({ onValidate, isValid, resetTrigger, darkTheme = false }) => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operation, setOperation] = useState('+');
  const [userAnswer, setUserAnswer] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Generate new math problem
  const generateNewProblem = () => {
    const operations = ['+', '-', '*'];
    const selectedOp = operations[Math.floor(Math.random() * operations.length)];
    
    let n1, n2, answer;
    
    switch (selectedOp) {
      case '+':
        n1 = Math.floor(Math.random() * 50) + 1;
        n2 = Math.floor(Math.random() * 50) + 1;
        answer = n1 + n2;
        break;
      case '-':
        n1 = Math.floor(Math.random() * 50) + 25; // Ensure positive result
        n2 = Math.floor(Math.random() * 25) + 1;
        answer = n1 - n2;
        break;
      case '*':
        n1 = Math.floor(Math.random() * 12) + 1;
        n2 = Math.floor(Math.random() * 12) + 1;
        answer = n1 * n2;
        break;
      default:
        n1 = 1;
        n2 = 1;
        answer = 2;
    }
    
    setNum1(n1);
    setNum2(n2);
    setOperation(selectedOp);
    setCorrectAnswer(answer);
    setUserAnswer('');
    setAttempts(0);
    
    // Animation effect
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
    
    // Reset validation when new problem is generated
    if (onValidate) {
      onValidate(false);
    }
  };

  // Initialize with first problem
  useEffect(() => {
    generateNewProblem();
  }, []);

  // Reset when resetTrigger changes
  useEffect(() => {
    if (resetTrigger) {
      generateNewProblem();
    }
  }, [resetTrigger]);

  // Validate answer when user types
  useEffect(() => {
    const userAnswerNum = parseInt(userAnswer);
    const isCorrect = !isNaN(userAnswerNum) && userAnswerNum === correctAnswer;
    
    if (onValidate) {
      onValidate(isCorrect);
    }
    
    // Track attempts
    if (userAnswer && !isCorrect && userAnswer.length > 0) {
      if (attempts < 10) { // Prevent infinite counting
        setAttempts(prev => prev + 1);
      }
    }
  }, [userAnswer, correctAnswer, onValidate, attempts]);

  const handleInputChange = (e) => {
    // Only allow numbers and negative sign
    const value = e.target.value.replace(/[^0-9-]/g, '');
    setUserAnswer(value);
  };

  const handleRefresh = () => {
    generateNewProblem();
  };

  const getOperationSymbol = () => {
    switch (operation) {
      case '+': return '➕';
      case '-': return '➖';
      case '*': return '✖️';
      default: return operation;
    }
  };

  const getDifficultyColor = () => {
    const maxResult = Math.max(num1, num2) * (operation === '*' ? 1 : 2);
    if (maxResult <= 20) return '#10b981'; // Easy - Green
    if (maxResult <= 50) return '#f59e0b'; // Medium - Yellow
    return '#ef4444'; // Hard - Red
  };

  return React.createElement('div', { 
    className: `math-captcha ${darkTheme ? 'dark' : ''}`,
    style: {
      background: darkTheme 
        ? 'rgba(15, 20, 25, 0.9)' 
        : 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: `2px solid ${darkTheme ? 'rgba(248, 204, 111, 0.4)' : 'rgba(248, 204, 111, 0.6)'}`,
      borderRadius: '20px',
      padding: '2rem',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      position: 'relative',
      overflow: 'hidden'
    }
  },
    // Background pattern
    React.createElement('div', {
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 0.03,
        background: `
          radial-gradient(circle at 25% 25%, #f8cc6f 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, #f8cc6f 0%, transparent 50%)
        `,
        pointerEvents: 'none'
      }
    }),
    
    React.createElement('div', { className: 'captcha-header', style: { position: 'relative', zIndex: 1 } },
      React.createElement('div', {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.75rem',
          marginBottom: '0.5rem'
        }
      },
        React.createElement('div', {
          style: {
            width: '24px',
            height: '24px',
            background: 'linear-gradient(135deg, #f8cc6f 0%, #e6b85c 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px'
          }
        }, '🔒'),
        React.createElement('label', {
          style: {
            fontSize: '18px',
            fontWeight: '700',
            color: darkTheme ? '#ffffff' : '#0e1621',
            letterSpacing: '0.5px'
          }
        }, 'Verificación de Seguridad')
      ),
      React.createElement('p', {
        style: {
          fontSize: '14px',
          color: darkTheme ? 'rgba(255, 255, 255, 0.7)' : '#6c757d',
          margin: 0,
          textAlign: 'center'
        }
      }, 'Resuelve la operación para continuar')
    ),
    
    React.createElement('div', { 
      className: 'captcha-content',
      style: { position: 'relative', zIndex: 1 }
    },
      // Difficulty indicator
      React.createElement('div', {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1rem'
        }
      },
        React.createElement('div', {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            background: `${getDifficultyColor()}15`,
            border: `1px solid ${getDifficultyColor()}30`,
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600',
            color: getDifficultyColor()
          }
        },
          React.createElement('div', {
            style: {
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: getDifficultyColor()
            }
          }),
          React.createElement('span', null, 
            correctAnswer <= 20 ? 'FÁCIL' : 
            correctAnswer <= 50 ? 'MEDIO' : 'DIFÍCIL'
          )
        )
      ),
      
      React.createElement('div', { 
        className: 'math-problem',
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '1.5rem',
          flexWrap: 'wrap'
        }
      },
        React.createElement('div', {
          className: 'math-equation',
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1rem 1.5rem',
            background: 'linear-gradient(135deg, #f8cc6f 0%, #e6b85c 100%)',
            borderRadius: '16px',
            boxShadow: '0 8px 20px rgba(248, 204, 111, 0.3)',
            transform: isAnimating ? 'scale(1.05)' : 'scale(1)',
            transition: 'all 0.3s ease'
          }
        },
          React.createElement('span', { 
            className: 'math-number',
            style: {
              fontSize: '24px',
              fontWeight: '800',
              color: '#0e1621',
              minWidth: '40px',
              textAlign: 'center'
            }
          }, num1),
          
          React.createElement('span', { 
            className: 'math-operator',
            style: {
              fontSize: '20px',
              fontWeight: '700',
              color: '#0e1621'
            }
          }, getOperationSymbol()),
          
          React.createElement('span', { 
            className: 'math-number',
            style: {
              fontSize: '24px',
              fontWeight: '800',
              color: '#0e1621',
              minWidth: '40px',
              textAlign: 'center'
            }
          }, num2),
          
          React.createElement('span', { 
            className: 'equals',
            style: {
              fontSize: '24px',
              fontWeight: '800',
              color: '#0e1621'
            }
          }, '=')
        ),
        
        React.createElement('div', { className: 'input-refresh-container' },
          React.createElement('div', {
            style: {
              position: 'relative',
              display: 'inline-block'
            }
          },
            React.createElement('input', {
              type: 'text',
              value: userAnswer,
              onChange: handleInputChange,
              placeholder: '?',
              className: `captcha-input ${
                isValid === true ? 'valid' : 
                isValid === false && userAnswer ? 'invalid' : ''
              }`,
              maxLength: 4,
              style: {
                width: '100px',
                height: '60px',
                textAlign: 'center',
                border: `3px solid ${
                  isValid === true ? '#10b981' :
                  isValid === false && userAnswer ? '#ef4444' :
                  'rgba(248, 204, 111, 0.6)'
                }`,
                borderRadius: '12px',
                fontSize: '24px',
                fontWeight: '700',
                background: darkTheme ? '#ffffff' : '#ffffff',
                color: '#0e1621',
                transition: 'all 0.3s ease',
                boxShadow: isValid === true ? 
                  '0 0 20px rgba(16, 185, 129, 0.3)' :
                  isValid === false && userAnswer ?
                  '0 0 20px rgba(239, 68, 68, 0.3)' :
                  '0 4px 12px rgba(248, 204, 111, 0.2)'
              }
            }),
            
            // Success/Error indicators
            isValid === true && React.createElement('div', {
              style: {
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                width: '24px',
                height: '24px',
                background: '#10b981',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                animation: 'bounceIn 0.5s ease'
              }
            }, '✓'),
            
            isValid === false && userAnswer && React.createElement('div', {
              style: {
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                width: '24px',
                height: '24px',
                background: '#ef4444',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                animation: 'shake 0.5s ease'
              }
            }, '✗')
          ),
          
          React.createElement('button', {
            type: 'button',
            onClick: handleRefresh,
            className: 'captcha-refresh-btn',
            title: 'Generar nuevo problema',
            style: {
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              border: 'none',
              borderRadius: '12px',
              width: '60px',
              height: '60px',
              cursor: 'pointer',
              fontSize: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease',
              color: '#ffffff',
              boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
              marginLeft: '1rem'
            },
            onMouseEnter: (e) => {
              e.target.style.transform = 'rotate(180deg) scale(1.1)';
              e.target.style.boxShadow = '0 8px 20px rgba(99, 102, 241, 0.4)';
            },
            onMouseLeave: (e) => {
              e.target.style.transform = 'rotate(0deg) scale(1)';
              e.target.style.boxShadow = '0 4px 12px rgba(99, 102, 241, 0.3)';
            }
          }, '🔄')
        )
      ),
      
      // Progress indicator
      React.createElement('div', {
        style: {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1rem'
        }
      },
        React.createElement('div', {
          style: {
            fontSize: '12px',
            color: darkTheme ? 'rgba(255, 255, 255, 0.6)' : '#6c757d',
            fontWeight: '500'
          }
        }, attempts > 0 ? `Intento ${attempts + 1}` : 'Primer intento'),
        attempts > 0 && React.createElement('div', {
          style: {
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: darkTheme ? 'rgba(255, 255, 255, 0.3)' : '#6c757d'
          }
        }),
        attempts > 0 && React.createElement('div', {
          style: {
            fontSize: '12px',
            color: '#f59e0b',
            fontWeight: '600'
          }
        }, '¡Sigue intentando!')
      )
    ),
    
    // Error message with better styling
    isValid === false && userAnswer && React.createElement('div', { 
      className: 'captcha-error',
      style: {
        marginTop: '1rem',
        padding: '1rem',
        background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
        border: '1px solid #fecaca',
        borderRadius: '12px',
        color: '#dc2626',
        fontSize: '14px',
        fontWeight: '600',
        textAlign: 'center',
        animation: 'slideInUp 0.3s ease',
        position: 'relative',
        overflow: 'hidden'
      }
    },
      React.createElement('div', {
        style: {
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #dc2626, #f87171, #dc2626)',
          animation: 'shimmer 2s ease-in-out infinite'
        }
      }),
      React.createElement('div', {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem'
        }
      },
        React.createElement('span', null, '⚠️'),
        React.createElement('span', null, 'Respuesta incorrecta. ¡Inténtalo de nuevo!')
      )
    ),
    
    // Success message
    isValid === true && React.createElement('div', {
      style: {
        marginTop: '1rem',
        padding: '1rem',
        background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
        border: '1px solid #bbf7d0',
        borderRadius: '12px',
        color: '#16a34a',
        fontSize: '14px',
        fontWeight: '600',
        textAlign: 'center',
        animation: 'bounceIn 0.5s ease'
      }
    },
      React.createElement('div', {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem'
        }
      },
        React.createElement('span', null, '🎉'),
        React.createElement('span', null, '¡Correcto! Verificación completada')
      )
    ),
    
    // CSS Animations
    React.createElement('style', null, `
      @keyframes bounceIn {
        0% {
          opacity: 0;
          transform: scale(0.3);
        }
        50% {
          opacity: 1;
          transform: scale(1.1);
        }
        100% {
          opacity: 1;
          transform: scale(1);
        }
      }
      
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-4px); }
        75% { transform: translateX(4px); }
      }
      
      @keyframes slideInUp {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      
      @media (max-width: 768px) {
        .math-problem {
          flex-direction: column;
          gap: 1rem;
        }
        .input-refresh-container {
          margin-left: 0 !important;
          margin-top: 1rem;
        }
      }
    `)
  );
};

export default MathCaptcha;