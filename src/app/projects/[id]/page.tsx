import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import KanbanBoard from '@/components/KanbanBoard';
import SyncButton from '../SyncButton';
import styles from './project-board.module.css';

interface ProjectBoardProps {
    params: Promise<{ id: string }>;
}

export default async function ProjectBoard({ params }: ProjectBoardProps) {
    const { id } = await params;

    const project = await prisma.project.findUnique({
        where: { id },
        include: {
            issues: true,
        },
    });

    if (!project) {
        notFound();
    }

    // Group issues by status for initial rendering if needed, 
    // but we'll pass the raw list to the client component for DnD handling

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>{project.name}</h1>
                    <p className={styles.description}>{project.description}</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {project.githubRepoUrl && <SyncButton projectId={project.id} />}
                    <Link href={`/projects/${id}/issues/new`} className="btn-primary">
                        New Issue
                    </Link>
                </div>
            </header>

            <KanbanBoard project={project} initialIssues={project.issues} />
        </div>
    );
}
