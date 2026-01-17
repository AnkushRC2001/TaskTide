'use server';

import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const projectSchema = z.object({
    name: z.string().min(1, "Hooray! Every project needs a name!").max(50, "Whoa, that's a long name! Let's keep it under 50 characters."),
    key: z.string()
        .min(2, "Keep it short and sweet! 2 characters minimum.")
        .max(6, "6 characters is the limit for our bouncy keys!")
        .regex(/^[A-Z0-9]+$/, "Project keys should be uppercase letters and numbers only!"),
    description: z.string().max(200, "Brief is better! Let's stay under 200 characters.").optional().or(z.literal('')),
    githubRepoUrl: z.string().url("That doesn't look like a valid URL!").optional().or(z.literal('')),
});

export async function createProject(formData: FormData) {
    const rawData = {
        name: formData.get('name') as string,
        key: (formData.get('key') as string)?.toUpperCase(),
        description: formData.get('description') as string,
        githubRepoUrl: formData.get('githubRepoUrl') as string,
    };

    // Validation
    const validation = projectSchema.safeParse(rawData);
    if (!validation.success) {
        throw new Error(validation.error.issues[0].message);
    }

    const { name, key, description, githubRepoUrl } = validation.data;

    // Uniqueness check
    const existing = await prisma.project.findUnique({
        where: { key },
    });

    if (existing) {
        throw new Error(`Oops! The key '${key}' is already taken. Try another adventurous code!`);
    }

    await prisma.project.create({
        data: {
            name,
            key,
            description,
            githubRepoUrl,
        },
    });

    revalidatePath('/projects');
    redirect('/projects');
}
