const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export async function generateRecipes(ingredients) {
  const ingredientList = ingredients.join(', ');

  const prompt = `Eres un chef profesional experto en cocina internacional. 
Tu tarea es generar recetas creativas y deliciosas basadas en los ingredientes que el usuario tiene disponibles.

REGLAS:
- Genera exactamente 4 recetas variadas (diferentes tipos de plato: entrada, principal, postre, snack, etc.)
- Cada receta debe usar AL MENOS 2 de los ingredientes proporcionados
- Puedes asumir que el usuario tiene ingredientes básicos de despensa (sal, pimienta, aceite, agua)
- Las recetas deben ser realistas y fáciles de seguir
- Responde SIEMPRE en español
- NO uses emojis en ninguna parte de la respuesta

Responde ÚNICAMENTE con un JSON válido con la siguiente estructura (sin markdown, sin backticks, solo JSON puro):
{
  "recipes": [
    {
      "id": 1,
      "name": "Nombre de la receta",
      "description": "Descripción breve y apetitosa de la receta",
      "difficulty": "Fácil|Media|Difícil",
      "prepTime": "15 min",
      "cookTime": "30 min",
      "servings": 4,
      "category": "Entrada|Principal|Postre|Snack|Sopa|Ensalada",
      "usedIngredients": ["ingrediente1", "ingrediente2"],
      "additionalIngredients": ["ingrediente extra necesario"],
      "steps": [
        "Paso 1: descripción detallada",
        "Paso 2: descripción detallada"
      ],
      "tips": "Consejo o variación opcional"
    }
  ]
}

Tengo estos ingredientes en mi nevera: ${ingredientList}. 
Genera 2 recetas variadas que pueda preparar con estos ingredientes.`;

  const response = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.8,
        maxOutputTokens: 3000,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    if (response.status === 400 || response.status === 401)
      throw new Error('API key de Gemini inválida. Revisa tu archivo .env');
    if (response.status === 429)
      throw new Error('Se ha excedido el límite de la API. Intenta más tarde.');
    throw new Error(err?.error?.message || 'Error al contactar la API de Gemini.');
  }

  const data = await response.json();

  // Gemini 2.5 puede devolver múltiples partes; buscar la que tenga el JSON
  const parts = data.candidates?.[0]?.content?.parts || [];
  const text = parts
    .map(p => p.text || '')
    .join('')
    .trim();

  try {
    return JSON.parse(text);
  } catch {
    // Si viene envuelto en ```json ... ``` o tiene texto extra, extraer el objeto
    const match = text.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error('La respuesta de la IA no fue válida. Intenta de nuevo.');
  }
}
