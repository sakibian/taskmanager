import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const teams = await db.team.findMany({
      include: {
        owner: true,
        members: {
          include: {
            user: true
          }
        },
        projects: {
          include: {
            tasks: true
          }
        }
      }
    })
    return NextResponse.json(teams)
  } catch (error) {
    console.error('Error fetching teams:', error)
    return NextResponse.json({ error: 'Failed to fetch teams' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, description, ownerId } = await request.json()
    
    const team = await db.team.create({
      data: {
        name,
        description,
        ownerId
      },
      include: {
        owner: true,
        members: {
          include: {
            user: true
          }
        }
      }
    })
    
    return NextResponse.json(team, { status: 201 })
  } catch (error) {
    console.error('Error creating team:', error)
    return NextResponse.json({ error: 'Failed to create team' }, { status: 500 })
  }
}