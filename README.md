# Carsharing — Odovzdanie vozidla s poškodením

Druhý prototyp pre predmet Používateľské rozhrania a používateľský zážitok (TUKE FEI).

## Spustenie

Vyžaduje Node.js 22.12+ a pnpm.

```sh
pnpm install
pnpm dev
```

Otvorte adresu vypísanú v termináli (predvolene `http://localhost:8443`).
`pnpm exec tsc --noEmit` kontroluje typy, `pnpm build` vytvorí výstup v `dist/` a
`pnpm preview` ho zobrazí lokálne. Pri statickom nasadení nasmerujte neznáme
vnútorné cesty na `index.html`, aby fungovali priame odkazy.

## Demonštračné scenáre

| URL | Scenár |
| --- | --- |
| `/` | Alternatíva A: detailná a celková fotografia na samostatných obrazovkách. |
| `/demo/b` | Alternatíva B: obe fotografie na jednej obrazovke. |
| `/demo/pp02` | Pripravené hlásenie: odoslanie vyvolá simulovaný výpadok, opakované odoslanie z obrazovky chyby uspeje. |

V A aj B možno na obrazovke evidovaných poškodení zvoliť „Žiadne nové
poškodenie“. Úprava hlásenia vracia používateľa na výber oblasti v rovnakej
alternatíve a zachová pridané fotografie. V PP02 možno pred opakovaným odoslaním
prejsť na podporu a vrátiť sa do pôvodného chybového stavu.

## Štruktúra

- `src/App.tsx` — React Router a skupiny ciest jednotlivých scenárov.
- `src/flow.ts` — cesty, údaje vozidla a texty pre fotografie.
- `src/pages/` — obrazovky odovzdania, lokálny stav a fotografické formuláre.
- `src/components/UI.tsx` — hlavička, indikátor priebehu, akcie, karty a ilustrácie.
- `src/index.css` — farebné a typografické tokeny, základné štýly.
- `public/assets/` — pôvodné SVG ilustrácie z návrhu.

Fotografie, odoslanie a výpadok siete sú simulované. Rozpracované údaje ostávajú
v pamäti Reactu počas navigácie v scenári; obnovenie stránky založí nový stav.
Prototyp nemá backend, autentifikáciu ani sieťové odosielanie údajov.

odkaz na video: https://tukesk-my.sharepoint.com/:f:/r/personal/nikita_barna_student_tuke_sk/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fnikita%5Fbarna%5Fstudent%5Ftuke%5Fsk%2FDocuments%2FUX%203&share=cgpqSVbyc7l1QrVHHcptALX1EgUD540FpVA1IfOOkWGahJsLVw
