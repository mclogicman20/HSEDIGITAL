/*
  # Seed Safety Instructions Data

  1. Instructions Content
    - Fire permit instructions (Permis de feu)
    - Work at height instructions (Travail en hauteur)
    - Confined space instructions (Espace confiné)

  2. Structure
    - Each permit type has 5 sections: object, risks, PPE, measures, emergency
    - Instructions are in French as per industrial HSE standards
*/

-- Fire Permit Instructions
INSERT INTO instructions (permit_type, section, content, order_num) VALUES
('fire', 'OBJET', 'Ce permis autorise l''exécution de travaux par points chauds susceptibles de provoquer un incendie. Cela inclut : soudage, découpage, meulage, et tous travaux générant des étincelles, flammes ou chaleur excessive.', 1),
('fire', 'RISQUES IDENTIFIÉS', 'Incendie et explosion\nBrûlures thermiques\nInhalation de fumées toxiques\nÉmission d''étincelles pouvant atteindre des zones éloignées\nIgnition de matériaux combustibles ou poussières inflammables', 2),
('fire', 'EPI OBLIGATOIRES', 'Vêtements de protection ignifugés\nGants résistants à la chaleur\nLunettes de protection ou écran facial\nChaussures de sécurité\nMasque respiratoire si nécessaire', 3),
('fire', 'MESURES PRÉVENTIVES', 'Vérifier l''absence de matériaux combustibles dans un rayon de 11 mètres\nPrévoir un extincteur adapté (ABC ou CO2) à proximité immédiate\nDésigner une personne pour la surveillance feu pendant et 60 minutes après les travaux\nÉtablir un balisage de la zone de travail\nVérifier les conditions météorologiques (vent, chaleur)\nS''assurer de la disponibilité des moyens d''alerte incendie', 4),
('fire', 'PROCÉDURE D''URGENCE', 'En cas d''incendie :\n1. Alerter immédiatement les secours et le responsable HSE\n2. Utiliser les extincteurs disponibles si le feu est maîtrisable\n3. Évacuer la zone si le feu se propage\n4. Ne pas réintégrer la zone avant autorisation\n5. Surveiller la zone pendant au moins 2 heures après extinction', 5);

-- Height Work Instructions
INSERT INTO instructions (permit_type, section, content, order_num) VALUES
('height', 'OBJET', 'Ce permis autorise les travaux en hauteur à partir de 2 mètres. Tout travail en élévation nécessitant l''utilisation d''échelles, échafaudages, nacelles ou plateformes est concerné.', 1),
('height', 'RISQUES IDENTIFIÉS', 'Chute de hauteur\nChute d''objets\nBasculement d''échafaudage ou échelle\nÉlectrocution (proximité lignes électriques)\nTroubles musculo-squelettiques\nVertiges et malaises', 2),
('height', 'EPI OBLIGATOIRES', 'Harnais de sécurité avec point d''ancrage certifié\nCasque de protection\nChaussures de sécurité antidérapantes\nGants adaptés\nLunettes de protection', 3),
('height', 'MESURES PRÉVENTIVES', 'Inspecter le harnais et les lignes de vie avant utilisation\nVérifier la stabilité de l''échafaudage ou de la plateforme\nDélimiter et baliser la zone en dessous des travaux\nVérifier les conditions météorologiques (vent, pluie)\nS''assurer que le personnel est formé au travail en hauteur\nMaintenir une communication constante avec l''équipe au sol\nNe jamais travailler seul en hauteur', 4),
('height', 'PROCÉDURE D''URGENCE', 'En cas d''incident :\n1. Alerter immédiatement les secours et le responsable HSE\n2. Ne pas déplacer une personne blessée sauf danger imminent\n3. Sécuriser la zone et empêcher l''accès\n4. Prévoir un plan de sauvetage en hauteur\n5. Administrer les premiers secours si qualifié\n6. Attendre l''arrivée des secours professionnels', 5);

-- Confined Space Instructions
INSERT INTO instructions (permit_type, section, content, order_num) VALUES
('confined_space', 'OBJET', 'Ce permis concerne les interventions dans des espaces confinés : réservoirs, cuves, canalisations, fosses, tranchées profondes, ou tout espace clos avec accès restreint et ventilation limitée.', 1),
('confined_space', 'RISQUES IDENTIFIÉS', 'Asphyxie (manque d''oxygène)\nIntoxication (gaz toxiques : H2S, CO, CO2)\nExplosion (atmosphère explosive)\nNoyade ou ensevelissement\nHypothermie ou coup de chaleur\nDifficultés d''évacuation', 2),
('confined_space', 'EPI OBLIGATOIRES', 'Détecteur multigaz calibré et opérationnel\nAppareil respiratoire isolant (ARI) si nécessaire\nHarnais avec système de récupération\nVêtements adaptés\nCasque avec lampe frontale\nGants et chaussures de sécurité', 3),
('confined_space', 'MESURES PRÉVENTIVES', 'Mesurer l''atmosphère avant entrée (O2, gaz toxiques, explosifs)\nAssurer une ventilation forcée continue\nDésigner un surveillant à l''extérieur en permanence\nÉtablir un système de communication (radio, signaux)\nPrévoir un moyen de récupération rapide (treuil, harnais)\nConsigner les énergies (électrique, mécanique, fluides)\nLimiter le temps d''intervention\nÉtablir un permis de pénétration', 4),
('confined_space', 'PROCÉDURE D''URGENCE', 'En cas d''urgence :\n1. Ne JAMAIS entrer sans équipement de protection adapté\n2. Alerter immédiatement les secours spécialisés\n3. Le surveillant ne doit pas quitter son poste\n4. Utiliser le système de récupération pour extraire la victime\n5. Ventiler massivement l''espace\n6. Administrer l''oxygène si disponible et si formé\n7. Attendre les équipes de secours formées aux espaces confinés', 5);
