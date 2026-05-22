import { useState } from 'react';
import { Card, Input, Select, Space, Typography } from 'antd';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import EditTaskModal from '../components/EditTaskModal';
import { useTasks } from '../context/TaskContext';

const { Text } = Typography;

const Tasks = () => {
  const { tasks, addTask, toggleComplete, deleteTask, editTask } = useTasks();
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todas');
  const [editando, setEditando] = useState<any>(null);

  const tareasFiltradas = tasks.filter(tarea => {
    if (busqueda && !tarea.title.toLowerCase().includes(busqueda.toLowerCase())) return false;
    if (filtroEstado === 'completadas' && !tarea.completed) return false;
    if (filtroEstado === 'pendientes' && tarea.completed) return false;
    return true;
  });

  const handleEdit = (task: any) => setEditando(task);
  const handleEditOk = (updated: any) => {
    editTask(updated);
    setEditando(null);
  };

  return (
    <Card title="Mis Tareas" style={{ maxWidth: 900, margin: '0 auto' }}>
      <TaskForm onAddTask={addTask} />

      {/* Buscador y filtro */}
      <Space style={{ marginBottom: 16, marginTop: 16 }} wrap>
        <Input
          placeholder="Buscar tarea..."
          onChange={(e) => setBusqueda(e.target.value)}
          allowClear
          style={{ width: 200 }}
        />
        <Select value={filtroEstado} onChange={setFiltroEstado} style={{ width: 150 }}>
          <Select.Option value="todas">Todas</Select.Option>
          <Select.Option value="completadas">Completadas</Select.Option>
          <Select.Option value="pendientes">Pendientes</Select.Option>
        </Select>
      </Space>

      {/* Contador en tiempo real */}
      <Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>
        Mostrando {tareasFiltradas.length} de {tasks.length} tareas
      </Text>

      <TaskList
        tasks={tareasFiltradas}
        onToggleComplete={toggleComplete}
        onDeleteTask={deleteTask}
        onEditTask={handleEdit}
      />

      <EditTaskModal
        visible={!!editando}
        task={editando}
        onOk={handleEditOk}
        onCancel={() => setEditando(null)}
      />
    </Card>
  );
};

export default Tasks;