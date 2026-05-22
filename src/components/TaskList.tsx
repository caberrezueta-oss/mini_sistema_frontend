import { List, Empty } from 'antd';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggleComplete, onDeleteTask, onEditTask }: any) => {
  if (tasks.length === 0) return <Empty description="No hay tareas. ¡Agrega una!" />;
  return (
    <List
      bordered
      dataSource={tasks}
      renderItem={(tarea) => (
        <TaskItem
          task={tarea}
          onToggleComplete={onToggleComplete}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
        />
      )}
    />
  );
};

export default TaskList;