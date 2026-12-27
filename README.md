[README.md](https://github.com/user-attachments/files/36882340/README.md)
# Scam Check Nepal v3
Run: set DATABASE_URL (PostgreSQL), STAFF_KEY, MANAGER_KEY, RECEIVER_ID (your account), DATABASE_SSL=true for Supabase; then `npm install && npm start`, open http://localhost:8000. Tests: `npm test`.
Statement CSV columns: reference, amount, date (YYYY-MM-DD HH:MM, Nepal time), status (optional, default success). Import only real bank exports.
Flow: upload → image analysis → OCR → duplicate → matching → risk score → saved case.
Not built yet (guide): MySQL, Redis worker, Nginx/Docker, user accounts with 2FA, multi-shop, live provider APIs and webhooks, QR/link checks, analytics, exports, audit log, encrypted storage. NRB data is never used to verify payments.

v6: NRB rates and eSewa/Khalti lookup were removed; ignore any mention of them or their keys above.
