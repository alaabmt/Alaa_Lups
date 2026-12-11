<?php

namespace App\Logging;

use Illuminate\Log\Logger;
use Monolog\LogRecord;

/**
 * Log processor (V1 §6.4): logs must never contain names, emails, phone numbers, codes,
 * tokens, passwords or health values. Known keys are replaced and email-like / phone-like
 * strings in messages are masked. This is a safety net, not a licence to log PII.
 */
final class RedactSensitiveData
{
    private const KEYS = '/(pass(word)?|email|e-mail|name|phone|mobile|dob|birth|code|otp|token|secret|key|body|journal|note|story|answer|response|score|address|emirates)/i';

    public function __invoke(Logger $logger): void
    {
        foreach ($logger->getHandlers() as $handler) {
            $handler->pushProcessor(fn (LogRecord $record) => $record->with(
                message: self::maskString($record->message),
                context: self::maskArray($record->context),
                extra: self::maskArray($record->extra),
            ));
        }
    }

    public static function maskString(string $value): string
    {
        $value = preg_replace('/[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}/i', '[email]', $value);

        return preg_replace('/\+?\d[\d\s\-]{7,}\d/', '[number]', $value);
    }

    public static function maskArray(array $data): array
    {
        foreach ($data as $key => $value) {
            if (is_string($key) && preg_match(self::KEYS, $key) && ! ($value instanceof \Throwable)) {
                $data[$key] = '[redacted]';
            } elseif (is_array($value)) {
                $data[$key] = self::maskArray($value);
            } elseif (is_string($value)) {
                $data[$key] = self::maskString($value);
            }
        }

        return $data;
    }
}
