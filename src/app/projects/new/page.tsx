import { createProject } from '../actions';
import styles from './new-project.module.css';
import Link from 'next/link';

export default function NewProjectPage() {
    return (
        <div className={styles.container}>
            <div className={`${styles.formCard} glass-panel`}>
                <div className={styles.header}>
                    <h1>Start a New Adventure! 🌊</h1>
                    <p>Every big wave starts with a tiny ripple. Create your project below!</p>
                </div>

                <form action={createProject} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name">Project Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="e.g. Website Redesign"
                            required
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="key">Project Key</label>
                        <input
                            type="text"
                            id="key"
                            name="key"
                            placeholder="e.g. WEB"
                            required
                            className={styles.input}
                            maxLength={10}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            placeholder="What is this project about?"
                            rows={4}
                            className={styles.textarea}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="githubRepoUrl">GitHub Repository URL (Optional)</label>
                        <input
                            type="url"
                            id="githubRepoUrl"
                            name="githubRepoUrl"
                            placeholder="https://github.com/username/repo"
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.actions}>
                        <Link href="/projects" className={styles.cancelBtn}>
                            Cancel
                        </Link>
                        <button type="submit" className="btn-primary">
                            Create Project
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
