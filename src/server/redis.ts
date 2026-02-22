/**
 * Redis Connection — Configuración para BullMQ
 *
 * IMPORTANTE: BullMQ bundlea su propio ioredis internamente.
 * Para evitar conflictos de tipos, usamos la URL directamente
 * en lugar de pasar una instancia IORedis.
 *
 * Referencia: https://docs.bullmq.io/guide/connections
 */

import { ConnectionOptions } from 'bullmq'

const REDIS_URL = process.env.REDIS_URL ?? 'redis://localhost:6379'

function parseRedisUrl(url: string): ConnectionOptions {
    try {
        const parsed = new URL(url)
        return {
            host: parsed.hostname,
            port: parseInt(parsed.port || '6379', 10),
            password: parsed.password || undefined,
            db: parseInt(parsed.pathname.slice(1) || '0', 10),
            maxRetriesPerRequest: null,
            enableReadyCheck: false,
        }
    } catch {
        return {
            host: 'localhost',
            port: 6379,
            maxRetriesPerRequest: null,
            enableReadyCheck: false,
        }
    }
}

export const redisConnection: ConnectionOptions = parseRedisUrl(REDIS_URL)
