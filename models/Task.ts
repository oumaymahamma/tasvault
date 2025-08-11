import mongoose, { Document, Schema } from 'mongoose'

export interface ITask extends Document {
  _id: string
  title: string
  description?: string
  completed: boolean
  userId: string
  createdAt: Date
  updatedAt: Date
}

const TaskSchema = new Schema<ITask>(
  {
    title: {
      type: String,
      required: [true, 'Le titre de la tâche est requis'],
      trim: true,
      maxlength: [200, 'Le titre ne peut pas dépasser 200 caractères']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'La description ne peut pas dépasser 1000 caractères']
    },
    completed: {
      type: Boolean,
      default: false
    },
    userId: {
      type: String,
      required: [true, 'L\'ID utilisateur est requis'],
      ref: 'User'
    }
  },
  {
    timestamps: true
  }
)

// Index pour améliorer les performances de recherche par utilisateur
TaskSchema.index({ userId: 1, createdAt: -1 })

const Task = mongoose.models.Task || mongoose.model<ITask>('Task', TaskSchema)

export default Task

