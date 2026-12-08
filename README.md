# Recursos Ciberhumanos — Digitalización y Formación Profesional (2027)

Aplicación web progresiva (PWA) instalable en móvil y escritorio que reúne las fichas y enlaces directos a los 7 bots del curso: **Nexi**, **Empati**, **Clariti**, **Creati Alpha**, **Creati Beta**, **Meikeri** y **Harmoni**.

## Publicar en GitHub Pages

El proyecto incluye el flujo automático `.github/workflows/deploy.yml`, que detecta la ruta del repositorio (`https://tu-usuario.github.io/tu-repositorio/`) y configura la PWA automáticamente.

1. Sube este código a un repositorio de GitHub en la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "Publicar PWA Recursos Ciberhumanos"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```
2. En GitHub, abre **Settings → Pages**.
3. En **Build and deployment → Source**, elige **GitHub Actions**.
4. Espera ~1 minuto a que termine el workflow **Publicar en GitHub Pages** y abre la URL pública resultante desde el móvil o el navegador para instalarla.
