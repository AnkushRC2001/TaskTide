'use server';

import { prisma } from '@/lib/prisma';
import { octokit, getRepoDetails } from '@/lib/github';
import { revalidatePath } from 'next/cache';

export async function syncGitHubIssues(projectId: string) {
    const project = await prisma.project.findUnique({
        where: { id: projectId },
    });

    if (!project || !project.githubRepoUrl) {
        throw new Error('Project or GitHub URL not found');
    }

    const repoDetails = getRepoDetails(project.githubRepoUrl);
    if (!repoDetails) {
        throw new Error('Invalid GitHub URL');
    }

    const { data: issues } = await octokit.issues.listForRepo({
        owner: repoDetails.owner,
        repo: repoDetails.repo,
        state: 'all',
    });

    let importedCount = 0;

    // Get the current max issue number for this project to continue numbering
    const lastIssue = await prisma.issue.findFirst({
        where: { projectId },
        orderBy: { issueNumber: 'desc' },
    });
    let currentIssueNumber = lastIssue?.issueNumber || 0;

    for (const issue of issues) {
        if (issue.pull_request) continue;

        const status = issue.state === 'closed' ? 'DONE' : 'TODO';
        const externalId = issue.id.toString();

        // Check for existing issue by externalId
        const existingIssue = await prisma.issue.findUnique({
            where: { externalId },
        });

        if (existingIssue) {
            // Update existing issue
            await prisma.issue.update({
                where: { id: existingIssue.id },
                data: {
                    title: issue.title,
                    description: issue.body || '',
                    status,
                },
            });
            continue;
        }

        currentIssueNumber++;

        await prisma.issue.create({
            data: {
                title: issue.title,
                description: issue.body || '',
                status,
                projectId,
                priority: 'MEDIUM',
                externalId,
                externalUrl: issue.html_url,
                issueNumber: currentIssueNumber,
            },
        });
        importedCount++;
    }

    revalidatePath(`/projects/${projectId}`);
    return { success: true, count: importedCount };
}
