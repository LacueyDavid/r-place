# Projet R/Place

## Objectif

Créer une interface permettant de remplir une grille de pixels de 200x200 avec des couleurs choisies par l'utilisateur.

## Architecture des données

- **IndexedDB** : cree une api avec IndexedDB 

Structure du JSON :

```json
{
  "pixels": Pixel[],
  "timers": Timer[]
}
```

### Interfaces TypeScript

```typescript
interface Pixel {
  userName: string;
  color: string;
}

interface Timer {
  userName: string;
  lastActionAt: Date;
}
```

## Fonctionnalités

### Authentification utilisateur

- L'utilisateur choisit son pseudo à l'arrivée sur l'application
- Le pseudo est persisté (pas de redemande au rechargement de la page)
- Possibilité de changer d'utilisateur

### Grille de pixels

- Affichage d'une grille 200x200 de petits carrés
- Couleur par défaut : blanc (si aucune couleur définie)

### Interactions

#### Survol (Hover)

- Indication visuelle du pixel en hover
- Affichage des informations du pixel :
  - Code couleur
  - Pseudo de l'utilisateur ayant coloré le pixel

#### Clic et modification

- Au clic, possibilité de changer la couleur du pixel
- Prévisualisation en temps réel de la nouvelle couleur

## Exigences techniques

⚠️ **Attention particulière requise** :

- Conception et hiérarchie du code soignées
- **AUCUN problème de performance** toléré
- Projet simple en apparence mais techniquement complexe
- Un code simple ou généré par IA ne fonctionnera probablement pas correctement
- Recommandation : éviter l'utilisation d'IA pour le code

## Bonus

- **Support mobile** : Rendre le projet facilement utilisable sur mobile
  - Suggestion : utiliser [react-zoom-pan-pinch](https://github.com/BetterTyped/react-zoom-pan-pinch)

```

# User (f59bfa31-482b-41f9-b4a0-218af493bb40) ───
