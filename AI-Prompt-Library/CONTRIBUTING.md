# Contributing · Contribuer

[Library](README.md) · [Bibliothèque](README.fr.md)

## English

A new prompt is welcome when it solves a **different** problem from the existing ones. A new name or sector is not a new use case.

1. `node scripts/new-prompt.mjs 06-DAX` creates a numbered entry in the JSON source.
2. Write both languages. The French is written as French, not translated word for word.
3. Give one fictitious example with figures you recomputed, and a check that takes less than five minutes.
4. Run `node scripts/validate.mjs`, then `node scripts/build.mjs`, then `node scripts/check-links.mjs`.
5. Open a pull request. Commit the generated files with the source.

**Never include** a real name, a real company's data, a key, a password or an internal address.

Never edit a generated card by hand: the next build overwrites it.

To report a mistake, open an issue with the prompt ID and the expected result.

## Français

Un nouveau prompt est bienvenu s'il résout un problème **différent** des autres. Changer un nom ou un secteur ne crée pas un nouveau cas d'usage.

1. `node scripts/new-prompt.mjs 06-DAX` crée une entrée numérotée dans la source JSON.
2. Rédigez les deux langues. Le français s'écrit comme du français, pas comme une traduction.
3. Donnez un exemple fictif aux chiffres recalculés, et un contrôle qui prend moins de cinq minutes.
4. Lancez `node scripts/validate.mjs`, puis `node scripts/build.mjs`, puis `node scripts/check-links.mjs`.
5. Ouvrez une pull request. Envoyez les fichiers générés avec la source.

**N'ajoutez jamais** un nom réel, une donnée d'entreprise réelle, une clé, un mot de passe ou une adresse interne.

Ne modifiez jamais une fiche générée à la main : la prochaine génération l'écrase.

Pour signaler une erreur, ouvrez une issue avec l'identifiant du prompt et le résultat attendu.
