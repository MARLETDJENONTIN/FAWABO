# Spécification de Sécurité Firestore — FAWABO Sanctuaire Spirituel

## 1. Invariants de Données
1. **Consultations (`/consultations/{consultationId}`)** : Contient des données personnelles sensibles (nom, email, téléphone, notes confidentielles, référence de paiement). Lecture, liste et création strictement réservées au propriétaire authentifié et vérifié (`request.auth.uid == userId` & `email_verified == true`) ou à l'administrateur vérifié. Aucune mise à jour client autorisée après le passage à un état terminal (`terminee` ou `annulee`). Un client ne peut passer qu'à `annulee`.
2. **Témoignages (`/testimonials/{testimonialId}`)** : Aucune PII stockée. Lecture publique uniquement si `approved == true`. Création réservée aux utilisateurs authentifiés avec `email_verified == true` et `authorUid == request.auth.uid`.
3. **Articles & Rituels du Blog (`/blog_posts/{postId}`)** : Lecture publique uniquement si `published == true`. Création, modification et suppression réservées exclusivement à l'administrateur vérifié (`isAdmin()`).
4. **Intégrité Temporelle & Taille** : Tous les horodatages `createdAt` / `updatedAt` sont imposés à `request.time`. Toutes les chaînes de caractères et tableaux ont des bornes strictes de taille.

## 2. Les "Dirty Dozen" (Payloads d'Attaque Bloqués)
1. **Spoofing d'identité (`consultations` create)** : `userId` différent de `request.auth.uid` -> `PERMISSION_DENIED`.
2. **Champ fantôme (Shadow Field)** : ajout de `isAdmin: true` ou `vipDiscount: 100` lors de la création ou mise à jour -> bloqué par `hasOnly()`.
3. **Falsification de statut initial** : création d'une consultation avec `status: "terminee"` -> bloqué (`incoming().status == 'confirmee'`).
4. **Saut d'état / Réouverture d'état terminal** : un client tente de modifier une consultation `annulee` ou `terminee` -> bloqué.
5. **Escalade de privilèges sur mise à jour client** : un client tente de modifier `totalAmountFcfa` ou `paymentStatus` lors de l'annulation -> bloqué par `affectedKeys().hasOnly(['status', 'updatedAt'])`.
6. **Usurpation d'email non vérifié** : utilisateur avec `email == 'djenontinmarlet2@gmail.com'` mais `email_verified: false` -> bloqué par `request.auth.token.email_verified == true`.
7. **Fuite PII inter-utilisateurs (`consultations` get/list)** : utilisateur B tente de lire ou lister la consultation de l'utilisateur A -> bloqué.
8. **Poisoning d'ID de document** : écriture sur un ID contenant 1500 caractères ou des caractères spéciaux (`../admin`) -> bloqué par `isValidId()`.
9. **Saturation tableau `selectedRemedies` (Denial of Wallet)** : tableau de 100 éléments ou premier élément non-string -> bloqué par `size() <= 15` et garde de type.
10. **Falsification d'horodatage** : envoi d'une date arbitraire dans `createdAt` au lieu de `serverTimestamp()` -> bloqué par `incoming().createdAt == request.time`.
11. **Publication de blog non autorisée** : un utilisateur standard tente de créer ou modifier un document dans `blog_posts` -> bloqué par `isAdmin()`.
12. **Écriture dans `/admins`** : un utilisateur tente de s'ajouter dans `/admins/{uid}` -> bloqué par `allow create, update, delete: if false`.
