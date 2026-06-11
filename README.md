# Recetas8

Aplicación para generar recetas con IA basándose en los ingredientes que tienes disponibles.

## Configuración rápida

### 1. Obtén tu API Key de OpenRouter

1. Ve a https://openrouter.ai/keys
2. Crea una cuenta y genera una API Key
3. Copia la clave (empieza con `sk-or-v1...`)

### 2. Configura tu API Key

Crea un archivo `.env` en la raíz del proyecto:

```
VITE_OPENROUTER_API_KEY=sk-or-v1-TU_CLAVE_AQUI
```

### 3. Instala dependencias y ejecuta

```bash
npm install
npm run dev
```

Listo. Abre http://localhost:5173

## Cómo funciona

- El frontend llama directamente a la API de OpenRouter — no hay servidor backend.
- El usuario agrega ingredientes → presiona "Generar con IA" → OpenRouter devuelve 4 recetas en JSON.
- No se usa base de datos; todo vive en el estado de React.
- La carpeta `server/` ya no se usa. Puedes ignorarla o borrarla.
