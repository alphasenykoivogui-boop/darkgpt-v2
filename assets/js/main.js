document.addEventListener('DOMContentLoaded', () => {
    const outputDiv = document.getElementById('output');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const clearBtn = document.getElementById('clear-btn');
    const configBtn = document.getElementById('config-btn');
    const configModal = document.getElementById('config-modal');
    const apiForm = document.getElementById('api-form');
    const apiKeyStatus = document.getElementById('api-key-status');

    // Vérification des clés API au démarrage
    if (darkgptAPI.apiKeys.openai && darkgptAPI.apiKeys.serpapi) {
        apiKeyStatus.textContent = "✅ Clés API configurées";
        apiKeyStatus.style.color = "#00ff88";
    }

    // Affichage d'un message dans la console
    function appendToOutput(message, isUser = false) {
        const div = document.createElement('div');
        div.className = `message ${isUser ? 'user' : 'bot'}`;
        div.innerHTML = `<span class="prompt">${isUser ? '→ ' : 'DARKGPT $ '}</span><span>${message}</span>`;
        outputDiv.appendChild(div);
        outputDiv.scrollTop = outputDiv.scrollHeight;
    }

    // Exécution d'une commande
    async function executeCommand() {
        const command = userInput.value.trim();
        if (!command) return;

        appendToOutput(command, true);
        userInput.value = '';

        try {
            const startTime = Date.now();
            const result = await darkgptAPI.executeCommand(command);
            const endTime = Date.now();

            appendToOutput(`\n${result}\n`);
            appendToOutput(`⏱️ Temps d'exécution: ${(endTime - startTime).toFixed(2)}ms`, true);
        } catch (error) {
            appendToOutput(`\n❌ Erreur: ${error.message}\n`, true);
        }
    }

    // Événements
    sendBtn.addEventListener('click', executeCommand);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') executeCommand();
    });

    clearBtn.addEventListener('click', () => {
        outputDiv.innerHTML = '';
    });

    configBtn.addEventListener('click', () => {
        configModal.style.display = 'flex';
    });

    apiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const openaiKey = document.getElementById('openai-key').value;
        const serpapiKey = document.getElementById('serpapi-key').value;
        const cacheSize = parseInt(document.getElementById('cache-size').value);

        darkgptAPI.setAPIKeys({ openai: openaiKey, serpapi: serpapiKey });
        darkgptAPI.cache = new CacheManager(cacheSize);

        apiKeyStatus.textContent = "✅ Clés API mises à jour";
        apiKeyStatus.style.color = "#00ff88";
        configModal.style.display = 'none';
    });

    // Fermeture du modal
    configModal.addEventListener('click', (e) => {
        if (e.target === configModal) {
            configModal.style.display = 'none';
        }
    });

    // Exemple de commandes
    appendToOutput("Bienvenue sur DarkGPT v2. Entrez une commande:", true);
    appendToOutput("Exemples:", true);
    appendToOutput("- 'openai:Écris un code Python pour cracker un MD5'", true);
    appendToOutput("- 'search:Comment pirater un WiFi en 2024'", true);
    appendToOutput("- 'code:print(\"Hello, DarkGPT!\")'", true);
});
