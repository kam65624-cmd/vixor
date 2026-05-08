/**
 * VIXOR Instrumentation
 * Used for server-side initialization (Redis, Background Jobs, etc.)
 * Requires experimental.instrumentationHook: true in next.config.mjs
 */

export async function register() {
    // Only run on the server side
    if (process.env.NEXT_RUNTIME === 'nodejs') {
        const { backgroundJobsService } = await import('./src/services/background-jobs.service');
        const { telegramService } = await import('./src/services/integrations/telegram.service');

        console.log('[Instrumentation] Initializing server-side services...');

        try {
            await backgroundJobsService.init();
            console.log('[Instrumentation] Background jobs initialized');

            // T6: Start Telegram Signal Bridge
            await telegramService.initSignalBridge();
            console.log('[Instrumentation] Telegram Signal Bridge initialized');
        } catch (error) {
            console.error('[Instrumentation] Failed to start background jobs:', error);
        }
    }
}
