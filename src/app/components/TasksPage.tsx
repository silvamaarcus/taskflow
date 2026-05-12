'use client';

import { CopyOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { App, Button, Card, Empty, Typography } from 'antd';
import { useState } from 'react';

import type { Task, TaskFormValues } from '@/types/task';

import TaskModal from './TaskModal';

export default function TasksPage() {
  const { message } = App.useApp();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleSave = (values: TaskFormValues) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id
            ? {
                ...t,
                title: values.title,
                description: values.description ?? '',
              }
            : t,
        ),
      );
    } else {
      setTasks((prev) => [
        {
          id: crypto.randomUUID(),
          title: values.title,
          description: values.description ?? '',
          createdAt: new Date(),
        },
        ...prev,
      ]);
    }
    setModalOpen(false);
    setEditingTask(null);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleCopy = async (task: Task) => {
    const text = [task.title, task.description].filter(Boolean).join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      message.success('Copiado para a área de transferência!');
    } catch {
      message.error('Não foi possível copiar.');
    }
  };

  const handleClose = () => {
    setModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-neutral-950 p-4 sm:p-6 md:p-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-white sm:text-2xl">
            Tarefas
          </h1>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setModalOpen(true)}
            className="bg-indigo-500 hover:bg-indigo-600"
          >
            <span className="hidden sm:inline">Nova Tarefa</span>
          </Button>
        </div>

        {tasks.length === 0 ? (
          <div className="rounded-xl bg-neutral-900 p-12 text-center text-white! shadow-sm">
            <Empty
              description={
                <Typography.Text className="text-white!">
                  Nenhuma tarefa ainda
                </Typography.Text>
              }
            />
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {tasks.map((task) => (
              <Card
                key={task.id}
                className="shadow-sm"
                actions={[
                  <Button
                    key="copy"
                    type="text"
                    icon={<CopyOutlined />}
                    onClick={() => handleCopy(task)}
                  >
                    Copiar
                  </Button>,
                  <Button
                    key="edit"
                    type="text"
                    icon={<EditOutlined />}
                    onClick={() => handleEdit(task)}
                  >
                    Editar
                  </Button>,
                ]}
              >
                <h2 className="mb-2 text-base font-semibold text-gray-200">
                  {task.title}
                </h2>
                {task.description && (
                  <p className="text-sm whitespace-pre-wrap text-neutral-400">
                    {task.description}
                  </p>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>

      <TaskModal
        open={modalOpen}
        onClose={handleClose}
        onSave={handleSave}
        initialValues={
          editingTask
            ? { title: editingTask.title, description: editingTask.description }
            : undefined
        }
      />
    </div>
  );
}
