import { prisma } from '../src/lib/prisma';

async function main() {
    console.log('--- Testing Prisma Model ---');

    // 1. Create a Project with Key
    const project = await prisma.project.create({
        data: {
            name: 'Test Project',
            key: 'TEST',
            description: 'A test project for verification',
            githubRepoUrl: 'https://github.com/test/repo',
        }
    });
    console.log('Project created:', project.id, 'Key:', project.key);

    // 2. Create Issues with automated issueNumber logic (as done in actions)
    const createTestIssue = async (title: string) => {
        const lastIssue = await prisma.issue.findFirst({
            where: { projectId: project.id },
            orderBy: { issueNumber: 'desc' },
        });
        const issueNumber = (lastIssue?.issueNumber || 0) + 1;
        return prisma.issue.create({
            data: {
                title,
                status: 'TODO',
                priority: 'MEDIUM',
                projectId: project.id,
                issueNumber,
            }
        });
    };

    const issue1 = await createTestIssue('First Issue');
    console.log('Issue 1 created:', issue1.id, 'Number:', issue1.issueNumber);

    const issue2 = await createTestIssue('Second Issue');
    console.log('Issue 2 created:', issue2.id, 'Number:', issue2.issueNumber);

    // 3. Query with Relation and check if key/numbers are there
    const projectWithIssues = await prisma.project.findUnique({
        where: { id: project.id },
        include: { issues: true },
    });
    console.log('Project issues count:', projectWithIssues?.issues.length);
    console.log('First issue display ID:', `${projectWithIssues?.key}-${projectWithIssues?.issues[0].issueNumber}`);

    // 4. Test externalId (GitHub sync simulation)
    const githubIssue = await prisma.issue.create({
        data: {
            title: 'GitHub Issue',
            projectId: project.id,
            externalId: 'gh-123',
            externalUrl: 'https://github.com/test/repo/issues/123',
            issueNumber: 3,
        }
    });
    console.log('GitHub issue created with externalId:', githubIssue.externalId);

    // 5. Clean up
    await prisma.project.delete({
        where: { id: project.id }
    });
    console.log('Cleanup complete');
}

main()
    .catch(e => {
        console.error('Test failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        // We don't disconnect here in a script because prisma client in our lib/prisma.ts might be shared or persistent
        // but for a script it's usually good to disconnect
    });
