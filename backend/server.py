from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json

app = Flask(__name__)
CORS(app)

# Chargement des clés API depuis un fichier (plus sécurisé que localStorage)
def load_api_keys():
    try:
        with open('backend/api_keys.json', 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        return {"openai": None, "serpapi": None}

api_keys = load_api_keys()

@app.route('/api/execute', methods=['POST'])
def execute():
    data = request.json
    command = data.get('command', '')

    if not command:
        return jsonify({"error": "Aucune commande fournie"}), 400

    # Logique d'exécution (à implémenter selon vos besoins)
    # Exemple: Appel à une API externe ou traitement local
    result = f"Résultat de l'exécution: {command} (simulé)"

    return jsonify({"result": result})

@app.route('/api/config', methods=['POST'])
def config():
    data = request.json
    api_keys.update(data)
    with open('backend/api_keys.json', 'w') as f:
        json.dump(api_keys, f)
    return jsonify({"status": "Configuration sauvegardée"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
