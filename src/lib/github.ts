import { Octokit } from '@octokit/rest';

export const octokit = new Octokit({
    auth: process.env.GITHUB_TOKEN, // Optional: if user wants to access private repos
});

export const getRepoDetails = (repoUrl: string) => {
    try {
        const url = new URL(repoUrl);
        const [, owner, repo] = url.pathname.split('/');
        return { owner, repo };
    } catch (error) {
        return null;
    }
};
