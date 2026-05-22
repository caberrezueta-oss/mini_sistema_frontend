import { Card } from 'antd';
import Stats from '../components/Stats';
import { useTasks } from '../context/TaskContext';

const StatsPage = () => {
  const { tasks } = useTasks();
  return (
    <Card title="Estadísticas" style={{ maxWidth: 800, margin: '0 auto' }}>
      <Stats tasks={tasks} />
    </Card>
  );
};

export default StatsPage;