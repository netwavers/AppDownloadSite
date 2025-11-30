const apps = [
    {
        name: "ParticipationManager",
        description: "YouTube Live配信者向けの参加型企画管理ツール。待機列の管理や抽選機能を搭載。",
        icon: "👥",
        url: "https://github.com/netwavers/ParticipationManager",
        image: "images/participation_manager_preview.png",
        instructions: `
            <h3>インストール方法</h3>
            <ol>
                <li>リポジトリをクローンまたはダウンロードします。</li>
                <li>フォルダ内の <code>index.html</code> をブラウザで開きます。</li>
            </ol>
            <h3>実行方法</h3>
            <p>特別なサーバー起動は不要です。ブラウザ上で動作します。</p>
            <h3>主な機能</h3>
            <ul>
                <li>参加者の手動追加・削除</li>
                <li>YouTube Live Chat連携（APIキーが必要）</li>
                <li>セッション管理と抽選機能</li>
            </ul>
        `
    },
    {
        name: "ParticipationManagerBot",
        description: "ParticipationManagerと連携するDiscord Bot。Discordからの参加受付を可能にします。",
        icon: "🤖",
        url: "https://github.com/netwavers/ParticipationManagerBot",
        image: "images/participation_manager_bot_preview.png",
        instructions: `
            <h3>インストール方法</h3>
            <ol>
                <li>Node.jsがインストールされていることを確認します。</li>
                <li>リポジトリをクローンします。</li>
                <li>ターミナルでフォルダに移動し、<code>npm install</code> を実行します。</li>
                <li><code>.env</code> ファイルを作成し、<code>DISCORD_TOKEN=あなたのトークン</code> を記述します。</li>
            </ol>
            <h3>実行方法</h3>
            <pre><code>node index.js</code></pre>
            <p>起動後、Botがオンラインになり、<code>http://localhost:3000</code> でAPIサーバーが待機します。</p>
        `
    },
    {
        name: "Genshin Treasure Tracker",
        description: "原神の宝箱や収集アイテムの取得状況を管理・追跡するためのWebアプリケーション。",
        icon: "💎",
        url: "https://github.com/netwavers/genshin-treasure-tracker",
        image: "images/genshin_treasure_tracker_preview.png",
        instructions: `
            <h3>インストール方法</h3>
            <ol>
                <li>リポジトリをクローンします。</li>
                <li>ターミナルでフォルダに移動し、<code>npm install</code> を実行します。</li>
            </ol>
            <h3>実行方法</h3>
            <pre><code>npm run dev</code></pre>
            <p>起動後、表示されるURL（例: <code>http://localhost:5173</code>）をブラウザで開いてください。</p>
        `
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('app-grid');
    const modal = document.getElementById('instruction-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const closeButton = document.querySelector('.close-button');

    // Generate App Cards
    apps.forEach(app => {
        const card = document.createElement('div');
        card.className = 'app-card';

        card.innerHTML = `
            <div class="app-image-container">
                <img src="${app.image}" alt="${app.name} Screenshot" class="app-image">
            </div>
            <div class="app-content">
                <div class="app-header">
                    <div class="app-icon">${app.icon}</div>
                    <h2 class="app-title">${app.name}</h2>
                </div>
                <p class="app-desc">${app.description}</p>
                <div class="button-group">
                    <button class="modal-trigger" data-name="${app.name}">How to Use</button>
                    <a href="${app.url}" class="app-link" target="_blank">GitHub</a>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });

    // Modal Logic
    document.querySelectorAll('.modal-trigger').forEach(button => {
        button.addEventListener('click', (e) => {
            const appName = e.target.getAttribute('data-name');
            const app = apps.find(a => a.name === appName);

            if (app) {
                modalTitle.textContent = app.name;
                modalBody.innerHTML = app.instructions;
                modal.classList.add('show');
                modal.style.display = 'block';

                // Trigger reflow for transition
                void modal.offsetWidth;
                modal.style.opacity = '1';
            }
        });
    });

    const closeModal = () => {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
            modal.classList.remove('show');
        }, 300);
    };

    closeButton.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});
