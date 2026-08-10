# 🏆 LigaPro

Gestor de torneos deportivos: agrega equipos, registra resultados y sigue la
**tabla de posiciones calculada automáticamente**.
Proyecto de **Cristian Raul Alcides Nelson** · Matrícula **24-MISN-2-035**.

> 📝 **Nota para el profesor:** el despliegue se realizó en **Vercel** porque se
> agotó el crédito/intentos del plan gratuito de **Railway**. Vercel es también una
> plataforma profesional de despliegue continuo conectada a GitHub, ampliamente
> usada en la industria para aplicaciones web.

## ✨ Funciones

- Agregar y eliminar equipos del torneo
- Registrar resultados de partidos (local vs visitante)
- **Tabla de posiciones automática**: PJ, PG, PE, PP, diferencia de goles y puntos
- Ordenamiento por puntos, luego por diferencia de goles (reglas reales del fútbol)
- Historial de partidos jugados
- Los datos se guardan en tu navegador (no se pierden al recargar)

## 🛠️ Tecnologías

| Capa | Tecnología | Por qué |
|------|-----------|---------|
| Interfaz | HTML + CSS + JavaScript | Carga instantánea, funciona en cualquier móvil |
| Datos | localStorage del navegador | Sin servidor ni base de datos externa; ideal para Vercel |
| Hosting | **Vercel** | Despliegue automático desde GitHub, CDN global |

Es una **aplicación del lado del cliente (client-side)**: toda la lógica corre en el
navegador, por eso es ultrarrápida y encaja perfecto con el modelo de despliegue de Vercel.

## ▶️ Probar en tu computadora

No necesita instalar nada: **haz doble clic en `index.html`** y se abre en tu navegador.
(O doble clic en `ABRIR-LIGAPRO.bat`.)

## 🚀 Desplegar en Vercel (paso a paso)

### 1. Subir el proyecto a GitHub
```bash
git init
git add .
git commit -m "Primera version de LigaPro"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/ligapro.git
git push -u origin main
```

### 2. Desplegar en Vercel
1. Entra a https://vercel.com e inicia sesión con **GitHub**.
2. Clic en **Add New… → Project**.
3. Selecciona el repositorio **`ligapro`** e importa.
4. En "Framework Preset" deja **Other** (es un sitio estático). No hace falta configurar nada más.
5. Clic en **Deploy**. En unos segundos Vercel te da una URL como
   `https://ligapro.vercel.app`. ¡Lista y en línea! 🎉

> Cada vez que hagas `git push`, Vercel vuelve a desplegar la app automáticamente.

### 🎥 Tutoriales recomendados (YouTube)
- *"Desplegar un sitio estático en Vercel desde GitHub"*
- *"Vercel deploy HTML CSS JavaScript tutorial"*

## 📄 Licencia

MIT
