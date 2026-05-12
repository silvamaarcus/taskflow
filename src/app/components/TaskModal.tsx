'use client';

import { BulbOutlined } from '@ant-design/icons';
import { Button, Form, Input, Modal, Select } from 'antd';

import type { TaskFormValues, TaskStatus } from '@/types/task';

const STATUS_OPTIONS: Array<{ label: string; value: TaskStatus }> = [
  { label: 'Pendente', value: 'pendente' },
  { label: 'Em Progresso', value: 'em_progresso' },
  { label: 'Concluída', value: 'concluida' },
];

interface TaskModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (values: TaskFormValues) => void;
}

export default function TaskModal({ open, onClose, onSave }: TaskModalProps) {
  const [form] = Form.useForm<TaskFormValues>();

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      onSave(values);
      form.resetFields();
    } catch {
      // validation failed — keep modal open
    }
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  const descriptionLabel = (
    <span className="flex items-center gap-2">
      Descrição
      <button
        type="button"
        className="flex cursor-pointer items-center gap-1 text-xs text-gray-400 transition-colors hover:text-indigo-500"
      >
        <BulbOutlined />
        Melhorar com IA
      </button>
    </span>
  );

  return (
    <Modal
      title="Nova tarefa"
      open={open}
      onCancel={handleClose}
      width="min(520px, 95vw)"
      footer={
        <Button
          type="primary"
          onClick={handleSave}
          className="w-full sm:w-auto"
        >
          Salvar
        </Button>
      }
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ status: 'pendente' as TaskStatus }}
        className="mt-4"
      >
        <Form.Item
          label="Título"
          name="title"
          rules={[{ required: true, message: 'Informe o título da tarefa' }]}
        >
          <Input placeholder="Título da tarefa" />
        </Form.Item>

        <Form.Item label={descriptionLabel} name="description">
          <Input.TextArea
            placeholder="Descreva a tarefa... (use IA para melhorar)"
            rows={4}
          />
        </Form.Item>

        <Form.Item label="Status" name="status">
          <Select options={STATUS_OPTIONS} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
