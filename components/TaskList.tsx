'use client'

import { useState } from 'react'

interface Task {
  _id: string
  title: string
  description?: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

interface TaskListProps {
  tasks: Task[]
  onTaskUpdated: () => void
}

export default function TaskList({ tasks, onTaskUpdated }: TaskListProps) {
  const [loadingTasks, setLoadingTasks] = useState<Set<string>>(new Set())

  const toggleTask = async (taskId: string, completed: boolean) => {
    setLoadingTasks(prev => new Set(prev).add(taskId))

    try {
      const response = await fetch('/api/tasks', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: taskId,
          completed: !completed,
        }),
      })

      if (response.ok) {
        onTaskUpdated()
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la tâche:', error)
    } finally {
      setLoadingTasks(prev => {
        const newSet = new Set(prev)
        newSet.delete(taskId)
        return newSet
      })
    }
  }

  const deleteTask = async (taskId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      return
    }

    setLoadingTasks(prev => new Set(prev).add(taskId))

    try {
      const response = await fetch(`/api/tasks?id=${taskId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        onTaskUpdated()
      }
    } catch (error) {
      console.error('Erreur lors de la suppression de la tâche:', error)
    } finally {
      setLoadingTasks(prev => {
        const newSet = new Set(prev)
        newSet.delete(taskId)
        return newSet
      })
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Aucune tâche pour le moment
        </h3>
        <p className="text-gray-600">
          Commencez par ajouter votre première tâche ci-dessus !
        </p>
      </div>
    )
  }

  const completedTasks = tasks.filter(task => task.completed)
  const pendingTasks = tasks.filter(task => !task.completed)

  return (
    <div className="space-y-6">
      {/* Statistiques */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          📊 Statistiques
        </h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">{tasks.length}</div>
            <div className="text-sm text-gray-600">Total</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-600">{pendingTasks.length}</div>
            <div className="text-sm text-gray-600">En cours</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{completedTasks.length}</div>
            <div className="text-sm text-gray-600">Terminées</div>
          </div>
        </div>
      </div>

      {/* Tâches en cours */}
      {pendingTasks.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            ⏳ Tâches en cours ({pendingTasks.length})
          </h2>
          <div className="space-y-3">
            {pendingTasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                isLoading={loadingTasks.has(task._id)}
                onToggle={toggleTask}
                onDelete={deleteTask}
                formatDate={formatDate}
              />
            ))}
          </div>
        </div>
      )}

      {/* Tâches terminées */}
      {completedTasks.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            ✅ Tâches terminées ({completedTasks.length})
          </h2>
          <div className="space-y-3">
            {completedTasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                isLoading={loadingTasks.has(task._id)}
                onToggle={toggleTask}
                onDelete={deleteTask}
                formatDate={formatDate}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

interface TaskItemProps {
  task: Task
  isLoading: boolean
  onToggle: (taskId: string, completed: boolean) => void
  onDelete: (taskId: string) => void
  formatDate: (dateString: string) => string
}

function TaskItem({ task, isLoading, onToggle, onDelete, formatDate }: TaskItemProps) {
  return (
    <div className={`border rounded-lg p-4 transition-all duration-200 ${
      task.completed 
        ? 'bg-green-50 border-green-200' 
        : 'bg-gray-50 border-gray-200 hover:border-indigo-300'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <button
            onClick={() => onToggle(task._id, task.completed)}
            disabled={isLoading}
            className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
              task.completed
                ? 'bg-green-500 border-green-500 text-white'
                : 'border-gray-300 hover:border-indigo-500'
            } disabled:opacity-50`}
          >
            {task.completed && '✓'}
          </button>
          
          <div className="flex-1">
            <h3 className={`font-medium ${
              task.completed ? 'text-green-800 line-through' : 'text-gray-900'
            }`}>
              {task.title}
            </h3>
            {task.description && (
              <p className={`mt-1 text-sm ${
                task.completed ? 'text-green-600' : 'text-gray-600'
              }`}>
                {task.description}
              </p>
            )}
            <p className="mt-2 text-xs text-gray-500">
              Créée le {formatDate(task.createdAt)}
            </p>
          </div>
        </div>

        <button
          onClick={() => onDelete(task._id)}
          disabled={isLoading}
          className="ml-4 text-red-500 hover:text-red-700 transition-colors disabled:opacity-50"
          title="Supprimer la tâche"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

