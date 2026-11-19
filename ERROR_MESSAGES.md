# Screen par error, asal wajah kya hai

**Date:** 2026-11-19
**File:** `Frontend/my-app/app/api/plan/route.ts`

Designer ki screen par AI / Gemini ka naam kabhi nahi aata. Backend (Cloud Run)
ka asal error screen ki jagah **Vercel ke Logs** mein jata hai.

---

## Screen pe kya dikhta hai → asal mein kya hua

| Screen par message | HTTP | Asal wajah | Kya karna hai |
|---|---|---|---|
| **Daily limit reached. Access is full for today - try again tomorrow.** | 503 | Saari Gemini keys ka quota khatam (ya keys `DISABLED` / ghalat). Kabhi kabhi Cloud Run khud overload par bhi 503 deta hai. | Agle din quota wapas aa jata hai. Abhi chahiye to Cloud Run par nayi Gemini key add karo. |
| **Could not build a plan from this order sheet. Try again, and if it keeps failing, report it.** | 500 (ya koi aur 5xx) | Backend ke andar crash: Gemini key set nahi, Gemini ka koi aur error, ya code ka bug. | Vercel Logs mein asal error padho (neeche). |
| **The planning service is not reachable. Try again in a moment.** | 502 | Vercel, Cloud Run tak pahunch hi nahi saka (service band, URL ghalat, network). | Cloud Run service chal rahi hai ya nahi dekho. Vercel mein `CLOUD_API` sahi hai? |
| Koi aur specific message (Excel ke baare mein) | 4xx | Order sheet ya form ki ghalti. Ye backend ka asal message hai, waise hi dikhaya jata hai. | Message mein jo likha hai wo theek karo. |
| **Missing or invalid API key.** | 401 | Vercel ka `CLOUD_API_KEY` aur Cloud Run ka `CLOUD_API_KEY` match nahi karte. | Dono jagah ek hi value rakho, phir Vercel redeploy. |

---

## Asal error kaise dekhein

1. **Vercel** → project kholo → upar **Logs** tab.
2. Search box mein likho: `/plan upstream`
3. Har line aisi hogi:
   ```
   /plan upstream 503: {"detail":"All 5 Gemini API keys are out of quota ..."}
   ```
   - `503` / `500` = backend ka status
   - `detail` = backend ka asal message (yahan Gemini ka naam hota hai, screen par nahi)

Aur detail chahiye to **Google Cloud Console** → Cloud Run → `apparel-cloud-api` → **Logs**.
Wahan `Planning failed` (poora Python traceback) ya `Gemini key N of M unusable` milega.

---

## Yaad rakhne wali baatein

- Ye chhupana **sirf 5xx** errors par hai. 4xx (Excel wale) messages waise hi screen par jaate hain.
- Message badalna ho to `route.ts` mein `upstream.status >= 500` wala block dekho.
- Vercel ke Logs thode din hi rakhta hai (free plan par kam). Purana error chahiye to Cloud Run ke Logs dekho.
- 2026-11-19 tak Cloud Run par Gemini keys **set aur chal rahi hain**. (Purana note
  `Backend/PENDING-gemini-keys.md` kehta hai ke 2026-09-21 ko DISABLED thi - wo ab purani baat hai.)
  Agar achanak har request par "Daily limit reached" aane lage, to pehle Cloud Run ki keys dekho.
