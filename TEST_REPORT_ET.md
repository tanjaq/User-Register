# User Register — API ja mocked API testid

**Õppija:** Artemi, K-TA-23B  
**Ülesanded:** 1. API testid; 2. Mocked API testid  
**Alusprojekt:** https://github.com/tanjaq/User-Register

## Tehtud töö

- Lisatud 32 API teststsenaariumi faili `app.test.js`.
- Samad 32 stsenaariumi faili `app.mock.test.js`, kus aeglane e-posti validaator on asendatud `jest.mock()` abil.
- Testitud korrektsed sisendid, 6 ja 30 märgi pikkused kasutajanimed, parooli minimaalne pikkus, puuduolevad ja valet tüüpi väljad, vigased e-posti aadressid, HTTP staatus ning JSON vastus.
- Parandatud `app.js` sisendite kontroll: puuduvate või valet tüüpi väljade korral on vastus HTTP 400, mitte serveri viga.

## Tegelikud testitulemused

GitHub Actionsi edukas jooks: https://github.com/ArtemipavlJusovski/User-Register/actions/runs/50636760331

| Testikomplekt | Läbitud | Kogus | Kestus |
| --- | ---: | ---: | ---: |
| `npm test -- app.test.js --runInBand` | 32 | 32 | 58,741 s |
| `npm test -- app.mock.test.js --runInBand` | 32 | 32 | 0,595 s |

Aegade suhe: tavaline API testikomplekt oli ligikaudu **98,7 korda aeglasem** kui mock-testikomplekt. Erinevus tuleneb näidisprojekti e-posti valideerimisfunktsiooni tahtlikust ligikaudu 2-sekundilisest viivitusest.

### Coverage

Alljärgnevad näitajad pärinevad GitHub Actionsi artefakti `coverage/coverage-final.json` failist pärast **mock-testide** käivitamist. CI töövoos kirjutab teine testikäivitus esimese coverage tulemuse üle, seega need **ei ole** eraldi mõlema jooksu katvusnäitajad.

| Fail | Statements | Branches | Functions |
| --- | ---: | ---: | ---: |
| `app.js` | 100% (16/16) | 92,3% (12/13) | 100% (2/2) |
| `validation/validateUsername.js` | 100% (4/4) | 100% (4/4) | 100% (1/1) |
| `validation/validatePassword.js` | 100% (7/7) | 100% (5/5) | 100% (1/1) |

Katvuse failis ei ole `validateEmail.js` mõõdetud, kuna viimane jooks asendas selle Jest mock'iga.

**Tähelepanek:** Üks `app.js` haru jäi katmata. Ülesande jaoks ei ole antud minimaalset katvuse lävendit. E-posti validaatori algset koodi ei muudetud.

## Käivitamine

```bash
npm ci
npm test -- app.test.js --runInBand
npm test -- app.mock.test.js --runInBand
```

Hiline esitamine: Teamsi ülesanded on Inactive; palun kinnitada õpetajaga, kas GitHub PR-ist ja siin toodud aruandest piisab.
