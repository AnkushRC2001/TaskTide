import Link from 'next/link';
import styles from './sidebar.module.css';

export default function Sidebar() {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <h1>TaskTide 🌊</h1>
            </div>
            <nav className={styles.nav}>
                <Link href="/" className={styles.link}>
                    Dashboard
                </Link>
                <Link href="/projects" className={styles.link}>
                    Projects
                </Link>
                <Link href="/issues" className={styles.link}>
                    Issues
                </Link>
                <Link href="/settings" className={styles.link}>
                    Settings
                </Link>
            </nav>
        </aside>
    );
}
