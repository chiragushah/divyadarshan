# WhatsApp setup for muhurat messages (official Cloud API)

## Env vars (Vercel + GitHub)
Vercel: WHATSAPP_TOKEN, WHATSAPP_PHONE_ID, WHATSAPP_VERIFY_TOKEN, WHATSAPP_APP_SECRET, CRON_SECRET,
optional WHATSAPP_TEMPLATE_DIGEST (default muhurat_daily), WHATSAPP_TEMPLATE_ALERT (default muhurat_alert), WHATSAPP_TEMPLATE_LANG (default en).
GitHub repo secrets: APP_URL (https://divyadarshanam.org), CRON_SECRET (same value as Vercel).

## Webhook
Callback URL: https://divyadarshanam.org/api/whatsapp/webhook, verify token = WHATSAPP_VERIFY_TOKEN, subscribe to `messages`.
Replying STOP switches a number off.

## Template 1: muhurat_daily (category: Utility, language: English)
🕉️ Panchang for {{1}} in {{2}}

🌙 Tithi: {{3}}
⭐ Nakshatra: {{4}}
✅ Abhijit Muhurat: {{5}}
⚠️ Rahu Kaal (avoid new work): {{6}}
🟢 Best slots: {{7}}

Reply STOP to unsubscribe.
Footer: DivyaDarshanam

Samples: Sunday, 29 November | Pune | Krishna Shashthi till 01:46 AM, 30 Nov | Pushya till 10:59 AM | 12:00 PM-12:44 PM | 04:32 PM-05:56 PM | 11:27 AM-12:22 PM (Jupiter)

## Template 2: muhurat_alert (category: Utility, language: English)
🕉️ {{1}}: {{2}} ({{5}})
Rating: {{3}}
Good for: {{4}}

Reply STOP to unsubscribe.

Samples: Abhijit Muhurat begins | 12:00 PM-12:44 PM | Excellent | Any important new beginning | Pune

## Test
curl -H "Authorization: Bearer $CRON_SECRET" "https://divyadarshanam.org/api/cron/muhurat-dispatch?test=9198XXXXXXXX"
(Without credentials it dry-runs and logs the payload. While the app is in test mode, the number must be added as a test recipient in Meta.)
