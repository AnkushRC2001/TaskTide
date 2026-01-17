import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import styles from './projects.module.css';

// Opt out of caching to ensure fresh data
export const dynamic = 'force-dynamic';

export default async function ProjectsPage() {
    const projects = await prisma.project.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            _count: {
                select: { issues: true },
            },
        },
    });

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Your Adventures 🌊</h1>
                    <p>Catch the perfect wave for your tasks!</p>
                </div>
                <Link href="/projects/new" className="btn-primary">
                    + Start New Adventure
                </Link>
            </header>

            <div className={styles.grid}>
                {projects.length === 0 ? (
                    <div className={styles.empty}>
                        <p>No projects yet. Create one to get started!</p>
                    </div>
                ) : (
                    projects.map((project) => (
                        <Link
                            href={`/projects/${project.id}`}
                            key={project.id}
                            className={`${styles.card} glass-panel`}
                        >
                            <h2>{project.name}</h2>
                            <p className={styles.description}>
                                {project.description || 'No description provided.'}
                            </p>
                            <div className={styles.meta}>
                                <span>{project._count.issues} Issues</span>
                                <span className={styles.date}>
                                    {new Date(project.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
