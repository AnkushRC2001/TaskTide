'use server';

import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { Priority, Status } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const issueSchema = z.object({
    title: z.string().min(1, "What's the task called? We need a title!").max(100, "Keep it snappy! 100 characters max."),
    description: z.string().max(500, "Let's keep the details under 500 characters.").optional().or(z.literal('')),
    priority: z.nativeEnum(Priority).default(Priority.MEDIUM),
    status: z.nativeEnum(Status).default(Status.TODO),
});

export async function createIssue(projectId: string, formData: FormData) {
    const rawData = {
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        priority: formData.get('priority') as Priority,
        status: formData.get('status') as Status,
    };

    // Validation
    const validation = issueSchema.safeParse(rawData);
    if (!validation.success) {
        throw new Error(validation.error.issues[0].message);
    }

    const { title, description, priority, status } = validation.data;

    // Get the next issue number for this project
    const lastIssue = await prisma.issue.findFirst({
        where: { projectId },
        orderBy: { issueNumber: 'desc' },
    });
    const issueNumber = (lastIssue?.issueNumber || 0) + 1;

    await prisma.issue.create({
        data: {
            title,
            description,
            priority: priority || 'MEDIUM',
            status: status || 'TODO',
            projectId,
            issueNumber,
        },
    });

    revalidatePath(`/projects/${projectId}`);
    redirect(`/projects/${projectId}`);
}
