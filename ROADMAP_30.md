# AI HQ – 30-stegs färdigställandeplan

Detta är arbetsplanen för AI-WEBBYRÅN. Status gäller kod och verifiering, inte ambition. Ett steg markeras klart först när det är testat i den aktiva produktionsmiljön.

## A. Säker grund och ägarstyrning

1. **Separat AI HQ-projekt och databas** — KLART enligt befintlig projektkonfiguration.
2. **Inloggning via Supabase Auth** — KLART i befintlig dashboard.
3. **Ägarspärr med AI_HQ_OWNER_USER_ID** — KLART i befintlig backendkod.
4. **RLS på privata tabeller** — KLART enligt tidigare verifierad databasstatus.
5. **Begränsade behörigheter för inloggad ägare** — KLART enligt tillämpad migration.
6. **Hälsokontroll utan att exponera hemligheter** — IMPLEMENTERAD; behöver återtestas efter senaste ändringarna.
7. **Aktivitetslogg och säkra felmeddelanden** — DELVIS; felvägar och loggning behöver testas.

## B. AI-team och kostnadskontroll

8. **Åtta definierade teamroller** — KLART som arbetsroller och startjobb.
9. **Kö för AI-jobb** — KLART; åtta jobb har tidigare skapats i kön.
10. **Betald AI-körning med separat kostnadsbekräftelse** — IMPLEMENTERAD; ska förbli avstängd tills ägaren väljer det.
11. **Gratis arbetsläge utan OpenAI-anrop** — KODUTKAST I PR; inte produktionssatt eller verifierat ännu.
12. **Tydlig skillnad mellan mall och AI-genererat resultat** — INGÅR I PR; behöver verifieras i gränssnittet.
13. **Gransknings- och godkännandeflöde för resultat** — DELVIS; fullständiga godkännandeknappar och logik återstår.
14. **Automatiska tester för API, behörighet och jobbkörning** — ÅTERSTÅR.
15. **Backup-, återställnings- och driftskontroll** — ÅTERSTÅR.

## C. AI-WEBBYRÅN och första försäljningen

16. **Två tydliga webbpaket** — FÖRSTA INTERNT UTKAST SKAPAT; priser och villkor kräver ägarbeslut.
17. **Offertmall med omfattning, betalningsplan och avgränsningar** — ÅTERSTÅR.
18. **Demonstrationswebbplats för portfolio** — ÅTERSTÅR.
19. **Mobil-, tillgänglighets- och prestandagranskning av demon** — ÅTERSTÅR.
20. **Standardiserad webbplatsgranskning (mini-audit)** — ÅTERSTÅR.
21. **Metod för att hitta företag med verifierbara webbplatsbehov** — ARBETSUPPLÄGG FINNS I JOBBUNDERLAG; praktisk research återstår.
22. **Privat prospektregister med källa och verifieringsbevis** — GRUND FINNS; riktiga verifierade prospekt återstår.
23. **Personliga kontaktutkast baserade på verifierade observationer** — ÅTERSTÅR.
24. **Manuell säljuppföljning och pipeline** — ÅTERSTÅR.

## D. Leverans, ekonomi och återinvestering

25. **Kundavtal och leveransvillkor** — ÅTERSTÅR; ska granskas innan försäljning.
26. **GDPR-rollfördelning, integritetstext och personuppgiftsbiträdesavtal vid behov** — ÅTERSTÅR.
27. **Kundintag och materialinsamling** — ÅTERSTÅR.
28. **Leverans-, QA-, kundgodkännande- och överlämningsprocess** — CHECKLISTEUNDERLAG FINNS; komplett process återstår.
29. **Fakturering, betalningsuppföljning och avstämning** — ÅTERSTÅR; ekonomifliken är inte ett bokförings- eller faktureringssystem.
30. **Återinvesteringsplan och månadsuppföljning** — ÅTERSTÅR; första intäkterna ska först täcka skatter, moms och direkta kostnader innan återinvestering beslutas.

## Regler för färdigställande

- Inga betalda API-anrop utan uttryckligt ägarbeslut.
- Inga automatiska mejl, kundkontakter, publiceringar, fakturor eller betalningar.
- Inga påhittade företag, webbplatsproblem, källor, kundcase eller intäkter.
- Kunddata ska vara privat och åtkomststyrd.
- NÄTVERKET och HÄNG ingår inte i AI HQ:s arbetsområde.
- Månadsfakturering på 30 000 kr exkl. moms är ett mål, inte en garanterad intäkt.
