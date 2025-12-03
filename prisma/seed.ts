import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'john.doe@taskmaster.com',
        name: 'John Doe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
      }
    }),
    prisma.user.create({
      data: {
        email: 'sarah.chen@taskmaster.com',
        name: 'Sarah Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
      }
    }),
    prisma.user.create({
      data: {
        email: 'michael.rodriguez@taskmaster.com',
        name: 'Michael Rodriguez',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael'
      }
    }),
    prisma.user.create({
      data: {
        email: 'emily.watson@taskmaster.com',
        name: 'Emily Watson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily'
      }
    }),
    prisma.user.create({
      data: {
        email: 'alex.johnson@taskmaster.com',
        name: 'Alex Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
      }
    })
  ])

  // Create teams
  const teams = await Promise.all([
    prisma.team.create({
      data: {
        name: 'Engineering Team',
        description: 'Core product development team',
        ownerId: users[0].id
      }
    }),
    prisma.team.create({
      data: {
        name: 'Design Team',
        description: 'Creative design and UX team',
        ownerId: users[1].id
      }
    }),
    prisma.team.create({
      data: {
        name: 'Marketing Team',
        description: 'Marketing and growth team',
        ownerId: users[2].id
      }
    })
  ])

  // Add team members
  await Promise.all([
    // Engineering team members
    prisma.teamMember.createMany({
      data: [
        { teamId: teams[0].id, userId: users[0].id, role: 'OWNER' },
        { teamId: teams[0].id, userId: users[3].id, role: 'MEMBER' },
        { teamId: teams[0].id, userId: users[4].id, role: 'MEMBER' }
      ]
    }),
    // Design team members
    prisma.teamMember.createMany({
      data: [
        { teamId: teams[1].id, userId: users[1].id, role: 'OWNER' },
        { teamId: teams[1].id, userId: users[3].id, role: 'MEMBER' }
      ]
    }),
    // Marketing team members
    prisma.teamMember.createMany({
      data: [
        { teamId: teams[2].id, userId: users[2].id, role: 'OWNER' },
        { teamId: teams[2].id, userId: users[4].id, role: 'MEMBER' }
      ]
    })
  ])

  // Create projects
  const projects = await Promise.all([
    prisma.project.create({
      data: {
        name: 'Website Redesign',
        description: 'Complete redesign of the company website',
        status: 'ACTIVE',
        priority: 'HIGH',
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-03-31'),
        teamId: teams[1].id
      }
    }),
    prisma.project.create({
      data: {
        name: 'Mobile App Development',
        description: 'Native mobile app for iOS and Android',
        status: 'ACTIVE',
        priority: 'HIGH',
        startDate: new Date('2024-02-01'),
        endDate: new Date('2024-06-30'),
        teamId: teams[0].id
      }
    }),
    prisma.project.create({
      data: {
        name: 'Marketing Campaign Q2',
        description: 'Q2 marketing campaign and product launch',
        status: 'ACTIVE',
        priority: 'MEDIUM',
        startDate: new Date('2024-04-01'),
        endDate: new Date('2024-06-30'),
        teamId: teams[2].id
      }
    }),
    prisma.project.create({
      data: {
        name: 'API Infrastructure',
        description: 'Backend API and infrastructure improvements',
        status: 'COMPLETED',
        priority: 'MEDIUM',
        startDate: new Date('2024-01-15'),
        endDate: new Date('2024-02-28'),
        teamId: teams[0].id
      }
    })
  ])

  // Create tasks
  const tasks = await Promise.all([
    // Website Redesign tasks
    prisma.task.create({
      data: {
        title: 'Design Homepage Mockup',
        description: 'Create initial mockup for the new homepage design',
        status: 'COMPLETED',
        priority: 'HIGH',
        dueDate: new Date('2024-01-15'),
        projectId: projects[0].id,
        creatorId: users[1].id
      }
    }),
    prisma.task.create({
      data: {
        title: 'Implement Responsive Design',
        description: 'Convert mockups to responsive HTML/CSS',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        dueDate: new Date('2024-02-15'),
        projectId: projects[0].id,
        creatorId: users[1].id
      }
    }),
    prisma.task.create({
      data: {
        title: 'User Testing Session',
        description: 'Conduct user testing with the new design',
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: new Date('2024-03-01'),
        projectId: projects[0].id,
        creatorId: users[3].id
      }
    }),
    // Mobile App Development tasks
    prisma.task.create({
      data: {
        title: 'Setup React Native Project',
        description: 'Initialize React Native project with dependencies',
        status: 'COMPLETED',
        priority: 'HIGH',
        dueDate: new Date('2024-02-05'),
        projectId: projects[1].id,
        creatorId: users[0].id
      }
    }),
    prisma.task.create({
      data: {
        title: 'Implement Authentication',
        description: 'Add user authentication and authorization',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        dueDate: new Date('2024-03-15'),
        projectId: projects[1].id,
        creatorId: users[0].id
      }
    }),
    prisma.task.create({
      data: {
        title: 'Design App Icons',
        description: 'Create app icons and splash screens',
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: new Date('2024-04-01'),
        projectId: projects[1].id,
        creatorId: users[1].id
      }
    }),
    // Marketing Campaign tasks
    prisma.task.create({
      data: {
        title: 'Market Research',
        description: 'Conduct market research for target audience',
        status: 'COMPLETED',
        priority: 'HIGH',
        dueDate: new Date('2024-04-10'),
        projectId: projects[2].id,
        creatorId: users[2].id
      }
    }),
    prisma.task.create({
      data: {
        title: 'Create Ad Campaign',
        description: 'Design and launch digital ad campaign',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        dueDate: new Date('2024-05-01'),
        projectId: projects[2].id,
        creatorId: users[2].id
      }
    })
  ])

  // Create assignments
  await Promise.all([
    prisma.assignment.createMany({
      data: [
        { taskId: tasks[0].id, userId: users[1].id },
        { taskId: tasks[1].id, userId: users[3].id },
        { taskId: tasks[2].id, userId: users[4].id },
        { taskId: tasks[3].id, userId: users[0].id },
        { taskId: tasks[4].id, userId: users[4].id },
        { taskId: tasks[5].id, userId: users[1].id },
        { taskId: tasks[6].id, userId: users[2].id },
        { taskId: tasks[7].id, userId: users[4].id }
      ]
    })
  ])

  // Create comments
  await Promise.all([
    prisma.comment.create({
      data: {
        content: 'Initial mockup looks great! Let\'s review the color scheme.',
        taskId: tasks[0].id,
        authorId: users[3].id
      }
    }),
    prisma.comment.create({
      data: {
        content: 'I\'ve started working on the responsive implementation. Should be ready by end of week.',
        taskId: tasks[1].id,
        authorId: users[3].id
      }
    }),
    prisma.comment.create({
      data: {
        content: 'Authentication flow is complete. Ready for testing.',
        taskId: tasks[4].id,
        authorId: users[4].id
      }
    })
  ])

  // Create notifications
  await Promise.all([
    prisma.notification.create({
      data: {
        title: 'New Task Assigned',
        message: 'You have been assigned to "Design Homepage Mockup"',
        type: 'TASK_ASSIGNED',
        userId: users[1].id
      }
    }),
    prisma.notification.create({
      data: {
        title: 'Task Completed',
        message: 'Setup React Native Project has been completed',
        type: 'TASK_COMPLETED',
        userId: users[0].id
      }
    }),
    prisma.notification.create({
      data: {
        title: 'Comment Added',
        message: 'New comment on "Design Homepage Mockup"',
        type: 'COMMENT_ADDED',
        userId: users[1].id
      }
    })
  ])

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })