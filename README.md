# Moko · Landing Page

Landing page de **Moko** estructurada como proyecto modular en **React + Vite + TypeScript + Tailwind CSS**, lista para editar, subir a GitHub y desplegar en Vercel.

## Estructura del proyecto

- `src/config/siteConfig.ts` — **Archivo principal para editar la web**: textos, enlaces, email de contacto, endpoint de la lista de espera, gestos, pasos, juegos, pestañas, burbujas de voz y textos legales.
- `src/components/` — Cada sección de la landing separada en su propio componente (`Hero`, `MovesSection`, `HowToPlaySection`, `GamesSection`, `WhoSection`, `VoiceAndPrivacySection`, `PremiumSection`, `FinalCta`, `StickyBar`, `MokoLogo`).
- `src/index.css` — Estilos globales, fuentes locales (`Lilita One` y `Fredoka`), colores, animaciones y utilidades de Tailwind.
- `public/images/` y `public/fonts/` — Imágenes WebP y fuentes WOFF2 extraídas como archivos estáticos para cargar rápido y poder reemplazarlas fácilmente.
- `vercel.json` — Configuración lista para desplegar en Vercel.

## Cómo editar la página

1. Abre `src/config/siteConfig.ts` para cambiar cualquier texto, enlace o juego.
2. Para sustituir una ilustración, reemplaza el archivo correspondiente en `public/images/` manteniendo el mismo nombre o actualiza su ruta en `siteConfig.ts`.
3. Para conectar la lista de espera de **Moko Premium** a Formspree, Brevo o tu API, indica la URL en `waitlistEndpoint` (en `siteConfig.ts`) o en la variable de entorno `VITE_WAITLIST_ENDPOINT` en Vercel. Si se deja vacía, el formulario abre el cliente de correo del usuario.

## Desarrollo local

```bash
npm install
npm run dev
```

Para comprobar que la versión de producción compila correctamente:

```bash
npm run build
npm run preview
```

## Subir a GitHub y desplegar en Vercel

1. **GitHub:** Usa el botón de GitHub del chat o crea un repositorio nuevo en GitHub y sube este proyecto (`git init`, `git add .`, `git commit -m "Landing Moko"`, `git push`).
2. **Vercel:** Entra en [vercel.com](https://vercel.com), pulsa **Add New → Project**, importa tu repositorio de GitHub y haz clic en **Deploy**. Vercel detectará automáticamente Vite y usará `vercel.json`.
3. **Variables opcionales en Vercel:** Si prefieres no poner el email o el endpoint en el código, añade `VITE_GAME_URL`, `VITE_CONTACT_EMAIL`, `VITE_WAITLIST_ENDPOINT` y `VITE_PRIVACY_URL` en *Settings → Environment Variables*.
