import { Card, Tag } from 'antd';

interface TareaDestacadaProps {
  titulo: string;
  prioridad: 'Alta' | 'Media' | 'Baja';
  completadas: number;
  total: number;
}

const TareaDestacada = ({ titulo, prioridad, completadas, total }: TareaDestacadaProps) => {
  const prioridadColor = prioridad === 'Alta' ? 'red' : prioridad === 'Media' ? 'orange' : 'green';

  return (
    <Card style={{ marginTop: '2rem', background: '#f0f7f0', borderRadius: '16px' }}>
      <h3>🎯 Tarea más urgente</h3>
      <p>
        <strong>{titulo}</strong> <Tag color={prioridadColor}>{prioridad}</Tag>
      </p>
      <p>✅ Completadas hoy: {completadas} de {total}</p>
    </Card>
  );
};

export default TareaDestacada;