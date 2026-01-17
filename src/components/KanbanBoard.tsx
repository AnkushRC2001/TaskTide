'use client';

import { useState } from 'react';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragOverEvent,
    DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Project, Issue, Status } from '@prisma/client';
import Column from './BoardColumn';
import IssueCard from './IssueCard';
import styles from './kanban.module.css';

interface KanbanBoardProps {
    project: Project;
    initialIssues: Issue[];
}

export default function KanbanBoard({ project, initialIssues }: KanbanBoardProps) {
    const [issues, setIssues] = useState<Issue[]>(initialIssues);
    const [activeId, setActiveId] = useState<string | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const columns: Status[] = ['TODO', 'IN_PROGRESS', 'DONE'];

    function handleDragStart(event: DragStartEvent) {
        const { active } = event;
        setActiveId(active.id as string);
    }

    function handleDragOver(event: DragOverEvent) {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        const isActiveTask = active.data.current?.type === 'Task';
        const isOverTask = over.data.current?.type === 'Task';

        if (!isActiveTask) return;

        // Implemented logic for dragging task over another task in a different column
        // For now we'll handle simplest case in DragEnd
    }

    async function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;

        if (!over) {
            setActiveId(null);
            return;
        }

        const activeId = active.id as string;
        const overId = over.id as string;

        const activeIssue = issues.find(i => i.id === activeId);
        if (!activeIssue) return;

        let newStatus: Status | undefined;

        if (columns.includes(overId as Status)) {
            newStatus = overId as Status;
        } else {
            const overIssue = issues.find(i => i.id === overId);
            if (overIssue) {
                newStatus = overIssue.status;
            }
        }

        if (newStatus && newStatus !== activeIssue.status) {
            // Optimistic update
            setIssues((items) =>
                items.map(item =>
                    item.id === activeId
                        ? { ...item, status: newStatus! }
                        : item
                )
            );

            try {
                const { updateIssueStatus } = await import('@/app/issues/actions');
                await updateIssueStatus(activeId, newStatus);
            } catch (error) {
                console.error("Failed to update status", error);
            }
        }

        setActiveId(null);
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
        >
            <div className={styles.board}>
                {columns.map((status) => (
                    <Column
                        key={status}
                        status={status}
                        issues={issues.filter(issue => issue.status === status)}
                        projectKey={(project as any).key}
                    />
                ))}
            </div>

            <DragOverlay>
                {activeId ? (
                    <IssueCard
                        issue={issues.find(i => i.id === activeId)!}
                        projectKey={(project as any).key}
                    />
                ) : null}
            </DragOverlay>
        </DndContext>
    );
}
