# Frontend – Predicción de precio de vivienda

Formulario simple en Next.js (App Router) que consume la API de predicción de precios de
vivienda desplegada en Render: `https://api-prediccion-viviendas.onrender.com`.

## Requisitos

- Node.js 18.18+ (recomendado 20 LTS)
- npm

## Desarrollo local

```bash
npm install
cp .env.local.example .env.local   # ajusta NEXT_PUBLIC_API_URL si es necesario
npm run dev
```

Abre http://localhost:3000

## Estructura

```
app/
  layout.js       # layout raíz (lang="es", metadata, importa globals.css)
  page.js          # página principal, renderiza <PredictionForm />
  globals.css      # estilos de toda la app
components/
  PredictionForm.jsx  # formulario principal: carga /opciones, envía /predict
  Combobox.jsx        # buscador dependency-free para el campo "inmobiliaria" (278 opciones)
lib/
  api.js           # cliente HTTP: URL base, timeout de 45s, manejo de errores
```

## Despliegue en Vercel

1. **Sube el proyecto a un repositorio Git** (GitHub, GitLab o Bitbucket). Ejemplo con GitHub CLI:

   ```bash
   cd frontend-prediccion-viviendas
   git init
   git add .
   git commit -m "Frontend inicial - predicción de precio de vivienda"
   gh repo create frontend-prediccion-viviendas --private --source=. --push
   ```

   (Si no tienes `gh`, crea el repo manualmente en GitHub y sigue las instrucciones de
   `git remote add origin ...` que te da la interfaz.)

2. **Importa el repo en Vercel**: https://vercel.com/new → selecciona el repositorio →
   Vercel detecta automáticamente que es un proyecto Next.js (no requiere configuración
   adicional de build).

3. **Configura la variable de entorno** antes de desplegar (o justo después, y vuelve a
   desplegar):

   - Project Settings → Environment Variables
   - Nombre: `NEXT_PUBLIC_API_URL`
   - Valor: `https://api-prediccion-viviendas.onrender.com`
   - Entornos: Production, Preview y Development

4. **Deploy**. Vercel construye con `next build` y publica automáticamente.

## Notas importantes

- **Cold start de Render (plan free)**: si la API lleva ~15 minutos sin recibir tráfico,
  Render "duerme" el servicio y la primera petición puede tardar 20-50 segundos en
  responder mientras el contenedor arranca de nuevo. El formulario ya contempla esto:
  usa un timeout de 45s y, si pasan más de 4s sin respuesta, muestra el aviso
  "el servidor se está reactivando" para que el usuario no piense que la página se
  congeló. Si esto molesta en producción, la solución de fondo es pasar a un plan de
  pago de Render (o cualquier proveedor sin cold start) — no hay nada que el frontend
  pueda hacer para evitarlo del todo.

- **Campo "moneda" del backend**: la API responde `"moneda": "COP"` (pesos colombianos),
  pero los datos (`municipio`) corresponden a comunas de la Región Metropolitana de
  Chile, es decir, el modelo parece entrenado con datos en pesos chilenos (CLP). El
  frontend **no** fuerza la moneda: muestra literalmente el valor de `resultado.moneda`
  que devuelve la API, para no introducir una suposición incorrecta desde el cliente.
  Recomendación: revisar y corregir esa etiqueta en `main.py` (el backend) si en efecto
  los datos están en CLP — es una corrección de una línea allí, no en el frontend.

- **Campo "inmobiliaria"**: es opcional. Si se deja vacío, el frontend envía
  `"Desconocido"` (el valor por defecto que espera el backend), aunque ese texto no
  aparece en la lista de 278 inmobiliarias de `/opciones` — es un valor "comodín", no
  una opción real del dataset.
