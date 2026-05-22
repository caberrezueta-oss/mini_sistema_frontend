import { Modal, Form, Input, Select } from 'antd';
import { useEffect } from 'react';

const EditTaskModal = ({ visible, task, onOk, onCancel }: any) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (task) {
      form.setFieldsValue({
        title: task.title,
        priority: task.priority,
      });
    }
  }, [task, form]);

  const handleOk = () => {
    form.validateFields().then(values => {
      onOk({ ...task, ...values });
      form.resetFields();
    });
  };

  return (
    <Modal
      title="Editar tarea"
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Guardar"
      cancelText="Cancelar"
    >
      <Form form={form} layout="vertical">
        <Form.Item name="title" label="Nombre de la tarea" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="priority" label="Prioridad">
          <Select>
            <Select.Option value="Alta">Alta</Select.Option>
            <Select.Option value="Media">Media</Select.Option>
            <Select.Option value="Baja">Baja</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditTaskModal;