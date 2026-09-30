# Project Architecture Rules

- Validate every lead field in the browser and again in `/api/public/notify-lead`; the server must reject incomplete submissions so direct API calls cannot create partial leads.