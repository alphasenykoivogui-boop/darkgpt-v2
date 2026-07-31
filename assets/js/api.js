class DarkGPT_API {
    constructor() {
        this.apiKeys = {
            openai: localStorage.getItem('openai_key') || null,
            serpapi: localStorage.getItem('serpapi_key') || null
        };
        this.cache = new CacheManager(100); // 100MB par défaut
    }

    async callOpenAI(prompt) {
        if (!this.apiKeys.openai) {
            throw new Error("Clé OpenAI non configurée. Configurez-la dans les paramètres.");
        }

        const cachedResponse = this.cache.get(`openai:${prompt}`);
        if (cachedResponse) {
            return cachedResponse;
        }

        try {
            const response = await axios.post(
                'https://api.openai.com/v1/completions',
                {
                    model: "text-davinci-003",
                    prompt: prompt,
                    max_tokens: 3000,
                    temperature: 0.7,
                    top_p: 1,
                    frequency_penalty: 0,
                    presence_penalty: 0
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.apiKeys.openai}`
                    }
                }
            );

            const result = response.data.choices[0].text.trim();
            this.cache.set(`openai:${prompt}`, result);
            return result;
        } catch (error) {
            console.error("Erreur OpenAI:", error);
            throw new Error("Échec de la requête OpenAI. Vérifiez votre clé API.");
        }
    }

    async callSerpAPI(query) {
        if (!this.apiKeys.serpapi) {
            throw new Error("Clé SerpAPI non configurée. Configurez-la dans les paramètres.");
        }

        const cachedResponse = this.cache.get(`serpapi:${query}`);
        if (cachedResponse) {
            return cachedResponse;
        }

        try {
            const response = await axios.get(
                'https://serpapi.com/search',
                {
                    params: {
                        q: query,
                        api_key: this.apiKeys.serpapi,
                        gl: 'us',
                        hl: 'en'
                    }
                }
            );

            const result = JSON.stringify(response.data, null, 2);
            this.cache.set(`serpapi:${query}`, result);
            return result;
        } catch (error) {
            console.error("Erreur SerpAPI:", error);
            throw new Error("Échec de la requête SerpAPI. Vérifiez votre clé API.");
        }
    }

    async executeCommand(command) {
        if (command.startsWith("openai:")) {
            const prompt = command.substring(7);
            return this.callOpenAI(prompt);
        } else if (command.startsWith("search:")) {
            const query = command.substring(7);
            return this.callSerpAPI(query);
        } else if (command.startsWith("code:")) {
            // Exécution locale de code (Node.js intégré via Pyodide ou WebAssembly)
            return this.executeCode(command.substring(5));
        } else {
            // Détection automatique du type de requête
            if (command.includes("code") || command.includes("python") || command.includes("javascript")) {
                return this.executeCode(command);
            } else if (command.includes("search") || command.includes("google")) {
                return this.callSerpAPI(command.replace("search", "").trim());
            } else {
                return this.callOpenAI(command);
            }
        }
    }

    async executeCode(code) {
        // Utilisation de Pyodide pour exécuter du code Python directement dans le navigateur
        if (!window.pyodide) {
            await this.loadPyodide();
        }

        try {
            const result = await window.pyodide.runPythonAsync(code);
            return `Résultat:\n${result}`;
        } catch (error) {
            return `Erreur:\n${error.message}`;
        }
    }

    async loadPyodide() {
        if (!window.pyodide) {
            const pyodide = await loadPyodide({
                indexURL: "https://cdn.jsdelivr.net/pyodide/v0.23.4/full/"
            });
            window.pyodide = pyodide;
            await pyodide.loadPackage("numpy");
            await pyodide.loadPackage("pandas");
        }
    }

    setAPIKeys(keys) {
        this.apiKeys = keys;
        localStorage.setItem('openai_key', keys.openai);
        localStorage.setItem('serpapi_key', keys.serpapi);
    }
}

class CacheManager {
    constructor(sizeMB) {
        this.sizeMB = sizeMB;
        this.cache = new Map();
        this.currentSize = 0;
    }

    set(key, value) {
        const valueSize = new Blob([value]).size;
        if (this.currentSize + valueSize > this.sizeMB * 1024 * 1024) {
            this.clearOldest();
        }
        this.cache.set(key, value);
        this.currentSize += valueSize;
    }

    get(key) {
        return this.cache.get(key);
    }

    clearOldest() {
        if (this.cache.size === 0) return;
        const oldestKey = this.cache.keys().next().value;
        const oldestValue = this.cache.get(oldestKey);
        const oldestSize = new Blob([oldestValue]).size;
        this.cache.delete(oldestKey);
        this.currentSize -= oldestSize;
    }
}

// Initialisation
const darkgptAPI = new DarkGPT_API();
