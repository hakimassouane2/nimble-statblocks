# Sources récupérées — à lire avant de builder

Cette branche `sources-janvier-2026` contient les sources TypeScript du plugin,
récupérées le 13/08/2026 depuis le Mac. Elles sont **en retard sur le plugin en
service**, ne pas les déployer telles quelles.

## D'où elles viennent

Le plugin a d'abord vécu dans un dépôt `obsidian-nimble-statblocks`, avec ses
sources. Ce dépôt a disparu de GitHub. Le dépôt actuel `nimble-statblocks` a été
reparti de zéro en mars 2026 avec seulement le résultat du build : aucun de ses
commits, sur aucune branche, ne contient de source.

Ces sources n'existaient donc plus qu'en un seul exemplaire, dans un dossier local
du Mac sans sauvegarde ni synchronisation. C'est ce qui a motivé leur récupération.

## L'écart à connaître

| | `main.js` | Origine |
|---|---|---|
| `staging` (en service) | 24 Ko | build de mars 2026 ou après |
| ces sources une fois buildées | 20 Ko | janvier 2026 |

Le build est reproductible et vérifié : ces sources produisent exactement le
`main.js` de janvier. Mais le plugin a continué d'évoluer après, **sans que ces
évolutions soient répercutées ici**. Les modifications de mars (« improvements on
display » et suivantes) n'existent que dans le `main.js` compilé de `staging`.

## Conséquence pratique

**Ne pas fusionner cette branche dans `staging` en l'état, et ne pas lancer
`deploy-plugin.sh nimble-statblocks` depuis elle.** Le build écraserait le
`main.js` en service par la version de janvier : le plugin repartirait en arrière
de plusieurs mois, silencieusement.

Pour reprendre le développement proprement, il faut d'abord reporter dans ces
sources ce qui a été ajouté depuis janvier, en se servant du `main.js` de
`staging` comme référence — il est lisible, non minifié. Une fois que le build de
ces sources redonne le `main.js` de `staging`, la branche peut être fusionnée et
le dépôt redevient un vrai dépôt de code.

## Ce qui a été récupéré

```
src/main.ts  src/parser.ts  src/renderer.ts  src/types.ts
package.json  package-lock.json  tsconfig.json  esbuild.config.mjs
docs/nimble-statblock-plugin-spec.md  README.md
```

`node_modules` était versionné dans le dépôt d'origine (4 210 fichiers, plus de
100 Mo) ; il a été écarté et est désormais couvert par `.gitignore`.
