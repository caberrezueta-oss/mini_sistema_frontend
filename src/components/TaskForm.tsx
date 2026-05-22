import { useState } from 'react';
import { Form, Input, Select, Button } from 'antd';

const { Option } = Select;

interface TaskFormProps {
  onAddTask: (task: any) => void;
}

const TaskForm = ({ onAddTask }: TaskFormProps) => {
  const [nombreTarea, setNombreTarea] = useState('');
  const [nivelPrioridad, setNivelPrioridad] = useState('Media');
  const [error, setError] = useState('');

  const enviarFormulario = () => {
    if (nombreTarea.trim() === '') {
      setError('El nombre de la tarea no puede estar vacío');
      return;
    }
    setError('');
    const tareaNueva = {
      id: Date.now(),
      title: nombreTarea,
      priority: nivelPrioridad,
      completed: false,
    };
    onAddTask(tareaNueva);
    setNombreTarea('');
    setNivelPrioridad('Media');
  };

  return (
    <Form layout="inline" onFinish={enviarFormulario} style={{ marginBottom: 24 }}>
      <Form.Item label="Tarea" rules={[{ required: true }]}>
        <Input
          value={nombreTarea}
          onChange={(e) => {
            setNombreTarea(e.target.value);
            if (error) setError('');
          }}
          placeholder="Ej: Hacer la tarea de React"
          style={{ width: 250 }}
        />
      </Form.Item>
      <Form.Item label="Prioridad">
        <Select value={nivelPrioridad} onChange={(val) => setNivelPrioridad(val)} style={{ width: 100 }}>
          <Option value="Alta">Alta</Option>
          <Option value="Media">Media</Option>
          <Option value="Baja">Baja</Option>
        </Select>
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit">
          Agregar tarea
        </Button>
      </Form.Item>
      {error && (
        <div style={{ color: 'red', marginLeft: '1rem', fontSize: '0.8rem' }}>
          {error}
        </div>
      )}
    </Form>
  );
};

export default TaskForm;