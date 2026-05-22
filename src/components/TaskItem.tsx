import { List, Tag, Button, Space, Typography } from 'antd';
import { VscCheck, VscDebugReverseContinue, VscEdit, VscTrash } from 'react-icons/vsc';
import { motion } from 'framer-motion';

const { Text } = Typography;

const TaskItem = ({ task, onToggleComplete, onDeleteTask, onEditTask }: any) => {
  let colorPrioridad = 'green';
  if (task.priority === 'Alta') colorPrioridad = 'red';
  if (task.priority === 'Media') colorPrioridad = 'orange';

  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.2 }}
      style={{ listStyle: 'none', marginBottom: '8px' }}
    >
      <List.Item
        actions={[
          <Button
            key="toggle"
            type="link"
            icon={task.completed ? <VscDebugReverseContinue /> : <VscCheck />}
            onClick={() => onToggleComplete(task.id)}
          >
            {task.completed ? 'Rehacer' : 'Completar'}
          </Button>,
          <Button
            key="edit"
            type="link"
            icon={<VscEdit />}
            onClick={() => onEditTask(task)}
          >
            Editar
          </Button>,
          <Button
            key="delete"
            type="link"
            danger
            icon={<VscTrash />}
            onClick={() => onDeleteTask(task.id)}
          >
            Eliminar
          </Button>,
        ]}
      >
        <Space>
          <Text delete={task.completed} style={{ fontSize: 16 }}>
            {task.title}
          </Text>
          <Tag color={colorPrioridad}>{task.priority}</Tag>
          {task.completed && <Tag color="green">✔ Hecho</Tag>}
        </Space>
      </List.Item>
    </motion.li>
  );
};

export default TaskItem;