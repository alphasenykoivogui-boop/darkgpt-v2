import os

# Configuration des clés API (à remplir manuellement ou via un fichier sécurisé)
OPENAI_API_KEY = os.getenv('OPENAI_API_KEY') or None
SERPAPI_KEY = os.getenv('SERPAPI_KEY') or None

# Configuration du cache
CACHE_SIZE_MB = 100  # Taille maximale du cache en MB
