import { createIssue } from '../actions';
import styles from '@/app/projects/new/new-project.module.css'; // Reuse existing form styles
import Link from 'next/link';

interface NewIssuePageProps {
    params: Promise<{ id: string }>;
}

export default async function NewIssuePage({ params }: NewIssuePageProps) {
    const { id: projectId } = await params;
    const createIssueWithId = createIssue.bind(null, projectId);

    return (
        <div className={styles.container}>
            <div className={`${styles.formCard} glass-panel`}>
                <div className={styles.header}>
                    <h1>New Task on the Horizon! 🌅</h1>
                    <p>Add a little splash to your board!</p>
                </div>

                <form action={createIssueWithId} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label htmlFor="title">Issue Title</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            required
                            className={styles.input}
                            placeholder="e.g. Fix Navigation Bug"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            rows={4}
                            className={styles.textarea}
                            placeholder="Describe the issue..."
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="priority">Priority</label>
                        <select id="priority" name="priority" className={styles.input}>
                            <option value="LOW">Low</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="HIGH">High</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="status">Status</label>
                        <select id="status" name="status" className={styles.input}>
                            <option value="TODO">To Do</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="DONE">Done</option>
                        </select>
                    </div>

                    <div className={styles.actions}>
                        <Link href={`/projects/${projectId}`} className={styles.cancelBtn}>
                            Cancel
                        </Link>
                        <button type="submit" className="btn-primary">
                            Create Issue
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
