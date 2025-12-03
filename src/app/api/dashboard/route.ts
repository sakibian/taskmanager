import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    // Get overall statistics
    const totalUsers = await db.user.count()
    const totalTeams = await db.team.count()
    const totalProjects = await db.project.count()
    const totalTasks = await db.task.count()

    const dashboardData = {
      stats: {
        totalUsers,
        totalTeams,
        totalProjects,
        totalTasks
      }
    }

    return NextResponse.json(dashboardData)
  } catch (error) {
    console.error('Error fetching dashboard data:', error)
    return NextResponse.json({ error: 'Failed to fetch dashboard data', details: error.message }, { status: 500 })
  }
}