# Recetas8

Aplicación para generar recetas con IA basándose en los ingredientes que tienes disponibles.

## Configuración rápida

### 1. Obtén tu API Key de Gemini (gratis)

1. Ve a https://aistudio.google.com/app/apikey
2. Inicia sesión con tu cuenta de Google
3. Haz clic en **Create API Key**
4. Copia la clave (empieza con `AIzaSy...`)

### 2. Configura tu API Key

Crea un archivo `.env` en la raíz del proyecto:

```
VITE_GEMINI_API_KEY=AIzaSy_TU_CLAVE_AQUI
```

### 3. Instala dependencias y ejecuta

```bash
npm install
npm run dev
```

Listo. Abre http://localhost:5173

## Cómo funciona

- El frontend llama directamente a la API de Gemini (Google) — no hay servidor backend.
- El usuario agrega ingredientes → presiona "Generar con IA" → Gemini devuelve 4 recetas en JSON.
- No se usa base de datos; todo vive en el estado de React.
- La carpeta `server/` ya no se usa. Puedes ignorarla o borrarla.
