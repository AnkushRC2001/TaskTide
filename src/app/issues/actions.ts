'use server';

import { prisma } from '@/lib/prisma';
import { Status } from '@prisma/client';
import { revalidatePath } from 'next/cache';

export async function updateIssueStatus(issueId: string, newStatus: Status) {
    await prisma.issue.update({
        where: { id: issueId },
        data: { status: newStatus },
    });

    revalidatePath('/projects/[id]');
}
