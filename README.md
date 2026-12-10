# testing-frontend

Une stratégie de tests front appliquée sur un produit en production : environ 5 500 tests unitaires front, écrits à la main, avant l'arrivée de l'IA, et à côté plusieurs scénarios E2E lancés sur chaque MR. Les exemples ci-dessous reprennent cette approche sur un domaine fictif : un grossiste en fruits et légumes, avec des prix au kg, à la pièce ou au cageot.

L'idée tient en une phrase : **la valeur d'un test, c'est le choix de ce qu'on teste.** Ce choix est fixé une fois pour chaque couche, et chaque test ne vérifie que sa couche.

```bash
npm install
npx playwright install chromium   # une fois, pour les tests Storybook
npm test                          # tous les tests
npm run storybook                 # voir les composants et leurs tests
```

## Quoi tester, couche par couche

| Couche | Ce qu'on teste | Ce qu'on simule | Exemple |
| --- | --- | --- | --- |
| Règles métier | La fonction, cas par cas, cas limites compris | Rien | [price.test.ts](src/business-logics/price.test.ts), [quantity.test.ts](src/business-logics/quantity.test.ts) |
| Appels API | Que l'appel part au bon endpoint et que la donnée renvoyée est la bonne | La réponse de l'API | [generator.test.ts](src/queries/generator.test.ts) |
| Hooks | Le résultat de leur calcul | Les données qu'ils reçoivent | [useLinePrice.test.ts](src/hooks/useLinePrice.test.ts) |
| Composants | Ce qui s'affiche selon les données ou un clic | Le hook du composant | [Orders.test.tsx](src/components/orders/Orders.test.tsx) |
| Formulaires | Les champs, la validation, ce qui est envoyé au submit | Le hook qui envoie à l'API | [useAddToCartForm.test.ts](src/components/add-to-cart/useAddToCartForm.test.ts), [AddToCartForm.test.tsx](src/components/add-to-cart/AddToCartForm.test.tsx) |
| Design system | Le rendu réel du composant, styles compris | Rien, vrai navigateur | [Quantity.stories.tsx](src/design-system/Quantity.stories.tsx), [Quantity.cy.tsx](src/design-system/Quantity.cy.tsx) |

## Pourquoi chaque couche

- **Règles métier.** C'est là que se cachent les régressions qui coûtent cher : un prix, un arrondi, une conversion d'unité. Par exemple, `roundPrice(1.005)` doit donner `1.01`, alors qu'un `Math.round(x * 100) / 100` donne `1`, parce que `1.005 * 100` vaut `100.49999…` en virgule flottante. Le test le montre noir sur blanc.
- **Appels API.** On simule la réponse de l'API et on vérifie ce que l'application en reçoit. Si l'API change de forme, le test tombe tout de suite, avant que l'écran ne casse.
- **Hooks.** Un hook contient un calcul : ici, le prix total d'une ligne selon l'unité choisie. On lui donne des données fixes à la place de l'appel API, puis on vérifie le résultat : le bon prix pour l'unité choisie, 0 si le produit n'est pas vendu dans cette unité.
- **Composants.** Un composant affiche des états différents selon ses données : chargement, erreur, liste vide, liste remplie, mobile ou desktop. On remplace son hook par des valeurs fixes et on vérifie que chaque état s'affiche. Le hook est testé à part, ou n'a pas besoin de test s'il ne fait que transmettre les données.
- **Formulaires.** On vérifie la règle de validation (pas plus que le stock disponible) et ce qui part au submit : formulaire valide, les bonnes données sont envoyées ; formulaire invalide, rien n'est envoyé ; refus de l'API, l'erreur s'affiche.
- **Design system.** Les tests unitaires tournent dans un navigateur simulé qui ne calcule pas les styles : une couleur ou une taille ne peut être vérifiée que dans un vrai navigateur. Avant, on le faisait avec Cypress ([Quantity.cy.tsx](src/design-system/Quantity.cy.tsx)). Aujourd'hui, Storybook permet de recréer facilement les mêmes tests : chaque story devient un test, et la story qu'on regarde est celle qui est testée ([Quantity.stories.tsx](src/design-system/Quantity.stories.tsx)).

## Ce qu'on ne teste pas en unitaire, et pourquoi

Les tests unitaires ne déroulent pas de parcours fonctionnels complets. Les E2E s'en chargeaient déjà sur chaque MR, et écrire les deux revenait à payer deux fois la même couverture.

La frontière est nette sur un formulaire : le test unitaire s'arrête à l'envoi de la requête. Ce qui se passe ensuite (le stock recalculé, le panier mis à jour, le document régénéré) relève de l'E2E :

```gherkin
Scenario: Adding crates to the cart updates the available stock
  Given a product with 20 kg in stock, sold by the kg and by the crate of 6 kg
  When I add 2 crates of this product to my cart
  Then my cart contains 1 line of 2 crates
  And the product shows 8 kg in stock
```

Autrement dit : **le test unitaire vérifie que le front envoie la bonne chose, l'E2E vérifie que le produit en fait la bonne chose.**

## Données de test partagées

Les données de test vivent à un seul endroit, [src/testing/mocks](src/testing/mocks), et sont typées avec les mêmes types que l'application (`MOCK_PRODUCT: Product`). Tous les tests partagent les mêmes produits et les mêmes commandes, et si un type change, le compilateur signale chaque donnée de test à mettre à jour.

## Où vit un test

Le test vit à côté du fichier qu'il teste et porte le même nom : `price.ts` → `price.test.ts`, `Quantity.tsx` → `Quantity.stories.tsx`.

```
src/
  business-logics/
    price.ts
    price.test.ts
    quantity.ts
    quantity.test.ts
  queries/
    generator.ts
    generator.test.ts
  hooks/
    useLinePrice.ts
    useLinePrice.test.ts
  components/
    orders/
      Orders.tsx
      Orders.test.tsx
      useOrders.ts
    add-to-cart/
      AddToCartForm.tsx
      AddToCartForm.test.tsx
      useAddToCartForm.ts
      useAddToCartForm.test.ts
  design-system/
    Quantity.tsx
    Quantity.stories.tsx
    Quantity.cy.tsx
  testing/
    mocks/              données de test partagées
```

## Les fichiers sans test

Un fichier a un test quand il prend une décision : un calcul, une règle, un affichage qui change selon les données. On le teste une seule fois, là où il vit. Les autres n'en ont pas besoin :

- **Ils passent par une brique commune déjà testée.** Tous les appels API passent par le générateur ([generator.ts](src/queries/generator.ts)), testé une fois. Les appels qui ne font que le configurer avec un endpoint ([units.ts](src/queries/units.ts), [orders.ts](src/queries/orders.ts), [cartItems.ts](src/queries/cartItems.ts)) n'ont pas de test : il répéterait celui du générateur avec une autre URL. Un appel qui ajoute sa propre logique, lui, aurait son test.
- **C'est une couche fine.** [useOrders.ts](src/components/orders/useOrders.ts) ne fait que transmettre l'état de l'appel au composant, et le test du composant le remplace par des valeurs fixes.
- **Il n'y a pas de logique.** Les types, le thème, la configuration.
- **Ce sont des outils de test.** Les données partagées, le rendu avec le thème et la simulation de l'API, dans [src/testing](src/testing).
