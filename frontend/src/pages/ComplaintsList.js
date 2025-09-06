import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Dropdown from '../components/Dropdown';

const ComplaintsList = () => {
  const { entidadId } = useParams();
  const [complaints, setComplaints] = useState([]);
  const [entityName, setEntityName] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      try {
        // Fetch entity name first
        const entitiesResponse = await fetch(`${process.env.REACT_APP_API_URL}/api/entidades`);
        const entitiesData = await entitiesResponse.json();
        
        let foundEntityName = '';
        if (entitiesData.success) {
          const entity = entitiesData.data.find(e => e.id == entidadId);
          foundEntityName = entity ? entity.nombre : '';
        }
        
        // If API fails, use fallback data
        if (!foundEntityName) {
          const fallbackEntities = [
            { id: 1, nombre: 'CORPOBOYACA' },
            { id: 2, nombre: 'Lotería de Boyacá' },
            { id: 3, nombre: 'EBSA' },
            { id: 4, nombre: 'ITBOY' },
            { id: 5, nombre: 'INDEPORTES' }
          ];
          const fallbackEntity = fallbackEntities.find(e => e.id == entidadId);
          foundEntityName = fallbackEntity ? fallbackEntity.nombre : `Entidad #${entidadId}`;
        }
        
        setEntityName(foundEntityName);

        // Fetch complaints for the specific entity
        const complaintsResponse = await fetch(`${process.env.REACT_APP_API_URL}/api/quejas/entidad/${entidadId}`);
        const complaintsData = await complaintsResponse.json();
        
        if (complaintsData.success) {
          setComplaints(complaintsData.data);
        } else {
          setComplaints([]);
        }
        
      } catch (error) {
        console.error('Error fetching data:', error);
        // Set fallback entity name
        const fallbackEntities = [
          { id: 1, nombre: 'CORPOBOYACA' },
          { id: 2, nombre: 'Lotería de Boyacá' },
          { id: 3, nombre: 'EBSA' },
          { id: 4, nombre: 'ITBOY' },
          { id: 5, nombre: 'INDEPORTES' }
        ];
        const fallbackEntity = fallbackEntities.find(e => e.id == entidadId);
        setEntityName(fallbackEntity ? fallbackEntity.nombre : `Entidad #${entidadId}`);
        setComplaints([]);
      } finally {
        setIsLoading(false);
      }
    };

    if (entidadId) {
      fetchData();
    }
  }, [entidadId]);

  if (isLoading) {
    return React.createElement('div', { className: 'page-container' },
      React.createElement('div', {
        style: {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '200px',
          color: '#ffffff'
        }
      },
        React.createElement('div', {
          style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }
        },
          React.createElement('div', {
            style: {
              width: '40px',
              height: '40px',
              border: '4px solid rgba(248, 204, 111, 0.3)',
              borderTop: '4px solid #f8cc6f',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }
          }),
          React.createElement('span', null, 'Cargando datos...')
        )
      ),
      React.createElement('style', null, `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `)
    );
  }

  return React.createElement('div', { className: 'page-container' },
    React.createElement('h1', { className: 'page-title' },
      'Listado de quejas'
    ),
    
    React.createElement('div', { className: 'form-container' },
      React.createElement('div', { className: 'form-group' },
        React.createElement('label', { className: 'form-label' },
          'Entidad seleccionada:'
        ),
        React.createElement(Dropdown, {
          options: [{ id: entidadId, nombre: entityName }],
          selectedOption: { id: entidadId, nombre: entityName },
          onSelect: () => {},
          placeholder: entityName,
          displayKey: 'nombre',
          disabled: true
        })
      )
    ),
    
    React.createElement('div', { className: 'complaints-list' },
      React.createElement('div', {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem',
          paddingBottom: '1rem',
          borderBottom: '2px solid rgba(248, 204, 111, 0.3)'
        }
      },
        React.createElement('h2', {
          style: {
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#0e1621',
            margin: 0
          }
        }, `Quejas de ${entityName}`),
        React.createElement('div', {
          style: {
            background: 'linear-gradient(135deg, #f8cc6f 0%, #e6b85c 100%)',
            color: '#0e1621',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            fontSize: '0.9rem',
            fontWeight: '600'
          }
        }, `${complaints.length} queja${complaints.length !== 1 ? 's' : ''}`)
      ),
      
      complaints.length > 0 ? 
        complaints.map((complaint, index) =>
          React.createElement('div', { 
            key: complaint.id || index, 
            className: 'complaint-item',
            style: {
              background: index % 2 === 0 ? 'rgba(248, 204, 111, 0.05)' : 'transparent',
              borderLeft: '4px solid #f8cc6f',
              marginBottom: '1rem',
              borderRadius: '8px'
            }
          },
            React.createElement('div', { 
              className: 'complaint-title',
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }
            },
              React.createElement('span', null, `Queja #${index + 1}`),
              React.createElement('span', {
                style: {
                  fontSize: '0.8rem',
                  color: '#6c757d',
                  background: 'rgba(108, 117, 125, 0.1)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '12px'
                }
              }, complaint.fecha ? new Date(complaint.fecha).toLocaleDateString('es-CO') : 'Fecha no disponible')
            ),
            React.createElement('div', { className: 'complaint-description' },
              complaint.descripcion || 'Descripción no disponible.'
            )
          )
        ) :
        React.createElement('div', { 
          className: 'complaint-item',
          style: {
            textAlign: 'center',
            padding: '2rem',
            background: 'rgba(248, 204, 111, 0.1)',
            borderRadius: '12px',
            border: '2px dashed rgba(248, 204, 111, 0.3)'
          }
        },
          React.createElement('div', {
            style: {
              fontSize: '3rem',
              marginBottom: '1rem'
            }
          }, '📝'),
          React.createElement('div', { 
            className: 'complaint-title',
            style: { marginBottom: '0.5rem' }
          },
            'No hay quejas registradas'
          ),
          React.createElement('div', { className: 'complaint-description' },
            `No se encontraron quejas para ${entityName}. Sé el primero en registrar una queja.`
          )
        )
    )
  );
};

export default ComplaintsList;