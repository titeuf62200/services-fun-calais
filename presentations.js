/* Services.FUN V5 — Espace de présentations, séparé du quiz transversal.
   Prototype local sans synchronisation, ni stockage cloud. */
const PPT_LAYOUTS={
 cover:{name:'Couverture',emoji:'🎬',desc:'Un grand titre et la mascotte du service'},
 bullets:{name:'Points clés',emoji:'📋',desc:'Une liste simple pour expliquer le service'},
 split:{name:'Texte + image',emoji:'🖼️',desc:'Explication d’un côté, visuel de l’autre'},
 image:{name:'Photo plein cadre',emoji:'📸',desc:'Une image qui parle et sa légende'},
 video:{name:'Vidéo',emoji:'🎥',desc:'Film YouTube ou MP4 dans la présentation'},
 steps:{name:'Étapes du parcours',emoji:'🪜',desc:'Décrire les grandes étapes de A à Z'},
 quote:{name:'Message à retenir',emoji:'💬',desc:'Mettre une idée en avant'},
 closing:{name:'Conclusion',emoji:'🏁',desc:'Récapitulatif et invitation à échanger'}
};
const PPT_TRANSITIONS={fade:'Fondu',slide:'Glissement',zoom:'Zoom',flip:'Bascule',none:'Sans effet'};
const PPT_PALETTES={light:'Blanc & vert',green:'Vert intense',dark:'Noir & vert',yellow:'Jaune punchy',mint:'Vert pastel'};
const pptEsc=s=>esc(s);
function makePptSlide(layout,themeId){
 const t=theme(themeId);const base={id:uid(),layout,transition:'fade',palette:'light',title:'',subtitle:'',body:'',imageUrl:'',videoUrl:'',notes:'',bullets:'',caption:''};
 switch(layout){
 case 'cover':Object.assign(base,{title:`Découvrez le service ${t.name}`,subtitle:'Les essentiels pour bien accompagner nos clients',palette:'green'});break;
 case 'bullets':Object.assign(base,{title:'Les points clés à connaître',bullets:'Écouter la demande du client\nVérifier les conditions du service\nExpliquer les étapes et les interlocuteurs\nConfirmer les informations utiles'});break;
 case 'split':Object.assign(base,{title:'Comment bien présenter ce service ?',body:'Présentez ici les informations essentielles, les avantages et les limites du service. Les informations de démonstration sont à valider avec votre équipe.',imageUrl:t.img});break;
 case 'image':Object.assign(base,{title:'Le service en images',imageUrl:t.img,caption:'Remplacez cette illustration par votre propre photo ou document.'});break;
 case 'video':Object.assign(base,{title:'Découvrir le service en vidéo',body:'Collez une URL YouTube ou un lien direct vers un fichier MP4 HTTPS.'});break;
 case 'steps':Object.assign(base,{title:'Le parcours en quelques étapes',bullets:'1. Accueillir et écouter\n2. Vérifier la faisabilité et les modalités\n3. Expliquer la suite\n4. Accompagner le client'});break;
 case 'quote':Object.assign(base,{title:'Le bon réflexe à retenir',body:'Ne jamais promettre sans avoir vérifié les informations et les conditions applicables.',palette:'yellow'});break;
 case 'closing':Object.assign(base,{title:'À vous de jouer !',subtitle:'Des questions ? Échangeons sur nos bonnes pratiques.',palette:'dark'});break;
 }
 return base;
}
function makePresentation(themeId,title){return {id:uid(),theme:themeId,title:title||`Présentation ${theme(themeId).name}`,description:'Support de formation à personnaliser avec votre équipe.',slides:[makePptSlide('cover',themeId),makePptSlide('bullets',themeId),makePptSlide('steps',themeId),makePptSlide('closing',themeId)]};}
function loyaltyQuizSlides(){
 const q=(type,question,options,correct,explanation,imageUrl='')=>({id:uid(),type,question,options,correct,explanation,imageUrl,service:'fidelite',loyaltyQuestion:true});
 return [
  q('quiz','Particuliers — Leroy&Moi est présenté comme un programme…',['Gratuit','À 10 € par an','Réservé aux professionnels','Payant à chaque achat'],0,'Le support fourni indique que Leroy&Moi est gratuit.'),
  q('boolean','Particuliers — Avec Leroy&Moi, 1 € dépensé correspond à 1 point.',[],0,'Le support indique 1 € = 1 point.'),
  q('image','Particuliers — Quel avantage Leroy&Moi+ est associé à la journée de bienvenue ?',['5 % de remise','10 % dès le premier achat','Un paiement différé','Aucun avantage'],0,'Le support indique 5 % pour la journée de bienvenue.','assets/fidelite_lmplus.svg'),
  q('quiz','Particuliers — Quel repère figure dans le support pour proposer Leroy&Moi+ ?',['Ticket ≥ 500 € OU projet de plus de 2 000 € dans l’année','Uniquement un achat de moins de 50 €','Être une entreprise','Aucun achat nécessaire'],0,'Le support indique un repère de ticket ≥ 500 € ou de projet supérieur à 2 000 € dans l’année.'),
  q('image','Professionnels — Quel taux annuel correspond au statut Gold LM Pro ?',['3 %','6 %','8 %','10 %'],1,'Le visuel LM Pro indique 6 % pour Gold, entre 10 000 et 24 999 € TTC d’achats annuels.','assets/fidelite_lmpro.svg'),
  q('boolean','Professionnels — L’offre Chantier PRO indique 10 % dès 2 000 € d’achats.',[],0,'C’est le seuil indiqué sur le document LM Pro fourni.'),
  q('quiz','Professionnels — Le paiement différé et le conseiller dédié sont-ils indiqués comme déjà déployés ?',['Oui, sans condition','Non : déploiement/POC en cours','Oui, pour tous les clients','Le support ne le précise pas'],1,'Le document marque le paiement différé « déploiement en cours » et le conseiller dédié « POC en cours ».')
 ];
}
function loyaltyPresentation(){
 const mk=(title,body,imageUrl,notes)=>({id:uid(),layout:'split',transition:'fade',palette:'light',title,subtitle:'',body,imageUrl,videoUrl:'',notes,bullets:'',caption:''});
 return {id:'presentation-fidelite',theme:'fidelite',title:'Fidélisation client · les 3 programmes',description:'Repères simples pour distinguer les offres particuliers et professionnels.',slides:[
  mk('Leroy&Moi','PROFIL REPÈRE\nAchats du quotidien · ticket < 500 € · pas de projet de pièce à venir\n\nAVANTAGES\nGratuit · 1 € = 1 point · 10 € dès 500 points\nRetour 12 mois sans ticket · extension de garantie +3 ans · financement 5x sans frais','assets/fidelite_lm.svg','Synthèse du support particulier fourni.'),
  mk('Leroy&Moi+','ACCÈS · 10 € / AN\nProfil repère du support : ticket ≥ 500 € OU projet de plus de 2 000 € dans l’année\n\nAVANTAGES\n5 % journée de bienvenue · 10 % journée fidélité tous les 2 000 points\nRetour 12 mois · garantie +3 ans · financement 10x sans frais · assurance casse (franchise indiquée : 70 €)\nStatut Privilège dès 10 000 € / an : journée 10 % sur 2 jours, relation premium, événements','assets/fidelite_lmplus.svg','Les règles d’assurance et les conditions détaillées sont celles du support magasin fourni. Le visuel mentionne une franchise de 70 € pour Leroy&Moi+ et 0 € avec le statut Privilège.'),
  mk('Leroy&Moi Pro','PUBLIC · CLIENTS PROFESSIONNELS\nPaliers annuels d’achats TTC\n\n3 % · 0 à 9 999 €  |  GOLD 6 % · 10 000 à 24 999 €  |  PLATINE 8 % · plus de 25 000 €\n\nCHANTIER PRO · 10 % dès 2 000 € d’achats\nRetour 12 mois sans ticket\nPaiement différé : déploiement en cours · conseiller dédié : POC en cours','assets/fidelite_lmpro.svg','Les éléments déploiement/POC sont présentés comme en cours dans le document fourni.')
 ]};
}

/* Référentiel public Leroy Merlin, consulté le 16/12/2026. Migration non destructive. */
const PPT_PUBLIC_CONTENT={
 "livraison": [
  [
   "Les solutions pour chaque achat",
   "À DOMICILE / CHANTIER : pour éviter les contraintes de transport.\nPOINT RELAIS : pour les colis éligibles.\nEXPRESS 24 H : uniquement sur les références signalées.\nRETRAIT MAGASIN : gratuit si disponible.",
   "https://media.adeo.com/media/4321348/media.jpeg?crop=16%3A9&width=500",
   "https://www.leroymerlin.fr/services/service-client/nos-retraits-et-modes-de-livraison.html"
  ],
  [
   "Bien qualifier la livraison",
   "Poids et dimensions des produits\nAdresse, accès du camion, étage et contraintes du chantier\nDate souhaitée et présence du client\nVérifier si une prestation dans la pièce est proposée.",
   null,
   "https://www.leroymerlin.fr/services/service-client/nos-retraits-et-modes-de-livraison.html"
  ],
  [
   "Tarif et délai : pas de surprise",
   "Le prix dépend du poids, du volume et du mode choisi.\nPour les articles encombrants, le transporteur organise un rendez-vous.\nConfirmer le tarif et la date dans l’outil de vente avant de s’engager.",
   "https://media.adeo.com/media/4321348/media.jpeg?crop=16%3A9&width=500",
   "https://www.leroymerlin.fr/services/service-client/nos-retraits-et-modes-de-livraison.html"
  ],
  [
   "Le bon réflexe au rayon",
   "Exemple : un client achète un portail ou une palette de dalles.\nProposer la livraison avant la caisse ; vérifier l’accès et le lieu de dépose.\nEn cas d’incident de livraison, orienter vers le service client.",
   null,
   "https://www.leroymerlin.fr/services/service-client/nos-retraits-et-modes-de-livraison.html ; https://www.leroymerlin.fr/magasins/calais.html"
  ]
 ],
 "financement": [
  [
   "Financer le projet avec Oney",
   "Le financement permet de répartir le paiement d’un projet.\nLe client peut estimer son budget avant de venir en magasin.\nLeroy Merlin travaille avec Oney ; l’accord dépend du dossier.",
   "https://media.adeo.com/media/1502746/format/jpeg/.jpg?width=500",
   "https://www.leroymerlin.fr/services/service-client/financement.html"
  ],
  [
   "Les offres fidélité",
   "LEROY&MOI : accès à une offre 5 fois sans frais.\nLEROY&MOI+ : offre 10 fois sans frais, une fois par an, de 500 à 3 000 € selon modalités.\nVérifier les exclusions et les offres disponibles.",
   "https://media.adeo.com/media/5556472/media.png?quality=75",
   "https://www.leroymerlin.fr/programme-de-fidelite/ ; https://www.leroymerlin.fr/produits/bonnes-affaires/financement/paiement-en-10x-sans-frais/"
  ],
  [
   "Accompagner sans promettre",
   "Identifier le coût total du projet et le besoin du client.\nOrienter vers l’espace financement ou le simulateur Oney.\nFaire confirmer les pièces, échéances, frais et conditions d’acceptation.",
   null,
   "https://www.leroymerlin.fr/services/service-client/financement.html"
  ],
  [
   "Le financement responsable",
   "Ne jamais garantir l’accord du crédit.\nExpliquer la différence entre paiement fractionné et crédit.\nUn crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.",
   "https://media.adeo.com/media/1502746/format/jpeg/.jpg?width=500",
   "https://www.leroymerlin.fr/services/service-client/paiement/ ; https://www.leroymerlin.fr/services/service-client/financement.html"
  ]
 ],
 "pose": [
  [
   "De l’idée au chantier terminé",
   "Proposer la pose lorsque le client manque de temps, d’outils ou de savoir-faire.\nUn artisan partenaire réalise les travaux selon le devis.\nLe magasin coordonne les étapes prévues dans la prestation.",
   "https://media.adeo.com/media/3926898/media.jpeg?crop=4%3A3&width=900",
   "https://www.leroymerlin.fr/services/tous-nos-services-autour-de-cuisine/votre-nouvelle-cuisine-posee-par-un-artisan-partenaire.html"
  ],
  [
   "Les étapes d’un projet posé",
   "Conseil et premier chiffrage\nVisite technique si nécessaire\nDevis définitif : produits + prestation\nPlanification puis réalisation et suivi",
   null,
   "https://www.leroymerlin.fr/services/tous-nos-services-autour-de-cuisine/votre-nouvelle-cuisine-posee-par-un-artisan-partenaire.html"
  ],
  [
   "Ce que couvre la prestation",
   "Exemple cuisine : montage, plan de travail, évier, électroménager et finitions selon devis.\nDépose et adaptations éventuelles : à confirmer.\nLes garanties dépendent de la nature des travaux.",
   "https://media.adeo.com/media/3926898/media.jpeg?crop=4%3A3&width=900",
   "https://www.leroymerlin.fr/services/tous-nos-services-autour-de-cuisine/votre-nouvelle-cuisine-posee-par-un-artisan-partenaire.html"
  ],
  [
   "Un réflexe pour tous les rayons",
   "Cuisine, salle de bains, menuiserie, chauffage, isolation : vérifier les prestations disponibles.\nPour un projet portail, terrasse ou clôture, consulter le catalogue local avant de proposer un devis.\nIdentifier les contraintes techniques et le bon interlocuteur.",
   null,
   "https://www.leroymerlin.fr/magasins/calais.html ; https://www.leroymerlin.fr/services/"
  ]
 ],
 "location": [
  [
   "Louer plutôt qu’acheter",
   "Pour un besoin ponctuel : outil professionnel sans achat ni stockage.\nEntretien du jardin, nettoyage, ponçage, découpe, gros œuvre.\nLe catalogue inclut une offre partenaire LOXAM.",
   "https://media.adeo.com/media/5458828/media.png?quality=75",
   "https://www.leroymerlin.fr/services/location/location-de-materiel/"
  ],
  [
   "Réserver et retirer",
   "Identifier le matériel adapté et les dates\nVérifier la disponibilité et réserver\nConfirmer le paiement et le retrait\nExpliquer le fonctionnement et la sécurité",
   null,
   "https://www.leroymerlin.fr/services/location/location-de-materiel/"
  ],
  [
   "Durée, dépôt et consommables",
   "La journée est calendaire, pas une durée de 24 h.\nVérifier dépôt de garantie, accessoires, protections et consommables.\nProlongation : appeler le magasin avant le retour prévu.",
   "https://media.adeo.com/media/5458828/media.png?quality=75",
   "https://www.leroymerlin.fr/services/location/location-de-materiel/"
  ],
  [
   "Location d’utilitaire",
   "Pour transporter les articles volumineux, vérifier les véhicules disponibles à Calais.\nConfirmer le permis requis, les conditions, le créneau et le coût auprès du service.\nLes marchandises restent au magasin de retrait prévu.",
   null,
   "https://www.leroymerlin.fr/services/location/location-utilitaire/ ; https://www.leroymerlin.fr/magasins/calais.html"
  ]
 ],
 "sav": [
  [
   "Réparer ou entretenir ?",
   "Réparation : appareil en panne, diagnostic puis intervention.\nEntretien : machine fonctionnelle, prévention des pannes.\nPièces détachées et solutions pour prolonger la vie du produit.",
   "https://media.adeo.com/media/1413320/format/jpeg?crop=16%3A9&width=500",
   "https://www.leroymerlin.fr/services/service-client/service-apres-vente/"
  ],
  [
   "Le parcours SAV",
   "Identifier le produit, son vendeur et la panne\nDéclaration en ligne ou en magasin\nDiagnostic puis intervention / devis\nSuivi depuis le compte, notification au retour",
   null,
   "https://www.leroymerlin.fr/services/service-client/service-apres-vente/reparation/"
  ],
  [
   "Garantie et hors garantie",
   "Panne couverte : prise en charge selon garantie.\nHors garantie : diagnostic annoncé à 30 €, déduit si devis accepté.\nDépannage simple : 10 € par tranche de 10 min si disponible.\nVérifier le tarif avant engagement.",
   "https://media.adeo.com/media/6002628/media.png",
   "https://www.leroymerlin.fr/services/service-client/service-apres-vente/reparation/"
  ],
  [
   "Orienter au bon endroit",
   "Marketplace : contacter le vendeur partenaire via le compte.\nAchat ailleurs encore garanti : contacter l’enseigne d’origine.\nProduit fixe ou encombrant : contacter le service client avant déplacement.\nPrêt de matériel : selon magasin et disponibilité.",
   "https://media.adeo.com/media/1413320/format/jpeg?crop=16%3A9&width=500",
   "https://www.leroymerlin.fr/services/service-client/service-apres-vente/ ; https://www.leroymerlin.fr/services/service-client/service-apres-vente/reparation/"
  ]
 ],
 "retrait": [
  [
   "Le retrait 2 h : gagner du temps",
   "Retrait gratuit pour les produits éligibles et disponibles dans le magasin choisi.\nCommande sur le site ou l’application, avec choix du créneau.\nAttendre la confirmation que la commande est prête.",
   "https://media.adeo.com/media/4321348/media.jpeg?crop=16%3A9&width=500",
   "https://www.leroymerlin.fr/services/service-client/nos-retraits-et-modes-de-livraison.html"
  ],
  [
   "Le parcours client",
   "Sélectionner Calais et vérifier le stock\nCommander et choisir le retrait proposé\nAttendre le message de disponibilité\nSuivre les instructions de retrait",
   null,
   "https://www.leroymerlin.fr/services/service-client/nos-retraits-et-modes-de-livraison.html"
  ],
  [
   "Les solutions de retrait à Calais",
   "Le magasin annonce le retrait marchandises, le drive et les lockers.\nVérifier les horaires, le lieu exact et l’éligibilité de la commande.\nLes casiers ne conviennent pas à tous les produits.",
   "https://media.adeo.com/media/4321348/media.jpeg?crop=16%3A9&width=500",
   "https://www.leroymerlin.fr/magasins/calais.html"
  ],
  [
   "Éviter une mauvaise expérience",
   "Ne pas promettre 2 h si le produit est indisponible ou vendu par un partenaire Marketplace.\nVérifier le statut de la commande avant d’envoyer le client au retrait.\nPrévoir un véhicule adapté au volume et au poids.",
   null,
   "https://www.leroymerlin.fr/services/service-client/nos-retraits-et-modes-de-livraison.html"
  ]
 ],
 "fidelite": [
  [
   "LEROY&MOI : les achats du quotidien",
   "Gratuit. 10 € de remise par 500 points.\nRetours éligibles jusqu’à 12 mois sans ticket.\nFinancement 5x sans frais et garantie réparation prolongée de 2 à 5 ans.\nOffres et avantages partenaires.",
   "https://media.adeo.com/media/5556473/media.png?quality=75",
   "https://www.leroymerlin.fr/programme-de-fidelite/"
  ],
  [
   "LEROY&MOI+ : les projets importants",
   "10 € par an ; remise de bienvenue de 5 %.\nJournée à 10 % par 2 000 points.\nFinancement 10x sans frais selon conditions.\nAssurance casse avec franchise de 70 € selon contrat.",
   "https://media.adeo.com/media/5556472/media.png?quality=75",
   "https://www.leroymerlin.fr/programme-de-fidelite/"
  ],
  [
   "Statut Privilège",
   "Accessible avec LEROY&MOI+ à partir de 10 000 € d’achats sur une année glissante.\nRemise de 10 % sur deux jours consécutifs.\nAssurance casse sans franchise selon contrat et relation premium.",
   "https://media.adeo.com/media/5558114/media.png?quality=75",
   "https://www.leroymerlin.fr/programme-de-fidelite/"
  ],
  [
   "Comment gagner des points ?",
   "Achats : 1 € = 1 point.\nProduits Presque Parfaits et location matériel : 1 € = 2 points.\nAvis produit : 5 points (limite de 5 avis).\nPublication communauté : 20 points selon conditions.",
   "https://media.adeo.com/media/5556473/media.png?quality=75",
   "https://www.leroymerlin.fr/programme-de-fidelite/"
  ],
  [
   "LEROY&MOI PRO",
   "Programme gratuit pour les pros du bâtiment éligibles.\nRemises permanentes : 3 %, 6 % ou 8 % selon statut.\nBonus chantier : 10 % à partir du seuil de 2 000 € selon conditions.\nRetour jusqu’à 12 mois sans ticket.",
   "https://media.adeo.com/media/5558115/media.png?quality=75",
   "https://www.leroymerlin.fr/pro/ ; https://www.leroymerlin.fr/programme-de-fidelite/"
  ],
  [
   "Les services qui font gagner du temps aux pros",
   "Prix HT affichables après connexion ; historique et factures dans le compte.\nRetrait 2 h et livraison chantier selon éligibilité.\nBonus chantier non cumulable avec la remise permanente ; hors Marketplace et frais de livraison.",
   "https://media.adeo.com/media/5558115/media.png?quality=75",
   "https://www.leroymerlin.fr/pro/"
  ],
  [
   "Le bon programme au bon moment",
   "Particulier : qualifier le projet et comparer les avantages des deux options.\nProfessionnel : vérifier l’activité et l’éligibilité au programme PRO.\nPack emménagement : 10 % sur une journée selon modalités.\nPrésenter les conditions avant adhésion.",
   "https://media.adeo.com/media/5556472/media.png?quality=75",
   "https://www.leroymerlin.fr/programme-de-fidelite/ ; https://www.leroymerlin.fr/pro/"
  ]
 ]
};
const PPT_PUBLIC_TITLES={"livraison":"Livraison · les essentiels terrain","financement":"Financement · accompagner le budget","pose":"Service pose · du projet au chantier","location":"Location · matériel et utilitaires","sav":"SAV · réparer et accompagner","retrait":"Retrait 2 h · le parcours client","fidelite":"Fidélisation · les programmes et avantages"};
/* Résumés projetables : uniquement les textes de référence inchangés. */
const PPT_COMPACT_TEXT=new Map([
 [
  "À DOMICILE / CHANTIER : pour éviter les contraintes de transport.\nPOINT RELAIS : pour les colis éligibles.\nEXPRESS 24 H : uniquement sur les références signalées.\nRETRAIT MAGASIN : gratuit si disponible.",
  "À domicile / chantier : éviter le transport\nPoint relais : colis éligibles\nExpress 24 h : références signalées\nRetrait magasin : gratuit si disponible"
 ],
 [
  "Poids et dimensions des produits\nAdresse, accès du camion, étage et contraintes du chantier\nDate souhaitée et présence du client\nVérifier si une prestation dans la pièce est proposée.",
  "Poids et dimensions\nAdresse, accès camion, étage, contraintes\nDate souhaitée et présence du client\nLivraison dans la pièce : vérifier l’offre"
 ],
 [
  "Le prix dépend du poids, du volume et du mode choisi.\nPour les articles encombrants, le transporteur organise un rendez-vous.\nConfirmer le tarif et la date dans l’outil de vente avant de s’engager.",
  "Tarif selon poids, volume et mode\nEncombrants : rendez-vous transporteur\nValider tarif et date dans l’outil de vente"
 ],
 [
  "Exemple : un client achète un portail ou une palette de dalles.\nProposer la livraison avant la caisse ; vérifier l’accès et le lieu de dépose.\nEn cas d’incident de livraison, orienter vers le service client.",
  "Portail, palette de dalles : proposer la livraison avant caisse\nVérifier l’accès et le lieu de dépose\nIncident : orienter vers le service client"
 ],
 [
  "Le financement permet de répartir le paiement d’un projet.\nLe client peut estimer son budget avant de venir en magasin.\nLeroy Merlin travaille avec Oney ; l’accord dépend du dossier.",
  "Répartir le paiement du projet\nEstimer le budget avant la visite\nPartenaire Oney : accord selon dossier"
 ],
 [
  "LEROY&MOI : accès à une offre 5 fois sans frais.\nLEROY&MOI+ : offre 10 fois sans frais, une fois par an, de 500 à 3 000 € selon modalités.\nVérifier les exclusions et les offres disponibles.",
  "Leroy&Moi : 5x sans frais\nLeroy&Moi+ : 10x sans frais, 1 fois/an\n10x : de 500 à 3 000 € selon modalités\nVérifier offres et exclusions"
 ],
 [
  "Identifier le coût total du projet et le besoin du client.\nOrienter vers l’espace financement ou le simulateur Oney.\nFaire confirmer les pièces, échéances, frais et conditions d’acceptation.",
  "Identifier le budget total et le besoin\nOrienter vers l’espace financement ou Oney\nConfirmer pièces, échéances, frais et acceptation"
 ],
 [
  "Ne jamais garantir l’accord du crédit.\nExpliquer la différence entre paiement fractionné et crédit.\nUn crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.",
  "Ne jamais garantir l’accord du crédit\nDistinguer paiement fractionné et crédit\nUn crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager."
 ],
 [
  "Proposer la pose lorsque le client manque de temps, d’outils ou de savoir-faire.\nUn artisan partenaire réalise les travaux selon le devis.\nLe magasin coordonne les étapes prévues dans la prestation.",
  "Besoin : manque de temps, d’outils ou de savoir-faire\nTravaux par un artisan partenaire selon devis\nCoordination des étapes prévues par le magasin"
 ],
 [
  "Conseil et premier chiffrage\nVisite technique si nécessaire\nDevis définitif : produits + prestation\nPlanification puis réalisation et suivi",
  "Conseil et premier chiffrage\nVisite technique si nécessaire\nDevis définitif : produits + pose\nPlanification, réalisation et suivi"
 ],
 [
  "Exemple cuisine : montage, plan de travail, évier, électroménager et finitions selon devis.\nDépose et adaptations éventuelles : à confirmer.\nLes garanties dépendent de la nature des travaux.",
  "Cuisine : montage, plan de travail, évier, électroménager, finitions selon devis\nDépose et adaptations : à confirmer\nGaranties selon la nature des travaux"
 ],
 [
  "Cuisine, salle de bains, menuiserie, chauffage, isolation : vérifier les prestations disponibles.\nPour un projet portail, terrasse ou clôture, consulter le catalogue local avant de proposer un devis.\nIdentifier les contraintes techniques et le bon interlocuteur.",
  "Cuisine, salle de bains, menuiserie, chauffage, isolation : vérifier les prestations\nPortail, terrasse, clôture : consulter le catalogue local\nIdentifier contraintes et interlocuteur"
 ],
 [
  "Pour un besoin ponctuel : outil professionnel sans achat ni stockage.\nEntretien du jardin, nettoyage, ponçage, découpe, gros œuvre.\nLe catalogue inclut une offre partenaire LOXAM.",
  "Besoin ponctuel : outil pro sans achat ni stockage\nJardin, nettoyage, ponçage, découpe, gros œuvre\nOffre partenaire LOXAM"
 ],
 [
  "Identifier le matériel adapté et les dates\nVérifier la disponibilité et réserver\nConfirmer le paiement et le retrait\nExpliquer le fonctionnement et la sécurité",
  "Choisir le matériel et les dates\nVérifier disponibilité et réserver\nConfirmer paiement et retrait\nExpliquer utilisation et sécurité"
 ],
 [
  "La journée est calendaire, pas une durée de 24 h.\nVérifier dépôt de garantie, accessoires, protections et consommables.\nProlongation : appeler le magasin avant le retour prévu.",
  "Journée calendaire, pas 24 h\nVérifier dépôt, accessoires, protections et consommables\nProlongation : appeler avant le retour prévu"
 ],
 [
  "Pour transporter les articles volumineux, vérifier les véhicules disponibles à Calais.\nConfirmer le permis requis, les conditions, le créneau et le coût auprès du service.\nLes marchandises restent au magasin de retrait prévu.",
  "Articles volumineux : vérifier les utilitaires à Calais\nConfirmer permis, conditions, créneau et coût\nMarchandises au magasin de retrait prévu"
 ],
 [
  "Réparation : appareil en panne, diagnostic puis intervention.\nEntretien : machine fonctionnelle, prévention des pannes.\nPièces détachées et solutions pour prolonger la vie du produit.",
  "Réparation : panne, diagnostic, intervention\nEntretien : prévenir les pannes\nPièces détachées : prolonger la vie du produit"
 ],
 [
  "Identifier le produit, son vendeur et la panne\nDéclaration en ligne ou en magasin\nDiagnostic puis intervention / devis\nSuivi depuis le compte, notification au retour",
  "Identifier produit, vendeur et panne\nDéclarer en ligne ou en magasin\nDiagnostic puis intervention / devis\nSuivi dans le compte et notification au retour"
 ],
 [
  "Panne couverte : prise en charge selon garantie.\nHors garantie : diagnostic annoncé à 30 €, déduit si devis accepté.\nDépannage simple : 10 € par tranche de 10 min si disponible.\nVérifier le tarif avant engagement.",
  "Panne couverte : selon garantie\nHors garantie : diagnostic 30 €, déduit si devis accepté\nDépannage simple : 10 €/10 min si disponible\nConfirmer le tarif avant engagement"
 ],
 [
  "Marketplace : contacter le vendeur partenaire via le compte.\nAchat ailleurs encore garanti : contacter l’enseigne d’origine.\nProduit fixe ou encombrant : contacter le service client avant déplacement.\nPrêt de matériel : selon magasin et disponibilité.",
  "Marketplace : vendeur partenaire via le compte\nAchat ailleurs sous garantie : enseigne d’origine\nProduit fixe ou encombrant : contacter le service client avant déplacement\nPrêt : selon magasin et disponibilité"
 ],
 [
  "Retrait gratuit pour les produits éligibles et disponibles dans le magasin choisi.\nCommande sur le site ou l’application, avec choix du créneau.\nAttendre la confirmation que la commande est prête.",
  "Gratuit : produits éligibles et en stock\nCommander sur le site ou l’application\nChoisir le créneau proposé\nAttendre la confirmation de préparation"
 ],
 [
  "Sélectionner Calais et vérifier le stock\nCommander et choisir le retrait proposé\nAttendre le message de disponibilité\nSuivre les instructions de retrait",
  "Choisir Calais et vérifier le stock\nCommander et choisir le retrait\nAttendre le message de disponibilité\nSuivre les instructions de retrait"
 ],
 [
  "Le magasin annonce le retrait marchandises, le drive et les lockers.\nVérifier les horaires, le lieu exact et l’éligibilité de la commande.\nLes casiers ne conviennent pas à tous les produits.",
  "À Calais : retrait marchandises, drive, lockers\nVérifier horaires, lieu et éligibilité\nCasiers : produits adaptés uniquement"
 ],
 [
  "Ne pas promettre 2 h si le produit est indisponible ou vendu par un partenaire Marketplace.\nVérifier le statut de la commande avant d’envoyer le client au retrait.\nPrévoir un véhicule adapté au volume et au poids.",
  "Ne pas promettre 2 h : rupture ou Marketplace\nVérifier le statut avant d’orienter le client\nVéhicule adapté au poids et au volume"
 ],
 [
  "Gratuit. 10 € de remise par 500 points.\nRetours éligibles jusqu’à 12 mois sans ticket.\nFinancement 5x sans frais et garantie réparation prolongée de 2 à 5 ans.\nOffres et avantages partenaires.",
  "Gratuit : 10 € de remise / 500 points\nRetour jusqu’à 12 mois sans ticket (éligible)\n5x sans frais · garantie réparation de 2 à 5 ans\nOffres et avantages partenaires"
 ],
 [
  "10 € par an ; remise de bienvenue de 5 %.\nJournée à 10 % par 2 000 points.\nFinancement 10x sans frais selon conditions.\nAssurance casse avec franchise de 70 € selon contrat.",
  "10 €/an · bienvenue : 5 %\nJournée à 10 % / 2 000 points\n10x sans frais selon conditions\nAssurance casse : franchise 70 € selon contrat"
 ],
 [
  "Accessible avec LEROY&MOI+ à partir de 10 000 € d’achats sur une année glissante.\nRemise de 10 % sur deux jours consécutifs.\nAssurance casse sans franchise selon contrat et relation premium.",
  "Leroy&Moi+ : dès 10 000 € sur une année glissante\n10 % sur 2 jours consécutifs\nAssurance casse sans franchise selon contrat\nRelation premium"
 ],
 [
  "Achats : 1 € = 1 point.\nProduits Presque Parfaits et location matériel : 1 € = 2 points.\nAvis produit : 5 points (limite de 5 avis).\nPublication communauté : 20 points selon conditions.",
  "Achats : 1 € = 1 point\nPresque Parfaits et location matériel : 1 € = 2 points\nAvis produit : 5 points (5 avis max.)\nCommunauté : 20 points par publication selon conditions"
 ],
 [
  "Programme gratuit pour les pros du bâtiment éligibles.\nRemises permanentes : 3 %, 6 % ou 8 % selon statut.\nBonus chantier : 10 % à partir du seuil de 2 000 € selon conditions.\nRetour jusqu’à 12 mois sans ticket.",
  "Gratuit pour les pros du bâtiment éligibles\nRemises permanentes : 3 %, 6 % ou 8 %\nBonus chantier : 10 % dès 2 000 € selon conditions\nRetour jusqu’à 12 mois sans ticket"
 ],
 [
  "Prix HT affichables après connexion ; historique et factures dans le compte.\nRetrait 2 h et livraison chantier selon éligibilité.\nBonus chantier non cumulable avec la remise permanente ; hors Marketplace et frais de livraison.",
  "Prix HT, historique et factures dans le compte\nRetrait 2 h et livraison chantier selon éligibilité\nBonus chantier non cumulable avec la remise permanente\nHors Marketplace et frais de livraison"
 ],
 [
  "Particulier : qualifier le projet et comparer les avantages des deux options.\nProfessionnel : vérifier l’activité et l’éligibilité au programme PRO.\nPack emménagement : 10 % sur une journée selon modalités.\nPrésenter les conditions avant adhésion.",
  "Particuliers : qualifier le projet, comparer les offres\nPros : vérifier activité et éligibilité\nPack emménagement : 10 % sur une journée selon modalités\nExpliquer les conditions avant adhésion"
 ],
 [
  "PROFIL REPÈRE\nAchats du quotidien · ticket < 500 € · pas de projet de pièce à venir\n\nAVANTAGES\nGratuit · 1 € = 1 point · 10 € dès 500 points\nRetour 12 mois sans ticket · extension de garantie +3 ans · financement 5x sans frais",
  "Profil repère : ticket < 500 €, sans projet de pièce\nGratuit · 1 € = 1 point · 10 €/500 points\nRetour 12 mois sans ticket\nGarantie +3 ans · 5x sans frais"
 ],
 [
  "ACCÈS · 10 € / AN\nProfil repère du support : ticket ≥ 500 € OU projet de plus de 2 000 € dans l’année\n\nAVANTAGES\n5 % journée de bienvenue · 10 % journée fidélité tous les 2 000 points\nRetour 12 mois · garantie +3 ans · financement 10x sans frais · assurance casse (franchise indiquée : 70 €)\nStatut Privilège dès 10 000 € / an : journée 10 % sur 2 jours, relation premium, événements",
  "10 €/an · profil repère : ticket ≥ 500 € ou projet > 2 000 €/an\nBienvenue : 5 % · journée fidélité : 10 % / 2 000 points\nRetour 12 mois · garantie +3 ans · 10x sans frais\nAssurance casse : franchise 70 €\nPrivilège dès 10 000 €/an : 10 % sur 2 jours, relation premium, événements"
 ],
 [
  "PUBLIC · CLIENTS PROFESSIONNELS\nPaliers annuels d’achats TTC\n\n3 % · 0 à 9 999 €  |  GOLD 6 % · 10 000 à 24 999 €  |  PLATINE 8 % · plus de 25 000 €\n\nCHANTIER PRO · 10 % dès 2 000 € d’achats\nRetour 12 mois sans ticket\nPaiement différé : déploiement en cours · conseiller dédié : POC en cours",
  "Professionnels · paliers annuels TTC\n3 % : 0–9 999 € · Gold 6 % : 10 000–24 999 €\nPlatine 8 % : plus de 25 000 €\nChantier PRO : 10 % dès 2 000 €\nRetour 12 mois sans ticket\nPaiement différé / conseiller dédié : déploiement / POC en cours"
 ]
]);
function pptCompactReferenceSlides(){
 for(const deck of data.presentations||[])for(const s of deck.slides||[]){
  if(s.layout!=='split'||!PPT_COMPACT_TEXT.has(s.body))continue;
  const original=s.body;
  s.body=PPT_COMPACT_TEXT.get(original);
  s.notes=[s.notes,'Texte de référence avant synthèse :\n'+original].filter(Boolean).join('\n\n');
 }
}
function pptSplitPoints(body){
 const lines=String(body||'').split(/\r?\n/).map(x=>x.trim().replace(/^(?:[-*•★]\s+|\d+[.)]\s+)/,'')).filter(Boolean);
 return '<ul class="ppt-points ppt-split-points">'+lines.map(line=>{
  const colon=line.indexOf(' : ');
  return '<li><span>'+ (colon>0&&colon<55?'<strong>'+pptEsc(line.slice(0,colon))+'</strong>'+pptEsc(line.slice(colon)):pptEsc(line))+'</span></li>';
 }).join('')+'</ul>';
}

function pptInstallPublicContent(){
 if(data.publicPresentationVersion===1)return;
 const comparable=s=>{const {id,...rest}=s;return rest};
 for(const [id,rows] of Object.entries(PPT_PUBLIC_CONTENT)){
  const baseline=id==='fidelite'?loyaltyPresentation():makePresentation(id,'Les essentiels : '+theme(id).name);
  const untouched=data.presentations.find(d=>d.theme===id&&d.title===baseline.title&&d.description===baseline.description&&JSON.stringify(d.slides.map(comparable))===JSON.stringify(baseline.slides.map(comparable)));
  const deck={id:'public-service-'+id,theme:id,title:PPT_PUBLIC_TITLES[id],description:'Sources publiques Leroy Merlin · 16/12/2026 · à compléter et valider à Calais.',slides:rows.map(([title,body,image,source],i)=>({id:'public-'+id+'-'+(i+1),layout:'split',transition:'fade',palette:'light',title,subtitle:'',body,imageUrl:image||theme(id).img,videoUrl:'',notes:'Sources consultées le 16/12/2026 : '+source+'\nVérifier les conditions et modalités locales en vigueur avant la formation. '+(image?'Visuel : site Leroy Merlin / ADEO.':'Visuel : mascotte Services.FUN.'),bullets:'',caption:''}))};
  if(untouched&&id==='fidelite'){
   // Preserve the original training references and add the public source updates.
   const publicIndices=[0,1,4];
   const refreshed=untouched.slides.map((slide,i)=>{const official=deck.slides[publicIndices[i]];return {...slide,imageUrl:official.imageUrl,notes:slide.notes+'\n'+official.notes+'\nRepères commerciaux et statuts issus du support interne : à confirmer avec le référent.'};});
   untouched.slides=[...refreshed,...[2,3,5,6].map(i=>deck.slides[i])];
   untouched.description='Supports magasin conservés et complétés par les sources publiques du 16/12/2026.';
  }
  else if(untouched){const at=data.presentations.indexOf(untouched);data.presentations[at]={...deck,id:untouched.id};}
  else if(!data.presentations.some(d=>d.id===deck.id)){data.presentations.push(deck);}
 }
 data.publicPresentationVersion=1;
}

function initPresentations(){
 if(!Array.isArray(data.presentations)){data.presentations=Object.keys(THEMES).filter(t=>t!=='fidelite').map(t=>makePresentation(t,`Les essentiels : ${theme(t).name}`));}
 if(!Array.isArray(data.modules))data.modules=[];
 if(!data.quizHubVersion){
   const sections=['livraison','financement','pose','location','sav','retrait'];
   const quizSlides=sections.flatMap(id=>{const mod=data.modules.find(m=>m.theme===id);const q=mod?.slides?.find(s=>s.type==='quiz');if(q){const c=clone(q);c.id=uid();c.service=id;return [c]} const d=exampleSlide('quiz',id);d.service=id;return[d]});
   data.modules.unshift({id:'quiz-global-services',theme:'livraison',title:'Le Grand Quiz des Services',subtitle:'Tous les services du magasin dans une même partie.',slides:quizSlides});
   data.quizHubVersion=6;
 }
 if(!data.fidelityPresentationInitialized){if(!data.presentations.some(p=>p.id==='presentation-fidelite'))data.presentations.push(loyaltyPresentation());data.fidelityPresentationInitialized=true;}
 const fidelityQuestions=loyaltyQuizSlides();
 let fidelityModule=data.modules.find(m=>m.id==='quiz-fidelite');
 if(!fidelityModule){fidelityModule={id:'quiz-fidelite',theme:'fidelite',title:'Quiz fidélisation client',subtitle:'Particuliers et professionnels : distingue les offres à partir des supports.',slides:clone(fidelityQuestions)};data.modules.push(fidelityModule);}
 let quizHub=data.modules.find(m=>m.id==='quiz-global-services');
 if(quizHub){const present=new Set(quizHub.slides.filter(s=>s.loyaltyQuestion).map(s=>s.question));fidelityQuestions.filter(s=>!present.has(s.question)).forEach(s=>{const c=clone(s);c.id=uid();quizHub.slides.push(c)});}
 pptInstallPublicContent();
 pptCompactReferenceSlides();
 if(!state.pptId)state.pptId=data.presentations[0]?.id;
 if(!state.pptSlideId)state.pptSlideId=null;
 if(!state.pptPlayer)state.pptPlayer=null;
 save();
}

/* Formation transversale : les sources restent les présentations de chaque service. */
const PPT_GLOBAL_ID='__formation-globale-services__';
const PPT_GLOBAL_TITLE='Les différents services de Leroy Merlin';
function pptGlobalSections(){
 return Object.keys(THEMES).map(id=>({id,decks:data.presentations.filter(d=>d.theme===id&&Array.isArray(d.slides)&&d.slides.length)})).filter(s=>s.decks.length);
}
function pptGlobalDeck(){
 const sections=pptGlobalSections();
 const entries=sections.flatMap(({id,decks})=>{
  const t=theme(id);
  const count=decks.reduce((sum,d)=>sum+d.slides.length,0);
  const separator={id:'global-section-'+id,layout:'cover',transition:'fade',palette:'green',title:t.name,subtitle:count+' diapo'+(count===1?'':'s')+' · '+t.sub};
  return [{slide:separator,deck:{theme:id},section:true},...decks.flatMap(deck=>deck.slides.map(slide=>({slide,deck})))];
 });
 return {id:PPT_GLOBAL_ID,title:PPT_GLOBAL_TITLE,entries,slides:entries.map(e=>e.slide)};
}
function pptPlayableDeck(id){return id===PPT_GLOBAL_ID?pptGlobalDeck():data.presentations.find(d=>d.id===id);}
function pptGlobalTile(){
 const sections=pptGlobalSections();
 const count=sections.reduce((sum,s)=>sum+s.decks.reduce((n,d)=>n+d.slides.length,0),0);
 return `<button class="service-card ppt-global-tile" data-action="ppt-global-open"><div class="service-art ppt-global-team-art"><img src="assets/services_equipe.svg" alt="Les mascottes des sept services réunies" loading="lazy"><span class="service-index">FORMATION GLOBALE</span></div><div class="service-body"><span class="service-tag">🎬 TOUS ENSEMBLE</span><h3>Les différents services proposés</h3><p>${count} diapositives sources · ${sections.length} chapitres · toujours à jour dans ce navigateur</p><span class="service-cta">Ouvrir le diaporama global <b>↗</b></span></div></button>`;
}
function pptGlobalHtml(){
 const sections=pptGlobalSections();
 const count=sections.reduce((sum,s)=>sum+s.decks.reduce((n,d)=>n+d.slides.length,0),0);
 return `<button class="back-link" data-action="navigate" data-value="home">← Retour aux services</button><section class="service-banner ppt-service-banner" style="--service-color:#dff4e5"><div class="service-banner-copy"><span class="hero-sticker">🎬 FORMATION COLLECTIVE</span><h1>${PPT_GLOBAL_TITLE}</h1><p>Toutes les présentations des services, réunies automatiquement dans leur ordre d’origine. Un chapitre illustré à chaque changement de service.</p><div class="row"><button class="btn primary" data-action="ppt-play" data-id="${PPT_GLOBAL_ID}" ${count?'':'disabled'}>▶ Lancer le diaporama complet</button></div><p class="tiny">${count} diapositives sources + ${sections.length} intercalaires · ${sections.length} services</p></div><div class="ppt-global-team-banner"><img src="assets/services_equipe.svg" alt="Les mascottes des sept services réunies"></div></section><div class="banner" style="margin-bottom:20px">🔄 Les ajouts, modifications, suppressions et changements d’ordre sont repris automatiquement depuis les présentations de ce navigateur. Pour réunir le travail réalisé sur plusieurs appareils, utilise les exports et imports de chaque service.</div><div class="section-head"><h2>Au programme de la formation</h2></div><div class="stack">${Object.keys(THEMES).map(id=>{const t=theme(id);const decks=data.presentations.filter(d=>d.theme===id&&Array.isArray(d.slides));const total=decks.reduce((n,d)=>n+d.slides.length,0);return `<article class="card"><div class="module-row"><img class="ppt-global-chapter-img" src="${t.img}" alt=""><div class="module-text"><strong>${pptEsc(t.name)}</strong><span class="tiny muted">${total} diapos · ${decks.length} présentation(s)</span><p class="tiny">${decks.map(d=>pptEsc(d.title)).join(' · ')||'Aucune présentation'}</p></div>${button('Ouvrir le service','open-service','btn small',`data-value="${id}"`)}</div></article>`}).join('')}</div>`;
}
function pptServiceTransferHtml(id){
 return `<div class="banner" style="margin:15px 0"><strong>📦 Partager les présentations de ce service</strong><p>Les données sont locales. Exporte ton travail et importe le fichier sur l’ordinateur de formation : seuls les diaporamas de ce service seront remplacés.</p><div class="row">${button('⬇ Exporter ce service','ppt-export-service','btn small',`data-theme="${id}"`)}${button('⬆ Importer ce service','ppt-import-service','btn small',`data-theme="${id}"`)}<input type="file" id="ppt-service-import" data-ppt-service-import="${id}" accept=".json,application/json" hidden></div></div>`;
}
async function pptImportService(input){
 const id=input.dataset.pptServiceImport,file=input.files?.[0];if(!file||!THEMES[id])return;
 try{
  const packet=JSON.parse(await file.text());
  if(packet.format!=='services-fun-presentations-v1'||packet.theme!==id||!Array.isArray(packet.presentations))throw Error('Ce fichier ne correspond pas au service sélectionné.');
  const safeId=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]+$/.test(x);
  const otherIds=new Set(data.presentations.filter(d=>d.theme!==id).map(d=>d.id));
  const deckIds=new Set();
  for(const d of packet.presentations){
   if(!d||d.theme!==id||!safeId(d.id)||d.id===PPT_GLOBAL_ID||otherIds.has(d.id)||deckIds.has(d.id)||typeof d.title!=='string'||!Array.isArray(d.slides))throw Error('Présentation invalide ou identifiant en conflit.');
   deckIds.add(d.id);const slideIds=new Set();
   for(const s of d.slides){if(!s||!safeId(s.id)||slideIds.has(s.id)||!Object.hasOwn(PPT_LAYOUTS,s.layout)||!Object.hasOwn(PPT_PALETTES,s.palette||'light')||!Object.hasOwn(PPT_TRANSITIONS,s.transition||'fade'))throw Error('Diapositive invalide.');slideIds.add(s.id);}
  }
  if(!confirm('Remplacer uniquement les présentations de « '+theme(id).name+' » par celles de ce fichier ? Les autres services et les quiz seront conservés.'))return;
  data.presentations=data.presentations.filter(d=>d.theme!==id).concat(packet.presentations);
  state.pptId=data.presentations.find(d=>d.theme===id)?.id||data.presentations[0]?.id||null;state.pptSlideId=null;
  save();render();pptToast('Service importé : le diaporama global est actualisé.');
 }catch(e){alert('Import impossible : '+e.message)}finally{input.value=''}
}

function pptDeck(){return data.presentations.find(d=>d.id===state.pptId)||data.presentations[0]||null;}
function pptSelectedSlide(){const d=pptDeck();return d?.slides.find(s=>s.id===state.pptSlideId)||d?.slides[0]||null;}
function pptDeckCards(themeId){const decks=data.presentations.filter(p=>!themeId||p.theme===themeId);return `<div class="ppt-deck-grid">${decks.map(d=>{const t=theme(d.theme);return `<article class="ppt-deck-card"><div class="ppt-deck-visual" style="--deck-color:${t.color}"><img src="${t.img}" alt="Mascotte de ${pptEsc(t.name)}" loading="lazy"/><span>📽️ ${d.slides.length} DIAPOS</span></div><div class="ppt-deck-copy"><span class="eyebrow">${pptEsc(t.name)}</span><h3>${pptEsc(d.title)}</h3><p>${pptEsc(d.description||'Présentation du service.')}</p><div class="row">${button('✏️ Modifier','ppt-edit','btn small',`data-id="${d.id}"`)}${button('▶ Lire','ppt-play','btn primary small',`data-id="${d.id}"`)}</div></div></article>`}).join('')}</div>`}
function pptHomeHtml(){const presentations=data.presentations||[];return `<section class="fun-hero ppt-welcome"><div class="fun-hero-copy"><span class="hero-sticker">✨ NOUVELLE FORMULE : PRÉSENTATIONS + GRAND QUIZ</span><h1>On présente. <span>On apprend.</span> On joue !</h1><p>${Object.keys(THEMES).length} services à expliquer en diaporama, puis un quiz commun pour défier toute l'équipe. Crée tes slides comme dans un mini PowerPoint et lance l’animation en un clic.</p><div class="row hero-buttons">${button('📽️ Mes présentations','navigate','btn primary',`data-value="presentations"`)}${button('🎯 Grand quiz des services','navigate','btn light',`data-value="quiz"`)}</div><div class="scribble">✦ DIAPOS • VIDÉOS • QUIZ • FUN</div></div><div class="hero-mascot"><div class="hero-mascot-photo"><img src="${theme('pose').img}" alt="Mascottes d'outillage à l'image de Leroy Merlin"/></div><span class="hero-speech">ACTION ! 🎬</span></div></section><div class="section-head fun-section-head"><div><span class="eyebrow">🛠️ TES ${Object.keys(THEMES).length} PRÉSENTATIONS</span><h2>Quel service va monter sur scène ?</h2><p class="tiny muted">Clique sur une carte pour créer, modifier ou lire son diaporama.</p></div><div class="confetti">★ ✷ ★</div></div><section class="service-cards">${pptGlobalTile()}${Object.entries(THEMES).map(([key,t],i)=>`<button class="service-card service-${key}" data-action="open-service" data-value="${key}"><div class="service-art"><img src="${t.img}" alt="${pptEsc(t.name)}" loading="lazy"/><span class="service-index">SERVICE ${String(i+1).padStart(2,'0')}</span></div><div class="service-body"><span class="service-tag">${pptEsc(t.tag)}</span><h3>${pptEsc(t.name)}</h3><p>${pptEsc(t.sub)}</p><span class="service-cta">Ouvrir les diaporamas <b>↗</b></span></div></button>`).join('')}</section><div class="ppt-quiz-cta"><div class="ppt-quiz-emoji">🎯</div><div><span class="eyebrow">LE DÉFI COLLECTIF</span><h2>Un seul espace quiz pour tous les services</h2><p>Mots mêlés, QCM, étapes à classer, associations et autres défis dans une même animation.</p></div>${button('Créer ou lancer un quiz ↗','navigate','btn primary',`data-value="quiz"`)}</div><section class="fun-lower"><div class="fun-numbers"><div><strong>${presentations.length}</strong><span>diaporamas</span></div><div><strong>${presentations.reduce((a,d)=>a+d.slides.length,0)}</strong><span>slides de présentation</span></div><div><strong>${Object.keys(TYPES).length}</strong><span>formats de jeux</span></div></div><div class="fun-note">💡 Maquette interne : les règles et contenus pédagogiques devront être validés par les référents de chaque service.</div></section>`;}
function pptAllHtml(){return `${intro('Mes présentations','Chaque service a ses propres diaporamas. Crée une séquence avec photos, vidéos, étapes et effets de transition.','📽️ PRÉSENTER • EXPLIQUER')}<div class="between" style="margin-bottom:24px"><span class="pill green">${data.presentations.length} présentations • ${Object.keys(THEMES).length} services</span>${button('⬇ Sauvegarder tout en JSON','export-json','btn')}</div>${pptGlobalTile()}${Object.entries(THEMES).map(([id,t])=>`<div class="ppt-universe"><div class="between"><h2>${t.emoji} ${pptEsc(t.name)}</h2>${button('＋ Ajouter un diaporama','ppt-new','btn small',`data-theme="${id}"`)}</div>${pptDeckCards(id)}</div>`).join('')}`;}
function pptServiceHtml(){const id=state.serviceTheme;const t=theme(id);const current=data.presentations.find(d=>d.theme===id);return `<button class="back-link" data-action="navigate" data-value="home">← Retour aux services</button><div class="service-banner ppt-service-banner" style="--service-color:${t.color}"><div class="service-banner-copy"><span class="hero-sticker">📽️ ATELIER DIAPORAMA</span><h1>${pptEsc(t.name)} à l’affiche !</h1><p>Construis une présentation avec des photos, des vidéos, des transitions et de grandes diapositives. Aucun quiz ici : le grand jeu commun a son propre espace.</p><div class="row">${button('＋ Nouveau diaporama','ppt-new','btn primary',`data-theme="${id}"`)}${current?button('▶ Lancer un exemple','ppt-play','btn light',`data-id="${current.id}"`):''}</div></div><img class="service-banner-image" src="${t.img}" alt="Mascotte ${pptEsc(t.name)}"/></div><div class="gallery-heading"><div><span class="eyebrow">🎨 TES DIAPORAMAS</span><h2>Créer, modifier et présenter</h2><p>Chaque présentation conserve ses propres diapositives.</p></div></div>${pptServiceTransferHtml(id)}${pptDeckCards(id)}<div class="gallery-heading"><div><span class="eyebrow">🧰 CATALOGUE DE MISES EN PAGE</span><h2>Une idée de diapo ?</h2><p>Clique sur un modèle pour l’ajouter à la présentation de ce service.</p></div><div class="games-counter">${Object.keys(PPT_LAYOUTS).length} MODÈLES</div></div>${pptLayoutGallery(id)}`;}
function pptLayoutArt(type){return {cover:'<span class="ppt-art-cover"><b>TITRE</b><i>🎬</i></span>',bullets:'<span class="ppt-art-lines">▰ ▰ ▰ ▰</span>',split:'<span class="ppt-art-split">▤ <b>▣</b></span>',image:'<span class="ppt-art-big">🏡</span>',video:'<span class="ppt-art-big">▶</span>',steps:'<span class="ppt-art-steps">① → ② → ③</span>',quote:'<span class="ppt-art-big">❝</span>',closing:'<span class="ppt-art-big">🏁</span>'}[type];}
function pptLayoutGallery(themeId){return `<div class="ppt-layout-grid">${Object.entries(PPT_LAYOUTS).map(([id,l])=>`<button class="ppt-layout-tile" data-action="ppt-add-layout" data-layout="${id}" data-theme="${themeId}"><div class="ppt-layout-art ppt-layout-${id}">${pptLayoutArt(id)}</div><strong>${l.emoji} ${pptEsc(l.name)}</strong><small>${pptEsc(l.desc)}</small><span>＋ Ajouter cette diapo</span></button>`).join('')}</div>`;}
const pptTextField=(title,key,value,kind='input',help='')=>`<label class="ppt-input"><strong>${pptEsc(title)}</strong>${kind==='textarea'?`<textarea rows="4" data-ppt-field="${key}" placeholder="À personnaliser...">${pptEsc(value||'')}</textarea>`:`<input data-ppt-field="${key}" value="${pptEsc(value||'')}" placeholder="À personnaliser..."/>`}${help?`<small>${pptEsc(help)}</small>`:''}</label>`;
function pptSafeImage(raw){const s=String(raw||'');if(/^assets\/[\w-]+\.(?:webp|svg)$/.test(s))return s;if(/^data:image\/(?:png|jpeg|webp);base64,[\w+/=]+$/.test(s))return s;try{const u=new URL(s);return u.protocol==='https:'?u.href:''}catch{return''}}
function pptImageMarkup(raw,alt='',cls='',fallback=''){const src=pptSafeImage(raw);return src?`<img class="${cls}" src="${pptEsc(src)}" alt="${pptEsc(alt)}" ${fallback?`data-ppt-fallback="${pptEsc(pptSafeImage(fallback))}"`:''}/>`:`<div class="ppt-image-placeholder ${cls}">🖼️<small>Ajoutez une image</small></div>`}
function pptMarkupSlide(s,deck){const t=theme(deck.theme);const points=String(s.bullets||'').split('\n').map(x=>x.trim()).filter(Boolean);const coverMascot=t.img;const title=pptEsc(s.title||'Titre de la diapositive');const subtitle=pptEsc(s.subtitle||'');const body=pptEsc(s.body||'').replace(/\n/g,'<br>');let inside='';switch(s.layout){
 case 'cover':inside=`<div class="ppt-text-area"><span class="ppt-label">${pptEsc(t.name)} · SERVICES.FUN</span><h1>${title}</h1><p>${subtitle}</p></div>${pptImageMarkup(coverMascot,t.name,'ppt-big-mascot')}`;break;
 case 'bullets':inside=`<span class="ppt-label">${pptEsc(t.name)} · À RETENIR</span><h2>${title}</h2><ul class="ppt-points">${points.map(p=>`<li>${pptEsc(p)}</li>`).join('')}</ul>`;break;
 case 'split':inside=`<span class="ppt-label">${pptEsc(t.name)} · L’ESSENTIEL</span><h2>${title}</h2><div class="ppt-split-content">${pptSplitPoints(s.body)}${pptImageMarkup(s.imageUrl,t.name,'ppt-split-image',t.img)}</div>`;break;
 case 'image':inside=`<span class="ppt-label">${pptEsc(t.name)} · VISUEL</span><h2>${title}</h2>${pptImageMarkup(s.imageUrl,t.name,'ppt-hero-image')}<p class="ppt-caption">${pptEsc(s.caption||'')}</p>`;break;
 case 'video':inside=`<span class="ppt-label">${pptEsc(t.name)} · PAUSE VIDÉO</span><h2>${title}</h2><div class="ppt-video-wrap" data-action="ppt-media">${videoEmbed(s.videoUrl)||'<div class="ppt-empty-media">▶️ <span>Renseigne une URL YouTube ou MP4 pour afficher ta vidéo.</span></div>'}</div><p class="ppt-caption">${body}</p>`;break;
 case 'steps':inside=`<span class="ppt-label">${pptEsc(t.name)} · ÉTAPE PAR ÉTAPE</span><h2>${title}</h2><div class="ppt-steps-list">${points.map((p,i)=>`<div><b>${i+1}</b><span>${pptEsc(p.replace(/^\d+\.\s*/,''))}</span></div>`).join('')}</div>`;break;
 case 'quote':inside=`<span class="ppt-label">${pptEsc(t.name)} · BON RÉFLEXE</span><span class="ppt-giant-quote">“</span><h2>${title}</h2><blockquote>${body}</blockquote>`;break;
 case 'closing':inside=`<span class="ppt-label">${pptEsc(t.name)} · ENSEMBLE</span><div class="ppt-finale">🏆<h1>${title}</h1><p>${subtitle}</p></div>`;break;
 default:inside=`<h2>${title}</h2><p>${body}</p>`;
 }
 return `<section class="ppt-slide-canvas ppt-palette-${s.palette||'light'} ppt-layout-canvas-${s.layout} ${deck.theme==='fidelite'?'ppt-loyalty-slide':''}">${inside}<footer><span>SERVICES.FUN <i>★</i> LEROY MERLIN CALAIS</span><span>${pptEsc(t.name)}</span></footer></section>`;}
function pptEditHtml(){const d=pptDeck();if(!d)return `${intro('Atelier de diaporama','Crée une présentation pour commencer.')}${button('Retour aux services','navigate','btn',`data-value="home"`)}`;const s=pptSelectedSlide();const t=theme(d.theme);return `<div class="between ppt-editor-top"><div><span class="eyebrow">🎬 STUDIO DE PRÉSENTATION · ${pptEsc(t.name)}</span><h1>${pptEsc(d.title)}</h1><p class="tiny muted">Modifie une diapositive, ajoute tes médias et lance l’aperçu. Sauvegarde automatique sur cet appareil.</p></div><div class="row">${button('← Service','open-service','btn small',`data-value="${d.theme}"`)}${button('⧉ Dupliquer','ppt-duplicate-deck','btn small')}${button('🗑 Supprimer','ppt-delete-deck','btn danger small')}${button('▶ Lire le diaporama','ppt-play','btn primary',`data-id="${d.id}"`)}</div></div><div class="ppt-editor-layout"><aside class="ppt-slides-rail"><div class="between"><strong>📑 Diapositives (${d.slides.length})</strong>${button('＋','ppt-pick','btn small icon')}</div>${d.slides.map((sl,i)=>`<button class="ppt-rail-slide ${sl.id===s?.id?'selected':''}" data-action="ppt-select-slide" data-id="${sl.id}"><span>${String(i+1).padStart(2,'0')} · ${PPT_LAYOUTS[sl.layout]?.emoji||''}</span><strong>${pptEsc(sl.title||'Sans titre')}</strong><small>${pptEsc(PPT_LAYOUTS[sl.layout]?.name||'')}</small></button>`).join('')}<div class="ppt-rail-foot">${button('＋ Nouvelle diapositive','ppt-pick','btn primary small')}</div></aside><div class="ppt-editor-main"><section class="card ppt-metadata"><div class="form-grid">${pptTextField('Nom du diaporama','deck-title',d.title)}${pptTextField('Description','deck-description',d.description)}</div></section>${s?`<div class="ppt-editor-actions"><div class="row"><span class="pill dark">🎞️ ${PPT_LAYOUTS[s.layout]?.name}</span><span class="pill green">Slide ${d.slides.indexOf(s)+1}/${d.slides.length}</span></div><div class="row">${button('↑','ppt-move-up','btn small icon',`title="Monter"`)}${button('↓','ppt-move-down','btn small icon',`title="Descendre"`)}${button('⧉','ppt-duplicate-slide','btn small icon',`title="Dupliquer"`)}${button('✕','ppt-delete-slide','btn danger small icon',`title="Supprimer"`)}</div></div><div class="ppt-editor-preview"><div class="ppt-preview-ratio">${pptMarkupSlide(s,d)}</div></div><div class="card ppt-slide-options"><div class="between"><h2>✏️ Personnaliser la diapo</h2><span class="pill amber">Enregistrement local</span></div><div class="form-grid"><label class="ppt-input"><strong>Disposition</strong><select data-ppt-field="layout">${Object.entries(PPT_LAYOUTS).map(([k,l])=>`<option value="${k}" ${s.layout===k?'selected':''}>${l.emoji} ${l.name}</option>`).join('')}</select></label><label class="ppt-input"><strong>Transition</strong><select data-ppt-field="transition">${Object.entries(PPT_TRANSITIONS).map(([k,v])=>`<option value="${k}" ${s.transition===k?'selected':''}>${v}</option>`).join('')}</select></label><label class="ppt-input"><strong>Ambiance de couleurs</strong><select data-ppt-field="palette">${Object.entries(PPT_PALETTES).map(([k,v])=>`<option value="${k}" ${s.palette===k?'selected':''}>${v}</option>`).join('')}</select></label>${pptTextField('Titre','title',s.title)}${['cover','closing'].includes(s.layout)?pptTextField('Sous-titre','subtitle',s.subtitle):''}${['bullets','steps'].includes(s.layout)?pptTextField('Points ou étapes (une par ligne)','bullets',s.bullets,'textarea'):''}${['split','quote','video'].includes(s.layout)?pptTextField('Texte ou message','body',s.body,'textarea'):''}${['image','split'].includes(s.layout)?pptTextField('URL de l’image (HTTPS)','imageUrl',s.imageUrl,'input','Ou importe une image sur ton appareil ci-dessous.'):''}${['image','split'].includes(s.layout)?`<label class="ppt-input"><strong>📷 Importer une image</strong><input type="file" data-ppt-upload="image" accept="image/png,image/jpeg,image/webp"/><small>Photo réduite automatiquement pour limiter la taille de la sauvegarde.</small></label>`:''}${s.layout==='image'?pptTextField('Légende','caption',s.caption):''}${s.layout==='video'?pptTextField('Lien vidéo YouTube ou MP4 HTTPS','videoUrl',s.videoUrl,'input','Les liens YouTube et vidéos MP4 publiques peuvent être intégrés.'):''}${pptTextField('Notes de l’animateur','notes',s.notes,'textarea','Ces notes ne sont pas projetées ; elles restent dans l’éditeur.')}</div></div>`:`<div class="card empty">Aucune diapositive. Ajoute ton premier modèle.</div>`}<section class="ppt-editor-gallery"><h2>➕ Ajouter une diapositive</h2><p class="tiny muted">Choisis parmi les huit mises en page.</p>${pptLayoutGallery(d.theme)}</section><div class="row" style="margin:20px 0">${button('↓ Sauvegarder mes données','export-json','btn')}${button('▶ Présenter sur grand écran','ppt-play','btn primary',`data-id="${d.id}"`)}</div></div></div>`;}
function quizHubHtml(){const all=data.modules||[];return `<section class="ppt-quiz-hub-hero"><div><span class="hero-sticker">🏆 L’ARÈNE DE L’ÉQUIPE</span><h1>Le Grand Quiz <em>des Services !</em></h1><p>Un seul endroit pour inventer les défis de tous les services. Mélange livraison, financement, pose, location, SAV, retrait 2 h et fidélisation client dans la même partie.</p><div class="row">${button('＋ Créer un nouveau quiz','new-module','btn primary')}${button('🎨 Éditer mes quiz','goto-atelier','btn light')}${all[0]?button('▶ Lancer le grand quiz','launch-presenter','btn light',`data-id="${all[0].id}"`):''}</div></div><div class="ppt-quiz-hub-mascot">🎲🏆</div></section><div class="gallery-heading"><div><span class="eyebrow">🎨 LES FORMATS DISPONIBLES</span><h2>Choisis ton prochain jeu</h2><p>Chaque vignette ajoute une diapositive au quiz général. Tu peux ensuite changer la question, les réponses et le service concerné.</p></div><div class="games-counter">${Object.keys(TYPES).length} JEUX</div></div>${pptQuizGallery()}<div class="gallery-heading"><div><span class="eyebrow">🧠 MES QUESTIONNAIRES</span><h2>Quiz prêts à modifier ou lancer</h2><p>Les anciens questionnaires sont conservés ici comme ressources, plus aucun n’est intégré aux présentations des services.</p></div></div><section class="existing-modules">${all.map(m=>`<article class="existing-module"><div class="module-chip-icon">🎯</div><div><strong>${pptEsc(m.title)}</strong><p>${m.slides.length} questions • ${pptEsc(m.subtitle)}</p></div><div class="row">${button('✏️ Modifier','edit-module','btn small',`data-id="${m.id}"`)}${button('▶ Jouer','launch-presenter','btn primary small',`data-id="${m.id}"`)}</div></article>`).join('')}</section>`;}
function pptQuizGallery(targetModuleId){return `<div class="game-gallery">${Object.entries(TYPES).map(([key,t])=>`<button class="game-tile" data-action="ppt-quiz-add" data-value="${key}" ${targetModuleId?`data-module="${pptEsc(targetModuleId)}"`:''}><span class="game-art art-${key}">${thumbnail(key)}</span><span class="game-tile-body"><strong>${pptEsc(t.label)}</strong><small>${pptEsc(t.desc)}</small><span class="game-tile-link">＋ Ajouter au quiz ↗</span></span></button>`).join('')}</div>`;}
function pptPlayerHtml(){const pp=state.pptPlayer;if(!pp)return'';const d=pptPlayableDeck(pp.deckId);if(!d)return'';if(pp.ended)return `<div class="ppt-player-overlay" role="dialog" aria-modal="true"><div class="ppt-end"><span>🎉</span><h1>Présentation terminée !</h1><p>${pptEsc(d.title)}</p><div class="row">${button('↻ Recommencer','ppt-restart','btn primary')}${button('✕ Quitter','ppt-close','btn')}</div></div></div>`;const s=d.slides[pp.index];if(!s)return'';const source=d.entries?.[pp.index]?.deck||d;return `<div class="ppt-player-overlay" role="dialog" aria-modal="true" aria-label="Diaporama ${pptEsc(d.title)}"><header class="ppt-player-top"><strong>▶ ${pptEsc(d.title)}</strong><div class="row"><span>${pp.index+1} / ${d.slides.length}</span>${button('⛶ Plein écran','ppt-fullscreen','btn small')}${button('✕ Fermer','ppt-close','btn small')}</div></header><div class="ppt-player-body"><div class="ppt-present-stage ppt-transition-${s.transition||'fade'}" data-action="ppt-next">${pptMarkupSlide(s,source)}</div></div><footer class="ppt-player-bottom"><span>Clique sur la diapo ou utilise les flèches ← → pour avancer • Échap pour quitter</span><div class="row">${button('← Précédente','ppt-prev','btn small')}${button(pp.index===d.slides.length-1?'Terminer ✓':'Suivante →','ppt-next','btn primary small')}</div></footer></div>`;}
function pptToast(text){toast(text)}
function pptOpenEditor(id){if(!data.presentations.some(d=>d.id===id))return;state.pptId=id;state.pptSlideId=null;state.view='pptedit';render();window.scrollTo(0,0)}
function pptLaunch(id){const d=pptPlayableDeck(id);if(!d||!d.slides.length){pptToast('Ajoute une diapositive pour démarrer.');return}state.pptPlayer={deckId:d.id,index:0,ended:false};document.body.style.overflow='hidden';render()}
function pptClose(){state.pptPlayer=null;document.body.style.overflow='';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});render()}
function pptMove(dir){const p=state.pptPlayer;if(!p)return;const d=pptPlayableDeck(p.deckId);if(!d)return;if(dir<0){p.index=Math.max(0,p.index-1);p.ended=false;}else if(p.index>=d.slides.length-1){p.ended=true;}else p.index++;render();}
function pptDo(action,el){let d=pptDeck();let s=pptSelectedSlide();switch(action){
 case 'ppt-global-open':state.view='pptglobal';render();window.scrollTo(0,0);return true;
 case 'ppt-export-service':{const id=el.dataset.theme;if(THEMES[id])download('services-fun-'+id+'.json',JSON.stringify({format:'services-fun-presentations-v1',theme:id,presentations:data.presentations.filter(d=>d.theme===id)},null,2),'application/json');return true;}
 case 'ppt-import-service':document.querySelector('#ppt-service-import')?.click();return true;
 case 'ppt-new':{const id=el.dataset.theme||state.serviceTheme||'pose';const title=prompt('Titre du nouveau diaporama :',`Présentation ${theme(id).name}`);if(!title?.trim())return true;const deck=makePresentation(id,title.trim());data.presentations.push(deck);save();pptOpenEditor(deck.id);pptToast('Diaporama créé !');return true;}
 case 'ppt-edit':pptOpenEditor(el.dataset.id);return true;
 case 'ppt-duplicate-deck':{if(!d)return true;const c=clone(d);c.id=uid();c.title+=' (copie)';c.slides.forEach(x=>x.id=uid());data.presentations.push(c);save();pptOpenEditor(c.id);pptToast('Présentation dupliquée !');return true;}
 case 'ppt-delete-deck':{if(!d||!confirm(`Supprimer définitivement « ${d.title} » de ce navigateur ?`))return true;const tid=d.theme;data.presentations=data.presentations.filter(x=>x.id!==d.id);state.pptId=data.presentations[0]?.id||null;state.pptSlideId=null;state.serviceTheme=tid;state.view='service';save();render();pptToast('Présentation supprimée.');return true;}
 case 'ppt-play':pptLaunch(el.dataset.id);return true;
 case 'ppt-close':pptClose();return true;
 case 'ppt-media':return true;
 case 'ppt-next':pptMove(1);return true;
 case 'ppt-prev':pptMove(-1);return true;
 case 'ppt-restart':if(state.pptPlayer){state.pptPlayer.index=0;state.pptPlayer.ended=false;render()}return true;
 case 'ppt-fullscreen':{const target=document.querySelector('.ppt-player-overlay');if(target&&target.requestFullscreen)target.requestFullscreen().catch(()=>pptToast('Le navigateur refuse le plein écran.'));return true;}
 case 'ppt-select-slide':state.pptSlideId=el.dataset.id;render();return true;
 case 'ppt-pick':document.querySelector('.ppt-editor-gallery')?.scrollIntoView({behavior:'smooth',block:'start'});return true;
 case 'ppt-add-layout':{const lay=el.dataset.layout;const tid=el.dataset.theme||state.serviceTheme;if(!PPT_LAYOUTS[lay])return true;if(!d||d.theme!==tid){d=data.presentations.find(x=>x.theme===tid)||null;if(!d){d=makePresentation(tid);data.presentations.push(d)}}const sl=makePptSlide(lay,d.theme);d.slides.push(sl);state.pptId=d.id;state.pptSlideId=sl.id;state.view='pptedit';save();render();pptToast('Diapositive ajoutée !');return true;}
 case 'ppt-delete-slide':if(!d||!s)return true;if(!confirm('Supprimer cette diapositive ?'))return true;d.slides=d.slides.filter(x=>x.id!==s.id);state.pptSlideId=d.slides[0]?.id||null;save();render();return true;
 case 'ppt-duplicate-slide':{if(!d||!s)return true;const i=d.slides.indexOf(s),c=clone(s);c.id=uid();d.slides.splice(i+1,0,c);state.pptSlideId=c.id;save();render();return true;}
 case 'ppt-move-up':case 'ppt-move-down':{if(!d||!s)return true;const i=d.slides.indexOf(s),j=i+(action==='ppt-move-up'?-1:1);if(j>=0&&j<d.slides.length){[d.slides[i],d.slides[j]]=[d.slides[j],d.slides[i]];save();render()}return true;}
 case 'ppt-quiz-add':{const type=el.dataset.value;if(!TYPES[type])return true;let mod=data.modules.find(m=>m.id===(el.dataset.module||'quiz-global-services'))||data.modules[0];if(!mod){mod={id:'quiz-global-services',theme:'pose',title:'Grand Quiz des Services',subtitle:'Une partie pour tous les services',slides:[]};data.modules.push(mod)}const sl=slideDefault(type);sl.service='livraison';mod.slides.push(sl);state.moduleId=mod.id;state.slideId=sl.id;state.filter='all';state.view='atelier';save();render();pptToast('Défi ajouté au Grand Quiz !');return true;}
 default:return false;
 }}
function pptHandleLiveInput(el){const key=el.dataset.pptField;if(!key||el.tagName==='SELECT')return false;const d=pptDeck(),s=pptSelectedSlide();if(!d)return false;const obj=key.startsWith('deck-')?d:s;if(!obj)return false;obj[key.startsWith('deck-')?key.slice(5):key]=el.value;save();if(key==='deck-title'){const heading=document.querySelector('.ppt-editor-top h1');if(heading)heading.textContent=el.value;}else if(!key.startsWith('deck-')&&!['imageUrl','videoUrl'].includes(key)){const preview=document.querySelector('.ppt-preview-ratio');if(preview)preview.innerHTML=pptMarkupSlide(s,d);}return true;}
function pptHandleChange(el){if(el.dataset.pptServiceImport){pptImportService(el);return true;}const key=el.dataset.pptField;if(key){const d=pptDeck(),s=pptSelectedSlide();if(!d)return true;const dest=key.startsWith('deck-')?d:s;if(!dest)return true;dest[key.startsWith('deck-')?key.slice(5):key]=el.value;save();render();return true;}if(el.dataset.pptUpload==='image'&&el.files?.[0]){const file=el.files[0];if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>10*1024*1024){alert('Choisis un PNG, JPG ou WEBP de 10 Mo maximum.');return true;}const d=pptDeck(),slide=pptSelectedSlide(),slideId=slide?.id,deckId=d?.id;if(!slide)return true;const fr=new FileReader();fr.onload=()=>{const img=new Image();img.onload=()=>{const canvas=document.createElement('canvas');const ratio=Math.min(1,1280/Math.max(img.width,img.height));canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);const deck=data.presentations.find(x=>x.id===deckId);const dest=deck?.slides.find(x=>x.id===slideId);if(!dest)return;dest.imageUrl=canvas.toDataURL('image/jpeg',.79);save();render();pptToast('Image importée. Pense à exporter tes données en JSON.');};img.src=fr.result;};fr.readAsDataURL(file);return true;}return false;}

// A remote illustration must not leave the slide empty if its host is unavailable.
document.addEventListener('error',event=>{const el=event.target;const fallback=el?.dataset?.pptFallback;if(fallback&&el.tagName==='IMG'){delete el.dataset.pptFallback;el.src=fallback;}},true);

/* Recalculate when a slide is rendered, edited, resized or enters fullscreen. */
(function(){
 let pending=false;
 function fitSlides(){
  pending=false;
  document.querySelectorAll('.ppt-slide-canvas').forEach(canvas=>{
   const list=canvas.querySelector('.ppt-points');
   if(!list||!canvas.clientHeight)return;
   canvas.style.setProperty('--ppt-fit','1');
   for(let scale=1;scale>0.38&&(list.scrollHeight>list.clientHeight+1||list.scrollWidth>list.clientWidth+1);){
    scale=Math.max(.38,scale-.05);
    canvas.style.setProperty('--ppt-fit',scale.toFixed(2));
   }
  });
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(fitSlides);}}
 document.addEventListener('DOMContentLoaded',()=>{
  const app=document.getElementById('app');
  if(app)new MutationObserver(schedule).observe(app,{childList:true,subtree:true,characterData:true});
  window.addEventListener('resize',schedule);
  document.addEventListener('fullscreenchange',schedule);
  if(document.fonts)document.fonts.ready.then(schedule);
  schedule();
 });
})();
