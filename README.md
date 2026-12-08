# Curio

App para iPhone que entrega lecturas breves de cultura general. Expo SDK 58, React Native 0.88,
TypeScript estricto, Expo Router y SQLite.

## Cómo funciona

1. Cada madrugada (3:17, con respaldos a las 5:43 y 7:11 hora de México), GitHub ejecuta `lecturas/generar.mjs`.
2. El programa busca material en Agencia SINC y NASA. Para los demás temas, o si ahí no hay nada, la
   IA propone asuntos y el contenido se toma del artículo real de Wikipedia.
3. Gemini redacta la lectura usando solo ese material. Después se comprueba: las citas y cifras deben
   existir en la fuente, y una segunda consulta descarta los párrafos sin respaldo.
4. El resultado se publica en `feed/`. La app descarga lo de los próximos tres días al abrirse y lo
   entrega en los horarios elegidos.

Las lecturas no pasan por revisión humana, y así lo indica la app.

## Configurar (una sola vez)

1. Crea una clave gratuita en https://aistudio.google.com/apikey, sin activar la facturación.
2. Crea en GitHub un repositorio **público** llamado `curio`, vacío. Si no es `JesusWor/curio`,
   cambia `src/config.ts`.
3. Sube el proyecto:

   ```powershell
   git init -b main
   git add .
   git commit -m "Curio"
   git remote add origin https://github.com/JesusWor/curio.git
   git push -u origin main
   ```

4. En el repositorio: Settings > Secrets and variables > Actions > New repository secret. Nombre:
   `GEMINI_API_KEY`. Valor: tu clave. Nunca la escribas en el código.
5. Pestaña Actions > Lecturas del día > Run workflow.

## Ejecutar la app

```powershell
npm ci
npx expo login
npm start
```

Otros comandos: `npm run check` (tipos, lint, formato y pruebas), `npm run web` (vista previa) y
`npm run lecturas` (genera lecturas en tu computadora; requiere un archivo `.env` con
`GEMINI_API_KEY=tu_clave`).

## Cambiar las fuentes

Edita `lecturas/fuentes.mjs`. Si Google retira un modelo, cambia la lista de `lecturas/gemini.mjs`.

## Decisiones técnicas

- iOS no garantiza tareas en segundo plano: la app descarga al abrirse y guarda tres días de
  reserva, con sus avisos ya programados.
- Las descargas caducan 15 días después de recibirse. Las guardadas se conservan, y las demás se
  pueden volver a descargar desde Explorar mientras sigan en el índice (las últimas 1,000).
- La clave de Gemini vive solo en GitHub; la app nunca la ve.
- Los textos derivados de Wikipedia conservan la licencia CC BY-SA 4.0.

`feed/registro.txt` explica qué pasó en la última ejecución.

## Instalar en el iPhone sin Expo Go

Actions > App para iPhone > Run workflow genera `Curio.ipa` sin firmar. Sideloadly lo firma con tu
Apple ID y lo instala. Con una cuenta gratuita hay que renovarlo cada 7 días.
