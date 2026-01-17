import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Issue, Status } from '@prisma/client';
import IssueCard from './IssueCard';
import styles from './board-column.module.css';

interface BoardColumnProps {
    status: Status;
    issues: Issue[];
    projectKey?: string;
}

const statusLabels: Record<Status, string> = {
    TODO: 'To Do',
    IN_PROGRESS: 'In Progress',
    DONE: 'Done',
};

export default function BoardColumn({ status, issues, projectKey }: BoardColumnProps) {
    const { setNodeRef } = useDroppable({
        id: status,
    });

    return (
        <div className={`${styles.column} glass-panel`}>
            <div className={styles.header}>
                <h3 className={styles.title}>
                    {statusLabels[status]}
                    <span className={styles.count}>{issues.length}</span>
                </h3>
            </div>

            <div ref={setNodeRef} className={styles.content}>
                <SortableContext items={issues.map(i => i.id)} strategy={verticalListSortingStrategy}>
                    {issues.map((issue) => (
                        <IssueCard key={issue.id} issue={issue} projectKey={projectKey} />
                    ))}
                </SortableContext>
            </div>
        </div>
    );
}
