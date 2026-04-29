const API_URL = 'https://api.github.com/users/mojombo/repos';
const container = document.getElementById('repos-container');

async function getRepos() {
    try {
        const response = await fetch(API_URL);
        const repos = await response.json();
        
        renderRepos(repos);
    } catch (error) {
        console.error("Error loading repositories:", error);
        container.innerHTML = "<p>Repositories could not be loaded.</p>";
    }
}

function renderRepos(repos) {
    container.innerHTML = '';

    repos.forEach(repo => {
        const card = document.createElement('div');
        card.className = 'repo-card';

        card.innerHTML = `
            <h2 class="repo-name">${repo.name}</h2>
            <p class="repo-author">Author: <strong>${repo.owner.login}</strong></p>
        `;

        card.addEventListener('click', () => {
            window.open(repo.html_url, '_blank');
        });

        container.appendChild(card);
    });
}

getRepos();