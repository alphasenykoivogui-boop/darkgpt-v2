import json
import os
from datetime import datetime, timedelta

class CacheManager:
    def __init__(self, size_mb):
        self.size_mb = size_mb
        self.cache_file = 'backend/cache.json'
        self.max_size = size_mb * 1024 * 1024  # Convertir en octets
        self.load_cache()

    def load_cache(self):
        if os.path.exists(self.cache_file):
            with open(self.cache_file, 'r') as f:
                self.cache = json.load(f)
        else:
            self.cache = {}

    def save_cache(self):
        with open(self.cache_file, 'w') as f:
            json.dump(self.cache, f)

    def get(self, key):
        if key in self.cache:
            return self.cache[key]['value']
        return None

    def set(self, key, value):
        current_size = sum(len(json.dumps(item['value']).encode('utf-8')) for item in self.cache.values())
        value_size = len(json.dumps(value).encode('utf-8'))

        # Suppression des anciens éléments si le cache est plein
        while current_size + value_size > self.max_size and len(self.cache) > 0:
            oldest_key = min(self.cache.keys(), key=lambda k: self.cache[k]['timestamp'])
            oldest_size = len(json.dumps(self.cache[oldest_key]['value']).encode('utf-8'))
            del self.cache[oldest_key]
            current_size -= oldest_size

        self.cache[key] = {
            'value': value,
            'timestamp': datetime.now().isoformat()
        }
        self.save_cache()

    def clear(self):
        self.cache = {}
        self.save_cache()
