'use client';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { Button, Select, Space, Table, Tag } from 'antd';
import { useState } from 'react';

import type { Task, TaskFormValues, TaskStatus } from '@/types/task';

import TaskModal from './TaskModal';

type StatusFilter = TaskStatus | 'all';

const STATUS_FILTER_OPTIONS: Array<{ label: string; value: StatusFilter }> = [
  { label: 'Todos os status', value: 'all' },
  { label: 'Pendente', value: 'pendente' },
  { label: 'Em Progresso', value: 'em_progresso' },
  { label: 'Concluída', value: 'concluida' },
];

const STATUS_LABELS: Record<TaskStatus, string> = {
  pendente: 'Pendente',
  em_progresso: 'Em Progresso',
  concluida: 'Concluída',
};

const STATUS_COLORS: Record<TaskStatus, string> = {
  pendente: 'orange',
  em_progresso: 'blue',
  concluida: 'green',
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const filteredTasks =
    statusFilter === 'all'
      ? tasks
      : tasks.filter((t) => t.status === statusFilter);

  const handleSave = (values: TaskFormValues) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: values.title,
      description: values.description ?? '',
      status: values.status,
      createdAt: new Date(),
    };
    setTasks((prev) => [newTask, ...prev]);
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const columns: TableProps<Task>['columns'] = [
    {
      title: 'Título',
      dataIndex: 'title',
      key: 'title',
      width: '20%',
    },
    {
      title: 'Descrição',
      dataIndex: 'description',
      key: 'description',
      responsive: ['md'],
      render: (description: string) => (
        <span className="line-clamp-2 max-w-xs text-gray-500">
          {description || '—'}
        </span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: '140px',
      render: (status: TaskStatus) => (
        <Tag color={STATUS_COLORS[status]}>{STATUS_LABELS[status]}</Tag>
      ),
    },
    {
      title: 'Criada em',
      dataIndex: 'createdAt',
      key: 'createdAt',
      responsive: ['sm'],
      width: '130px',
      render: (date: Date) =>
        date.toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        }),
    },
    {
      title: 'Ações',
      key: 'actions',
      width: '90px',
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            className="text-gray-500 hover:text-indigo-500"
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center justify-between sm:mb-6">
          <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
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

        <div className="rounded-xl bg-white p-3 shadow-sm sm:p-6">
          <div className="mb-4">
            <Select<StatusFilter>
              value={statusFilter}
              onChange={setStatusFilter}
              options={STATUS_FILTER_OPTIONS}
              className="w-full sm:w-48"
            />
          </div>

          <Table<Task>
            columns={columns}
            dataSource={filteredTasks}
            rowKey="id"
            locale={{ emptyText: 'Nenhuma tarefa encontrada' }}
            pagination={{ pageSize: 10, hideOnSinglePage: true }}
            scroll={{ x: true }}
          />
        </div>
      </div>

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
