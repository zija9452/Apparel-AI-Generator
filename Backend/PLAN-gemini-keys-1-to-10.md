# PLAN: Gemini keys 1 se 10 tak

**Date:** 2026-11-20
**Status:** ⬜ Sirf plan hai, code nahi badla

---

## Model (nahi badlega)

- **Model:** `gemini-3.1-flash-lite` (`Backend/main.py:92`, `GEMINI_MODEL_NAME`)
- **Endpoint:** Gemini ka OpenAI-compatible URL `https://generativelanguage.googleapis.com/v1beta/openai/` (`main.py:93`), OpenAI Agents SDK ke through
- **Rate (paid):** $0.25 input / $1.50 output, har 1M tokens par (ai.google.dev/pricing, 2026-11-20)
- **Andaza:** 1000 queries roz par ~$20 se $80 mahina (aam case ~$40)
- `Backend/format.py:45` mein `gemini-2.0-flash` likha hai, lekin yeh file import nahi hoti, is liye use nahi hota.
- Saare projects par billing on hai, is liye saari keys paid tier par chalti hain.

---

## Kya badlega

| Cheez | Abhi | Naya |
|---|---|---|
| Key names | `GEMINI_API_KEY`, `GEMINI_API_KEY1`–`GEMINI_API_KEY4` (5 keys) | `GEMINI_API_KEY1`–`GEMINI_API_KEY10` (10 keys) |
| Pehli key | `GEMINI_API_KEY` | `GEMINI_API_KEY1` |
| Keys | purani | nayi keys (har project ki apni, billing on) |

Rotation ka logic wahi rahega (`_run_agent`): key 1 se shuru hoga, aur key quota/auth se fail hui to agli key try hogi. Jis key ne jawab diya, agli query wahin se shuru hogi.

---

## Files jo badlengi

1. **`Backend/main.py:67`** (`_gemini_api_keys`)
   - `names = ["GEMINI_API_KEY"] + [f"GEMINI_API_KEY{i}" for i in range(1, 5)]`
   - Naya: `names = [f"GEMINI_API_KEY{i}" for i in range(1, 11)]`
   - `main.py:80` ka error message: `"GEMINI_API_KEY1 not set in environment"`
   - Docstring (`main.py:59`) update karna.
2. **`Backend/deploy-cloudrun.ps1:81`** ⚠️ Is regex ko zaroor badalna hai.
   - Abhi: `GEMINI_API_KEY\d?`. Yeh sirf ek digit pakadta hai, isliye **`GEMINI_API_KEY10` deploy mein nahi jayegi**.
   - Naya: `GEMINI_API_KEY\d{1,2}`
3. **`Backend/.env`**: `GEMINI_API_KEY1=` se `GEMINI_API_KEY10=` tak nayi keys likhni hain. Purani `GEMINI_API_KEY=` wali line hatani hai.
4. **Cloud Run env** (`apparel-cloud-api`):
   - 10 nayi vars set karni hain.
   - Purani `GEMINI_API_KEY` ko `--remove-env-vars GEMINI_API_KEY` se hatana hai.
5. **Docs**: `DEPLOYMENT_PLAN.md:76`, `Backend/PENDING-gemini-keys.md` (on/off commands), `Backend/backendeployment.md`, `RELEASE.md:70` mein naam update karne hain.

`Backend/format.py` mein bhi `GEMINI_API_KEY` hai, lekin yeh file kahin import nahi hoti, isliye ise chhor sakte hain.

---

## Edge cases

- **Purani `GEMINI_API_KEY` reh gayi:** Naye code mein yeh parhi hi nahi jayegi. Agar `KEY1` khali hui aur baaki bhi khali hon, to app boot nahi karegi (`RuntimeError`). Deploy se pehle `.env` check kar lein.
- **Beech ki key khali ho** (maslan `KEY4` na ho): use skip kar ke baaki chal jayengi. Yeh theek hai.
- **Ek hi key do baar likhi ho:** woh ek gini jayegi (duplicate drop), jaisa abhi hota hai.
- **Ghalat/expired/banned key:** Neeche wala hissa dekhein ("Kharab key par bhi agli key").
- **Bill:** jab tak `KEY1` chalti rahegi, sara kharcha usi ke project par aayega. Baqi keys sirf backup hain.

---

## Kharab key par bhi agli key (ghalat / expired / banned)

**Masla abhi:** `_is_key_failure` (`main.py:121-137`) sirf 401/403/429 aur quota par agli key try karta hai. Gemini ghalat ya expired key par **HTTP 400** deta hai (`"Please pass a valid API key"`, `INVALID_ARGUMENT`). Is par rotation nahi hoti:
- Backend 500 bhejta hai (`main.py:1322-1324`).
- Frontend par aata hai: *"Could not build a plan from this order sheet…"*, jaise sheet mein ghalti ho.
- Baqi 9 theek keys try hi nahi hotin.

**Naya rule: in sab par agli key try ho:**

| Halat | Gemini kya deta hai | Abhi rotate? | Naya |
|---|---|:---:|:---:|
| Quota khatam | 429 / `RESOURCE_EXHAUSTED` | ✅ | ✅ |
| Key ka access nahi | 401 / 403 / `PERMISSION_DENIED` | ✅ | ✅ |
| Ghalat key | 400 + `API_KEY_INVALID` / "API key not valid" / "Please pass a valid API key" | ❌ | ✅ |
| Expired key | 400 + "API key expired" | ❌ | ✅ |
| Account/project banned ya suspended | 403 `PERMISSION_DENIED` / `CONSUMER_SUSPENDED` | ✅ (403) | ✅ (text bhi check) |
| Billing band / project disabled | 403 ya 400 `SERVICE_DISABLED` / `BILLING_DISABLED` | sirf 403 | ✅ |
| **Prompt/schema ki ghalti** | 400 `INVALID_ARGUMENT` (key wala text nahi) | ❌ | ❌ **(waisa hi rahega)** |

**Zaroori:** Har 400 par rotate **nahi** karna. Sirf woh 400 jis ke text mein key/billing wale alfaaz hon (`api_key_invalid`, `api key not valid`, `valid api key`, `api key expired`, `consumer_suspended`, `service_disabled`, `billing`). Warna ghalat order sheet 10 keys par 10 baar fail hogi aur der lagegi.

**Kya badlega (sirf `Backend/main.py`):**
1. `_is_key_failure()` mein upar wali text list add karni hai (lowercase match, jaise abhi `quota` hota hai).
2. Log mein key ka number aur wajah aaye, taake pata chale kaunsi key badalni hai:
   `Gemini key 3 of 10 unusable (invalid/expired) - trying the next one`
   Key ki value kabhi log nahi karni.
3. **Saari keys fail hon:** Abhi message hai *"Daily limit reached… try again tomorrow"*. Agar keys kharab hon to yeh ghalat hai, kyunke kal bhi theek nahi hoga.
   - Backend 503 ke `detail` mein wajah alag rakhe: `quota` ya `keys_invalid`.
   - Frontend (`Frontend/my-app/app/api/plan/route.ts:80`) quota par wahi message dikhaye, aur kharab keys par: *"Planning service is not available right now. Please report it."*
   - ⚠️ Is hisse ke liye **Vercel deploy** bhi chahiye. Agar sirf backend change karna hai to frontend ka message waisa hi rahega.

**Edge cases:**
- **Kharab key har query par aik attempt khaye gi?** Nahi. Jis key ne jawab diya, agli query wahin se shuru hoti hai (`_gemini_key_index`), is liye kharab key baar baar try nahi hogi. Lekin server restart ke baad phir `KEY1` se shuru hoga. Agar `KEY1` hi banned hai to har restart ke baad pehli query mein ek fail attempt lagega. Yeh chalega, lekin `.env` se woh key hata dena behtar hai.
- **Rotation se request lambi:** 10 kharab keys = 10 tez fail. Har fail kuch milliseconds ka hai, is liye masla nahi.
- **Account ban hone par:** agar saari keys ek hi Google account ke projects ki hain, to ban se saari ek saath jayengi. Kam az kam 2-3 keys alag account ki rakhna behtar hai.

---

## Check (kaam ke baad)

- [ ] `.env` mein sirf `KEY1`–`KEY10` hain. App local par boot hoti hai.
- [ ] Ek `/plan` request chalti hai, aur log mein koi "key unusable" warning nahi aati.
- [ ] `KEY1` ko jaan-bujh kar ghalat (`abc123`) karke test karein: request `KEY2` par chali jaye, aur log mein "key 1 of 10 unusable" aaye.
- [ ] Saari keys ghalat karke test karein: frontend par "Planning service is not available" aaye, "Daily limit" nahi.
- [ ] Ghalat order sheet (kharab Excel) bhejein: sirf **ek** attempt ho, keys rotate na hon.
- [ ] `deploy-cloudrun.ps1` chala kar Cloud Run revision env mein `GEMINI_API_KEY10` maujood ho.
- [ ] Cloud Run env mein purani `GEMINI_API_KEY` na ho.
