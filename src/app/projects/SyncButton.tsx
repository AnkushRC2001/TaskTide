'use client';

import { useState } from 'react';
import { syncGitHubIssues } from './actions-github';
import { useRouter } from 'next/navigation';

export default function SyncButton({ projectId }: { projectId: string }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSync() {
        setLoading(true);
        try {
            const result = await syncGitHubIssues(projectId);
            alert(`Synced ${result.count} issues from GitHub!`);
            router.refresh();
        } catch (error) {
            alert('Failed to sync issues. Check the repo URL.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <button
            onClick={handleSync}
            disabled={loading}
            className="btn-primary"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)' }}
        >
            {loading ? 'Syncing...' : 'Sync GitHub Issues'}
        </button>
    );
}
