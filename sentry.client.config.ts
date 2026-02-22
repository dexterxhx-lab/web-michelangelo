import * as Sentry from '@sentry/nextjs';

Sentry.init({
    // Se tomará de la variable SENTRY_DSN o NEXT_PUBLIC_SENTRY_DSN en Vercel
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

    // Performance Monitoring
    tracesSampleRate: 1.0, // Solo para el lanzamiento. Luego reducir a 0.1 en prod.

    // Replay
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,

    integrations: [
        Sentry.replayIntegration({
            maskAllText: true,
            blockAllMedia: true,
        }),
    ],
});
