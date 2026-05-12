'use client';

import { BulbOutlined } from '@ant-design/icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { App, Button, Form, Input, Modal } from 'antd';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { betterDescription } from '@/lib/services';
import type { TaskFormValues } from '@/types/task';

const taskSchema = z.object({
  title: z.string().min(1, 'Informe o título da tarefa'),
  description: z.string().optional(),
});

interface TaskModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (_values: TaskFormValues) => void;
  initialValues?: { title: string; description?: string };
}

export default function TaskModal({
  open,
  onClose,
  onSave,
  initialValues,
}: TaskModalProps) {
  const { message } = App.useApp();

  const {
    control,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof taskSchema>>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: '', description: '' },
  });

  useEffect(() => {
    if (open) {
      reset(initialValues ?? { title: '', description: '' });
    }
  }, [open, initialValues, reset]);

  const { mutate: betterAction, isPending } = useMutation({
    mutationFn: betterDescription,
    onSuccess: (output) => {
      onSave({ title: getValues('title'), description: output });
      reset();
      message.success('Tarefa melhorada e salva!');
    },
  });

  const handleImproveAndSave = handleSubmit((values) => {
    const text = values.description || values.title;
    betterAction(text);
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      title="Nova tarefa"
      open={open}
      onCancel={handleClose}
      width="min(520px, 95vw)"
      footer={
        <Button
          type="primary"
          loading={isPending}
          icon={<BulbOutlined />}
          onClick={handleImproveAndSave}
          className="w-full sm:w-auto"
        >
          {isPending ? 'Melhorando...' : 'Melhorar com IA'}
        </Button>
      }
    >
      <Form layout="vertical" className="mt-4">
        <Form.Item
          label="Título"
          validateStatus={errors.title ? 'error' : ''}
          help={errors.title?.message}
        >
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Título da tarefa" />
            )}
          />
        </Form.Item>

        <Form.Item label="Descrição">
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <Input.TextArea
                {...field}
                placeholder="Descreva a tarefa... (use IA para melhorar)"
                rows={4}
              />
            )}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
