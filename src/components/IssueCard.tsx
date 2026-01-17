import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Issue } from '@prisma/client';
import styles from './issue-card.module.css';

interface IssueCardProps {
    issue: Issue;
    projectKey?: string;
}

export default function IssueCard({ issue, projectKey }: IssueCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: issue.id,
        data: {
            type: 'Task',
            issue,
        },
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
    };

    // Use Jira-style key if available, otherwise fallback to short id
    const displayId = projectKey && (issue as any).issueNumber
        ? `${projectKey}-${(issue as any).issueNumber}`
        : `#${issue.id.slice(0, 4)}`;

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className={styles.card}
        >
            <h4 className={styles.title}>{issue.title}</h4>
            <div className={styles.footer}>
                <span className={`${styles.priority} ${styles[issue.priority.toLowerCase()]}`}>
                    {issue.priority}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span className={styles.id}>{displayId}</span>
                    {issue.externalUrl && (
                        <a href={issue.externalUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.75rem', color: 'var(--accent-primary)' }}>
                            GitHub
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
