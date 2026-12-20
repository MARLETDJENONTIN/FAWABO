# Spécification de Sécurité Firestore — FAWABO Sanctuaire Spirituel

## 1. Invariants de Données
1. **Demandes de Consultation (`/consultations/{consultationId}`)** : Soumission directe via formulaire public sans compte client ni paiement en ligne. Contient des données personnelles sensibles (nom, email, téléphone, notes confidentielles). Lecture (`get`, `list`), modification et suppression strictement réservées à l'administrateur vérifié (`isAdmin()`). Création autorisée uniquement avec schéma exact (`hasAll` + `hasOnly`), `status == 'en_attente'`, et horodatages `request.time`.
2. **Témoignages (`/testimonials/{testimonialId}`)** : Aucune PII stockée. Lecture publique uniquement si `approved == true`. Création directe par formulaire avec validation stricte des champs et `approved == true` + `createdAt == request.time`. Modification et suppression réservées à `isAdmin()`.
3. **Articles & Rituels du Blog (`/blog_posts/{postId}`)** : Lecture publique uniquement si `published == true`. Création, modification et suppression réservées exclusivement à `isAdmin()`.
4. **Intégrité Temporelle & Taille** : Tous les horodatages `createdAt` / `updatedAt` sont imposés à `request.time`. Toutes les chaînes de caractères et tableaux ont des bornes strictes de taille.

## 2. Les "Dirty Dozen" (Payloads d'Attaque Bloqués)
1. **Lecture PII non autorisée (`consultations` get/list)** : tout visiteur non administrateur tente de lire ou lister `/consultations` -> `PERMISSION_DENIED`.
2. **Champ fantôme (Shadow Field)** : ajout de `isAdmin: true` ou `totalAmountFcfa: 0` lors de la création -> bloqué par `hasOnly()`.
3. **Falsification de statut initial** : création d'une demande avec `status: "confirmee"` ou `"terminee"` -> bloqué (`incoming().status == 'en_attente'`).
4. **Mise à jour non autorisée sur consultation** : un visiteur tente de modifier une demande existante -> bloqué (`isAdmin()`).
5. **Poisoning de référence** : `referenceCode` invalide ne respectant pas `^FAW-[A-Z0-9\-]+$` -> bloqué.
6. **Usurpation d'email non vérifié** : utilisateur avec `email == 'djenontinmarlet2@gmail.com'` mais `email_verified: false` -> bloqué par `request.auth.token.email_verified == true`.
7. **Poisoning d'ID de document** : écriture sur un ID contenant 1500 caractères ou des caractères spéciaux (`../admin`) -> bloqué par `isValidId()`.
8. **Saturation tableau `selectedRemedies` (Denial of Wallet)** : tableau de 100 éléments ou premier élément non-string -> bloqué par `size() <= 15` et garde de type.
9. **Falsification d'horodatage** : envoi d'une date arbitraire dans `createdAt` au lieu de `serverTimestamp()` -> bloqué par `incoming().createdAt == request.time`.
10. **Témoignage hors bornes** : `rating: 99` ou `outcome` > 600 caractères -> bloqué par `isValidTestimonial()`.
11. **Publication de blog non autorisée** : un utilisateur non administrateur tente de créer ou modifier un document dans `blog_posts` -> bloqué par `isAdmin()`.
12. **Écriture dans `/admins`** : un utilisateur tente de s'ajouter dans `/admins/{uid}` -> bloqué par `allow create, update, delete: if false`.
