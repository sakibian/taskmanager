import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const tasks = await db.task.findMany({
      include: {
        project: true,
        creator: true,
        assignees: {
          include: {
            user: true
          }
        },
        comments: {
          include: {
            author: true
          }
        }
      }
    })
    return NextResponse.json(tasks)
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, description, status, priority, dueDate, projectId, creatorId, assigneeIds } = await request.json()
    
    const task = await db.task.create({
      data: {
        title,
        description,
        status,
        priority,
        dueDate: dueDate ? new Date(dueDate) : null,
        projectId,
        creatorId,
        assignees: assigneeIds ? {
          create: assigneeIds.map((userId: string) => ({
            userId
          }))
        } : undefined
      },
      include: {
        project: true,
        creator: true,
        assignees: {
          include: {
            user: true
          }
        }
      }
    })
    
    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    console.error('Error creating task:', error)
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 })
  }
}