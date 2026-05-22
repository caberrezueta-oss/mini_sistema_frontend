import { useState } from 'react';
import { Row, Col, Typography, Button, Space, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { VscChecklist } from 'react-icons/vsc';
import { useTasks } from '../context/TaskContext';

const { Title } = Typography;

const Home = () => {
  const navigate = useNavigate();
  const { tasks } = useTasks();
  const [clicks, setClicks] = useState(0);

  const handleTitleClick = () => {
    const nuevo = clicks + 1;
    setClicks(nuevo);
    if (nuevo === 5) {
      message.error('5 clics. Ya sé dónde vivís... cabum cabum (es broma, no me demandes)');
      setClicks(0);
    }
  };

  // Lógica para la tarea destacada (la pendiente con mayor prioridad)
  const tareasPendientes = tasks.filter(t => !t.completed);
  const tareaDestacada = tareasPendientes.sort((a, b) => {
    const peso = { Alta: 3, Media: 2, Baja: 1 };
    return peso[b.priority] - peso[a.priority];
  })[0];

  return (
    <Row align="middle" justify="center" style={{ minHeight: '70vh' }}>
      <Col xs={24} md={16} lg={12}>
        <div
          style={{
            backgroundColor: '#f4ede4',
            borderRadius: '24px',
            padding: '3rem 2rem',
            textAlign: 'center',
            boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
          }}
        >
          <Title
            level={1}
            onClick={handleTitleClick}
            style={{
              cursor: 'pointer',
              color: '#2c2a24',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
            }}
          >
            <VscChecklist size={48} />
            Mi Lista de Tareas
          </Title>
          <Space size="middle">
            <Button
              type="primary"
              onClick={() => navigate('/tasks')}
              style={{
                backgroundColor: '#5f7b5c',
                borderColor: '#5f7b5c',
                color: '#fff',
                borderRadius: '40px',
                padding: '0 24px',
              }}
            >
              Ir a Tareas
            </Button>
            <Button
              onClick={() => navigate('/stats')}
              style={{
                borderColor: '#2c2a24',
                color: '#2c2a24',
                borderRadius: '40px',
                padding: '0 24px',
                backgroundColor: 'transparent',
              }}
            >
              Ver Estadísticas
            </Button>
          </Space>

          {/* Tarjeta destacada */}
          {tareaDestacada ? (
            <div
              style={{
                marginTop: '2rem',
                padding: '1rem',
                background: '#e9f5e9',
                borderRadius: '12px',
              }}
            >
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <VscChecklist size={24} /> Tarea urgente
              </h3>
              <p>
                <strong>{tareaDestacada.title}</strong> - Prioridad {tareaDestacada.priority}
              </p>
              <p>✅ Tareas completadas hoy: {tasks.filter(t => t.completed).length}</p>
            </div>
          ) : (
            <div
              style={{
                marginTop: '2rem',
                padding: '1rem',
                background: '#f0f0f0',
                borderRadius: '12px',
              }}
            >
              <p>🎉 No hay tareas pendientes. ¡Descansa!</p>
            </div>
          )}
        </div>
      </Col>
    </Row>
  );
};

export default Home;