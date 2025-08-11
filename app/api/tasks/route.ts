import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import Task from '@/models/Task'

// GET - Récupérer toutes les tâches de l'utilisateur connecté
export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 401 }
      )
    }

    await connectDB()
    
    const tasks = await Task.find({ userId: session.user.id })
      .sort({ createdAt: -1 })
    
    return NextResponse.json({ tasks })
  } catch (error) {
    console.error('Erreur lors de la récupération des tâches:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}

// POST - Créer une nouvelle tâche
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 401 }
      )
    }

    const { title, description } = await request.json()

    if (!title || title.trim() === '') {
      return NextResponse.json(
        { error: 'Le titre de la tâche est requis' },
        { status: 400 }
      )
    }

    await connectDB()

    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() || '',
      userId: session.user.id,
      completed: false
    })

    return NextResponse.json(
      { 
        message: 'Tâche créée avec succès',
        task 
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Erreur lors de la création de la tâche:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}

// DELETE - Supprimer une tâche
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const taskId = searchParams.get('id')

    if (!taskId) {
      return NextResponse.json(
        { error: 'ID de la tâche requis' },
        { status: 400 }
      )
    }

    await connectDB()

    const task = await Task.findOneAndDelete({
      _id: taskId,
      userId: session.user.id
    })

    if (!task) {
      return NextResponse.json(
        { error: 'Tâche non trouvée' },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { message: 'Tâche supprimée avec succès' }
    )
  } catch (error) {
    console.error('Erreur lors de la suppression de la tâche:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}

// PUT - Mettre à jour une tâche (marquer comme complétée/non complétée)
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 401 }
      )
    }

    const { id, completed, title, description } = await request.json()

    if (!id) {
      return NextResponse.json(
        { error: 'ID de la tâche requis' },
        { status: 400 }
      )
    }

    await connectDB()

    const updateData: any = {}
    if (typeof completed === 'boolean') updateData.completed = completed
    if (title !== undefined) updateData.title = title.trim()
    if (description !== undefined) updateData.description = description.trim()

    const task = await Task.findOneAndUpdate(
      { _id: id, userId: session.user.id },
      updateData,
      { new: true }
    )

    if (!task) {
      return NextResponse.json(
        { error: 'Tâche non trouvée' },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { 
        message: 'Tâche mise à jour avec succès',
        task 
      }
    )
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la tâche:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}

