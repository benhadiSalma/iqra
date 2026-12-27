/* Faits : catégorie|titre|texte. AJOUTER EN FIN DE BLOC seulement. */
const FAITS = `
termes|Fatwa|Un avis juridique religieux donné par un savant qualifié, le mufti, en réponse à une question précise. Ce n'est ni une loi ni une condamnation : contrairement au jugement d'un juge (cadi), elle n'est en principe pas contraignante.
termes|Charia|Littéralement « le chemin qui mène à l'eau ». Le mot désigne la voie révélée par Allah. L'effort humain pour la comprendre et l'appliquer s'appelle le fiqh.
termes|Fiqh|Le mot veut dire « compréhension profonde ». C'est la discipline qui tire des règles pratiques à partir du Coran, de la Sunna, du consensus et du raisonnement.
termes|Madhhab|Une école de droit musulman. Les quatre grandes écoles sunnites sont hanafite, malikite, chafiite et hanbalite. Elles s'accordent sur l'essentiel et diffèrent sur des détails.
termes|Ijtihad|L'effort de réflexion d'un savant qualifié pour trouver une règle quand les textes ne tranchent pas clairement. La racine est la même que celle de « jihad » : l'effort.
termes|Jihad|Littéralement « l'effort ». Le terme couvre la lutte contre ses propres défauts, l'effort par le savoir ou la parole, et le combat armé, que les juristes classiques ont encadré par des conditions strictes.
termes|Ijma|Le consensus des savants sur une question. C'est l'une des sources du droit musulman, après le Coran et la Sunna.
termes|Qiyas|Le raisonnement par analogie. Exemple classique : le Coran interdit le vin, les juristes étendent l'interdiction à toute substance qui enivre, car la cause est la même.
termes|Sunna|La voie du Prophète ﷺ : ses paroles, ses actes et ce qu'il a approuvé. En fiqh, « sunna » désigne aussi un acte recommandé mais non obligatoire.
termes|Hadith|Un récit rapportant une parole, un acte ou une approbation du Prophète ﷺ. Il comporte deux parties : l'isnad, la chaîne des rapporteurs, et le matn, le texte.
termes|Isnad|La chaîne de transmission d'un hadith : qui l'a entendu de qui. Les savants ont étudié la fiabilité et la mémoire de milliers de rapporteurs, une discipline appelée « ilm ar-rijal », la science des hommes.
termes|Sahih, hasan, da'if|Trois degrés d'un hadith : authentique, bon, faible. Un hadith faible a un défaut dans sa chaîne ou son texte ; un hadith mawdu' est, lui, carrément inventé.
termes|Hadith qudsi|Un hadith où le Prophète ﷺ rapporte une parole d'Allah. Il se distingue du Coran : on ne le récite pas dans la prière et il n'a pas le même statut.
termes|Mutawatir|Se dit d'un texte transmis par tant de personnes, à chaque génération, qu'une entente pour mentir est inconcevable. Le Coran est transmis de cette façon.
termes|Tawhid|L'unicité d'Allah, le cœur de l'islam. Son contraire est le shirk, le fait de Lui associer quelqu'un ou quelque chose.
termes|Taqwa|Souvent traduit par « crainte d'Allah » ou « piété ». La racine évoque l'idée de se protéger : vivre avec la conscience d'Allah et éviter ce qui Lui déplaît.
termes|Ihsan|L'excellence. Dans le célèbre hadith de Gabriel : adorer Allah comme si tu Le voyais, car si tu ne Le vois pas, Lui te voit.
termes|Islam, iman, ihsan|Les trois degrés du hadith de Gabriel : les actes (islam), la foi (iman) et l'excellence (ihsan).
termes|Halal et haram|Halal : permis. Haram : interdit. Entre les deux, le fiqh distingue l'obligatoire, le recommandé, le neutre (mubah) et le déconseillé (makruh).
termes|Makruh|Un acte déconseillé : s'en abstenir est récompensé, le commettre n'est pas un péché en soi. L'école hanafite distingue en plus un makruh proche de l'interdit.
termes|Bid'a|Une innovation en matière religieuse. Les savants ont débattu de sa portée : certains condamnent toute innovation dans le culte, d'autres, comme an-Nawawi, distinguent plusieurs catégories.
termes|Zakat|L'aumône obligatoire, l'un des cinq piliers. Le mot évoque la purification et la croissance. Sur l'épargne au-dessus du seuil (nisab), elle est de 2,5 % par année lunaire.
termes|Sadaqa|L'aumône volontaire. Le mot vient de la même racine que « sidq », la sincérité. Un sourire ou un service rendu peuvent en être une.
termes|Waqf|Un bien immobilisé pour toujours au profit d'une cause : hôpital, école, fontaine. Les waqfs ont financé une grande partie des services publics du monde musulman.
termes|Riba|L'usure ou l'intérêt, interdit par le Coran (2:275). La finance islamique cherche des alternatives fondées sur la vente, la location ou le partage des profits et des pertes.
termes|Sourate mecquoise ou médinoise|On classe les sourates selon leur révélation avant ou après l'Hégire. Les mecquoises parlent surtout de foi et d'au-delà, les médinoises davantage de vie sociale et de règles.
termes|Tafsir|L'explication du Coran. Parmi les plus connus : ceux d'at-Tabari, d'al-Qurtubi et d'Ibn Kathir.
termes|Tajwid|L'art de réciter correctement le Coran : chaque lettre reçoit son point d'articulation et ses qualités. La racine signifie « embellir, faire avec excellence ».
termes|Hafiz|Celui qui a mémorisé tout le Coran. Le mot signifie « gardien ». Chez les spécialistes, il désigne aussi un grand maître du hadith.
termes|Dhikr|Le rappel d'Allah, par la langue ou par le cœur. Les formules courtes comme « Subhan Allah » en font partie.
termes|Tawakkul|S'en remettre à Allah après avoir fait sa part. L'image classique vient d'un hadith rapporté par at-Tirmidhi : attache ta chamelle, puis place ta confiance en Allah.
termes|Sabr|La patience, mais active : endurer l'épreuve, persévérer dans le bien et se retenir du mal.
termes|Fitra|La nature originelle de l'être humain, portée à reconnaître son Créateur.
termes|Nafs|L'âme ou l'ego. Le Coran évoque l'âme qui incite au mal (12:53), l'âme qui se blâme (75:2) et l'âme apaisée (89:27).
termes|Oumma|La communauté des croyants. Le mot est lié à la même racine que « umm », la mère, selon beaucoup de linguistes arabes.
termes|Ahl al-Kitab|« Les gens du Livre » : dans le Coran, d'abord les juifs et les chrétiens, qui ont reçu une révélation antérieure.
termes|Sahabi|Un compagnon : quelqu'un qui a rencontré le Prophète ﷺ en croyant en lui et est mort musulman. La génération suivante est celle des tabi'un.
termes|Salaf|« Les prédécesseurs » : les premières générations de musulmans, vues comme un modèle.
termes|Barzakh|Le monde intermédiaire entre la mort et la Résurrection. Le mot signifie « barrière ».
termes|Qibla|La direction de la Kaaba, vers laquelle on prie. Elle était d'abord tournée vers Jérusalem, puis a changé environ seize ou dix-sept mois après l'Hégire.
termes|In sha Allah|« Si Allah le veut. » L'expression vient d'une recommandation coranique (18:23-24) : ne pas dire « je ferai cela demain » sans l'ajouter.
fiqh|À quoi sert un mufti ?|Il répond à un cas concret en tenant compte de la personne, du lieu et de l'époque. C'est pourquoi deux personnes peuvent recevoir des réponses différentes à une question qui semble identique.
fiqh|Pourquoi les savants divergent|Un mot arabe peut avoir plusieurs sens, un hadith peut être jugé fiable par l'un et pas par l'autre, et les méthodes diffèrent. La divergence (ikhtilaf) est une discipline étudiée à part entière.
fiqh|Oublier et manger pendant le jeûne|Celui qui mange ou boit par oubli continue son jeûne, d'après un hadith d'al-Bukhari et Muslim. La majorité le juge valide ; l'école malikite demande de rattraper le jour en Ramadan.
fiqh|Prier en voyage|Le voyageur peut raccourcir les prières de quatre unités à deux. La distance retenue par beaucoup de juristes tourne autour de 80 km ; d'autres s'en tiennent à ce que l'usage appelle un voyage.
fiqh|Pas d'eau pour les ablutions ?|Le tayammum permet de se purifier avec de la terre propre quand l'eau manque ou qu'elle est nuisible, par exemple en cas de maladie (Coran 5:6).
fiqh|La nécessité lève l'interdit|Une règle célèbre du fiqh : « les nécessités rendent permis ce qui est interdit », dans la limite de la nécessité. Elle s'appuie notamment sur le verset 2:173.
fiqh|La certitude ne s'efface pas par le doute|Une des cinq grandes maximes du fiqh. Exemple : tu es sûr d'avoir fait tes ablutions mais tu doutes de les avoir perdues ? Tu restes sur la certitude.
fiqh|La difficulté appelle la facilité|Autre grande maxime : quand une obligation devient trop pénible, la règle prévoit un allègement, comme prier assis quand on ne peut pas tenir debout.
fiqh|Pas de tort, pas de tort en retour|« La darar wa la dirar » : une maxime tirée d'un hadith, utilisée pour trancher des affaires de voisinage, de commerce ou de santé.
fiqh|Les actes valent selon leurs buts|Première des cinq grandes maximes, issue du hadith sur les intentions. Le même geste, donner de l'argent, peut être un cadeau, un prêt ou une aumône.
fiqh|L'usage fait loi|« Al-'ada muhakkama » : quand les textes ne précisent pas, la coutume locale peut servir de référence, par exemple dans les contrats.
fiqh|Les objectifs de la charia|Al-Ghazali puis ach-Chatibi ont décrit cinq biens que la loi protège : la religion, la vie, la raison, la descendance et les biens. On les appelle les maqasid.
fiqh|Où placer les mains en prière ?|La plupart des écoles posent la main droite sur la gauche. Beaucoup de malikites prient les bras le long du corps. Les deux pratiques sont anciennes et la prière est valide.
fiqh|Le qunut du matin|L'invocation debout à la prière du Fajr est régulière chez les malikites et les chafiites, mais pas chez les hanafites ni les hanbalites, sauf circonstances graves.
fiqh|Zakat al-fitr : nourriture ou argent ?|La majorité des écoles demandent de la nourriture. Les hanafites acceptent sa valeur en argent, un avis suivi aujourd'hui par de nombreuses institutions.
fiqh|La musique|Sujet classique de divergence. Beaucoup de juristes ont interdit la plupart des instruments ; d'autres, comme Ibn Hazm, ont jugé qu'aucun texte authentique ne l'interdit clairement.
fiqh|Le café a été interdit|Au XVIe siècle, des juristes de La Mecque l'ont fait interdire en 1511, le comparant à une substance enivrante. L'interdiction n'a pas tenu : le café est devenu la boisson des soirées d'étude.
fiqh|Malade pendant le Ramadan|Le Coran dispense le malade et le voyageur, qui rattrapent les jours plus tard (2:185). Pour une maladie durable, les juristes prévoient de nourrir un pauvre par jour.
fiqh|Suivre une école, obligatoire ?|Beaucoup de savants le conseillent à celui qui n'est pas spécialiste, d'autres recommandent de suivre l'avis d'un savant de confiance. Pour ton cas personnel, demande à quelqu'un de qualifié.
fiqh|« Je ne sais pas »|On rapporte que l'imam Malik répondait très souvent « je ne sais pas » aux questions qu'on lui posait, même à des gens venus de loin. Une leçon d'honnêteté restée célèbre.
islam|Le premier mot révélé|« Iqra » : lis, ou récite. C'est le début de la sourate Al-'Alaq (96), selon le récit le plus répandu.
islam|Combien de sourates ?|Le Coran compte 114 sourates. La plus longue est Al-Baqara (286 versets), la plus courte Al-Kawthar (3 versets).
islam|Une sourate sans basmala|At-Tawba (9) est la seule sourate qui ne commence pas par « Au nom d'Allah ». La formule apparaît pourtant 114 fois, car on la lit aussi dans la lettre de Salomon (27:30).
islam|Vingt-trois ans|Le Coran a été révélé progressivement pendant environ 23 ans, à La Mecque puis à Médine.
islam|Le prophète le plus cité|Moïse (Moussa) est le prophète le plus souvent nommé dans le Coran, plus de 130 fois.
islam|Marie dans le Coran|Maryam est la seule femme appelée par son nom dans le Coran, et la sourate 19 porte son nom.
islam|Un seul compagnon nommé|Zayd ibn Haritha est le seul compagnon cité par son nom dans le Coran (33:37).
islam|Le calendrier part de l'Hégire|L'an 1 correspond à l'émigration du Prophète ﷺ vers Médine, en 622. C'est le calife Omar qui a fixé ce point de départ.
islam|Pourquoi le Ramadan se déplace|L'année lunaire compte environ 354 jours, soit 10 à 12 de moins que l'année solaire. Le Ramadan parcourt donc toutes les saisons en 33 ans à peu près.
islam|Les quatre mois sacrés|Rajab, Dhul Qa'da, Dhul Hijja et Muharram. Le Coran les évoque dans la sourate At-Tawba (9:36).
islam|Khadija|Première épouse du Prophète ﷺ et première personne à croire en lui. C'était une commerçante respectée qui l'avait d'abord employé.
islam|Bilal|Ancien esclave d'origine abyssine, il est devenu le premier muezzin de l'islam.
islam|Salman le Perse|C'est lui qui aurait proposé de creuser une tranchée pour défendre Médine en 627, une technique inconnue des Arabes de la région.
islam|Le refuge en Abyssinie|Avant l'Hégire, des musulmans persécutés ont trouvé refuge auprès du Négus, un roi chrétien réputé juste, dans l'actuelle région de l'Éthiopie et de l'Érythrée.
islam|Aïcha la savante|Plus de 2 000 hadiths sont transmis d'elle. De grands compagnons venaient la consulter sur des questions de droit.
islam|Le Coran mis en livre|Une première compilation a été faite sous Abu Bakr par Zayd ibn Thabit, puis des copies de référence ont été envoyées dans les grandes villes sous Othman.
islam|Le tri d'al-Bukhari|Il aurait examiné environ 600 000 transmissions, répétitions et chaînes comprises, pour en retenir un peu plus de 7 000, soit autour de 2 600 sans les répétitions.
islam|La nuit du Destin|Laylat al-Qadr vaut mieux que mille mois (97:3), soit plus de 83 ans. On la cherche dans les nuits impaires des dix dernières de Ramadan.
islam|Les cinq piliers|L'attestation de foi, la prière, la zakat, le jeûne du Ramadan et le pèlerinage pour celui qui en a les moyens.
islam|Zamzam|Le puits se trouve dans la Grande Mosquée de La Mecque, à une vingtaine de mètres de la Kaaba. La tradition le relie à Hajar et à son fils Ismaël.
islam|Courir entre deux collines|Le va-et-vient entre Safa et Marwa pendant le pèlerinage rappelle Hajar cherchant de l'eau pour son fils.
islam|Les trois mosquées|Un hadith recommande de voyager spécialement vers trois mosquées : la Mosquée sacrée à La Mecque, celle du Prophète ﷺ à Médine et Al-Aqsa à Jérusalem.
islam|Le serment des vertueux|Avant la prophétie, Muhammad ﷺ a pris part au Hilf al-Fudul, un pacte pour défendre les victimes d'injustice à La Mecque. Il dira plus tard qu'il y répondrait encore.
islam|Le plus grand pays musulman|L'Indonésie est le pays qui compte le plus de musulmans, loin du monde arabe. Environ un musulman sur cinq seulement est arabophone de naissance.
civ|La plus ancienne université|Al-Qarawiyyin, à Fès, a été fondée en 859 selon la tradition par une femme, Fatima al-Fihri. Elle est souvent citée comme la plus ancienne encore en activité.
civ|Le mot algorithme|Il vient du nom latinisé d'al-Khwarizmi, savant de Bagdad au IXe siècle. Le mot « algèbre » vient, lui, du titre d'un de ses livres (al-jabr).
civ|Ibn al-Haytham et la lumière|Vers l'an 1000, il montre que l'on voit grâce à la lumière qui entre dans l'œil, et défend l'expérience contrôlée. Son traité d'optique influencera l'Europe pendant des siècles.
civ|Al-Biruni mesure la Terre|Au XIe siècle, il estime le rayon de la Terre à partir de la hauteur d'une montagne et de l'angle de l'horizon, avec un résultat remarquablement proche de la réalité.
civ|Le Canon d'Avicenne|L'encyclopédie médicale d'Ibn Sina a servi de manuel dans des universités européennes jusqu'au XVIIe siècle.
civ|La petite circulation|Au XIIIe siècle, Ibn an-Nafis décrit le passage du sang du cœur vers les poumons, environ trois siècles avant les descriptions européennes.
civ|Al-Zahrawi, chirurgien|Vers l'an 1000, à Cordoue, il décrit et dessine environ 200 instruments chirurgicaux et parle de sutures en boyau animal.
civ|Cordoue|Au Xe siècle, c'était l'une des plus grandes villes d'Europe. La bibliothèque du calife al-Hakam II aurait compté des centaines de milliers de volumes.
civ|La Maison de la sagesse|À Bagdad, sous les Abbassides, des savants de plusieurs religions ont traduit en arabe des œuvres grecques, persanes et indiennes.
civ|Ibn Battuta|Parti de Tanger en 1325 à 21 ans, il a parcouru autour de 120 000 km en près de trente ans, de l'Afrique de l'Ouest à la Chine.
civ|Ibn Khaldoun|Dans la Muqaddima (1377), il analyse la montée et la chute des dynasties par la solidarité de groupe, l'économie et le climat. Beaucoup y voient un précurseur de la sociologie.
civ|Mansa Musa|Le roi du Mali a fait le pèlerinage en 1324 en distribuant tant d'or au Caire que le cours du métal y aurait baissé pendant des années.
civ|Tombouctou|Au XVIe siècle, la ville était un grand centre d'études. Des centaines de milliers de manuscrits ont été conservés par des familles de la région.
civ|Les étoiles parlent arabe|Aldébaran, Altaïr, Bételgeuse, Rigel, Véga : ces noms viennent tous de l'arabe.
civ|Des mots français venus de l'arabe|Sucre, coton, magasin, chiffre, zéro, alcool, amiral, jupe, matelas, sirop : tous sont passés par l'arabe.
civ|Al-Jazari|En 1206, son livre décrit une cinquantaine de machines : horloges, fontaines, automates. On y trouve un vilebrequin associé à une bielle.
civ|Mariam l'astrolabiste|Au Xe siècle, à Alep, la tradition cite une femme qui fabriquait des astrolabes à la cour de Sayf ad-Dawla.
civ|Les zelliges et les maths|Des motifs de mosquées médiévales, comme à Ispahan au XVe siècle, ressemblent à des pavages quasi périodiques, que les mathématiciens n'ont décrits qu'au XXe siècle.
civ|L'hôpital médiéval|Le bimaristan al-Mansuri du Caire (1284) accueillait les malades gratuitement, avec des salles séparées selon les maladies.
philo|Socrate n'a rien écrit|Tout ce qu'on sait de lui vient des autres, surtout de Platon et de Xénophon. Sa méthode : poser des questions jusqu'à ce que l'autre découvre ses contradictions.
philo|L'allégorie de la caverne|Platon imagine des prisonniers qui prennent des ombres pour la réalité. Celui qui sort est d'abord ébloui, puis comprend. Et s'il revient l'expliquer, on ne le croit pas.
philo|La dichotomie du contrôle|Épictète, ancien esclave devenu stoïcien : certaines choses dépendent de nous (nos jugements, nos actes), d'autres non. S'épuiser sur les secondes, c'est se rendre malheureux.
philo|Un empereur qui s'écrit à lui-même|Les « Pensées » de Marc Aurèle n'étaient pas destinées à être publiées. C'est un carnet privé d'un des hommes les plus puissants du monde, qui essaie de rester juste.
philo|Je pense, donc je suis|Descartes décide de douter de tout. Il reste une chose dont il ne peut pas douter : pour douter, il faut bien qu'il pense, donc qu'il existe.
philo|Al-Ghazali et le doute|Cinq siècles avant Descartes, il raconte dans « La délivrance de l'erreur » avoir douté de ses sens puis de sa raison, avant de retrouver la certitude.
philo|L'homme volant d'Avicenne|Imagine un homme créé d'un coup, suspendu dans le vide, sans aucune sensation. Il saurait quand même qu'il existe. Avicenne en conclut que l'âme se distingue du corps.
philo|Ghazali contre Averroès|Al-Ghazali écrit « L'incohérence des philosophes ». Averroès répond un siècle plus tard avec « L'incohérence de l'incohérence ». Un des plus beaux duels de l'histoire des idées.
philo|Le philosophe autodidacte|Au XIIe siècle, Ibn Tufayl raconte l'histoire d'un enfant seul sur une île, élevé par une gazelle, qui découvre le monde et Dieu par la raison.
philo|L'impératif catégorique|Kant propose un test : agis seulement selon une règle dont tu pourrais vouloir qu'elle devienne une loi pour tous. Mentir échoue : si tout le monde ment, plus aucune parole ne vaut.
philo|L'utilitarisme|Pour Bentham et Mill, la bonne action est celle qui produit le plus de bonheur pour le plus grand nombre. Le problème : peut-on sacrifier une personne pour cinq ?
philo|Le voile d'ignorance|John Rawls : pour choisir des règles justes, imagine que tu ignores qui tu seras dans la société, riche ou pauvre, valide ou malade. Quelles règles choisirais-tu ?
philo|Le bateau de Thésée|Si on remplace une à une toutes les planches d'un bateau, est-ce encore le même bateau ? Et si on reconstruit l'original avec les vieilles planches, lequel est le vrai ?
philo|Le pari de Pascal|Si Dieu existe, croire fait tout gagner ; s'Il n'existe pas, on perd peu. Pascal ne prétend pas prouver Dieu : il s'adresse à celui qui hésite.
philo|L'âne de Buridan|Un âne placé à égale distance de deux tas de foin identiques meurt de faim, faute de raison de choisir. Une fable sur l'indécision et le libre arbitre.
philo|Le rasoir d'Ockham|Entre deux explications qui marchent aussi bien, préfère celle qui suppose le moins de choses. C'est une règle de méthode, pas une preuve.
philo|L'enfer, c'est les autres|La phrase de Sartre est souvent mal comprise. Il l'a précisé lui-même : si nos rapports avec autrui sont faussés, alors l'autre devient un enfer, parce qu'on se juge à travers son regard.
philo|Le juste milieu|Pour Aristote, une vertu se tient entre deux excès : le courage est entre la lâcheté et la témérité, la générosité entre l'avarice et le gaspillage.
philo|Épicure n'était pas un fêtard|Il recommandait des plaisirs simples : du pain, de l'eau, des amis et l'absence de trouble. Pour lui, trop désirer empêche d'être heureux.
philo|La servitude volontaire|Vers 18 ans, La Boétie se demande pourquoi des millions de gens obéissent à un seul. Sa réponse : le tyran n'a de pouvoir que celui qu'on lui donne.
philo|La banalité du mal|Hannah Arendt, au procès d'Eichmann, décrit un homme moins démoniaque que terriblement ordinaire, qui avait cessé de penser à ce qu'il faisait.
philo|Le dernier homme|Nietzsche imagine un humain qui ne cherche plus que le confort, sans risque ni grandeur, et qui cligne de l'œil en disant avoir inventé le bonheur.
philo|Le papillon de Tchouang-tseu|Il rêve qu'il est un papillon. Au réveil, il se demande : suis-je un homme qui a rêvé d'être un papillon, ou un papillon qui rêve d'être un homme ?
philo|Ubuntu|Une idée répandue en Afrique australe, souvent résumée ainsi : je suis parce que nous sommes. On devient une personne à travers les autres.
philo|Le tetrapharmakon|Le « quadruple remède » épicurien : les dieux ne sont pas à craindre, la mort non plus, le bien est facile à atteindre, la douleur est supportable.
philo|Spinoza polissait des verres|Exclu de sa communauté à 23 ans, il a vécu modestement, a refusé une chaire d'université pour garder sa liberté de penser et taillait des lentilles optiques.
philo|La chambre chinoise|John Searle imagine quelqu'un qui répond en chinois en suivant un manuel, sans comprendre un mot. Un ordinateur qui manie bien les symboles comprend-il quelque chose ?
philo|Le démon de Laplace|Une intelligence qui connaîtrait la position et le mouvement de tout pourrait-elle prédire tout l'avenir ? Et dans ce cas, que resterait-il de notre liberté ?
philo|Simone Weil et l'attention|Pour elle, l'attention est la forme la plus rare et la plus pure de la générosité. Écouter vraiment quelqu'un, c'est déjà beaucoup lui donner.
philo|Sisyphe heureux|Condamné à rouler éternellement son rocher, Sisyphe devient chez Camus une image de la condition humaine : la lutte elle-même peut suffire à remplir un cœur.
livre|Le Petit Prince, Antoine de Saint-Exupéry|Se lit en une heure, se relit toute la vie. Un pilote perdu dans le désert rencontre un enfant venu d'une autre planète. Écrit en exil à New York et paru en 1943.
livre|L'Étranger, Albert Camus|Court, sec, dérangeant. Meursault ne pleure pas à l'enterrement de sa mère, et c'est presque cela qu'on lui reprochera. Parfait pour se remettre à lire.
livre|Le Nectar cacheté, Mubarakfuri|Une biographie du Prophète ﷺ claire et chronologique, primée à La Mecque en 1979. Un très bon point de départ pour connaître la sîra.
livre|Les Jardins des vertueux, an-Nawawi|Riyad as-Salihin : des versets et des hadiths classés par thème de la vie quotidienne. Se lit une page par jour.
livre|Les 40 hadiths d'an-Nawawi|Quarante-deux hadiths en réalité, choisis parce qu'ils résument les fondements de la religion. Idéal pour débuter et mémoriser.
livre|La délivrance de l'erreur, al-Ghazali|L'autobiographie intellectuelle d'un savant au sommet de sa gloire qui quitte tout pour chercher la certitude. Très court.
livre|La Muqaddima, Ibn Khaldoun|Pourquoi les empires montent puis s'effondrent. Dense : commence par les chapitres sur la solidarité de groupe.
livre|Léon l'Africain, Amin Maalouf|Le roman vrai d'un voyageur de Grenade, Fès, Le Caire et Rome au XVIe siècle. Aventure et histoire en même temps.
livre|Samarcande, Amin Maalouf|Omar Khayyam, un manuscrit perdu, la Perse du XIe siècle puis celle de 1900. Se dévore.
livre|Pensées pour moi-même, Marc Aurèle|À ouvrir au hasard, deux minutes par jour. Un empereur se rappelle à lui-même de rester calme, utile et juste.
livre|Manuel, Épictète|Une cinquantaine de très courts chapitres pour apprendre à distinguer ce qui dépend de nous. Se lit dans un trajet de bus.
livre|1984, George Orwell|Une société où l'on surveille tout, jusqu'aux mots disponibles pour penser. Le roman a donné « Big Brother » au langage courant.
livre|La Ferme des animaux, George Orwell|Une centaine de pages. Des animaux renversent leur fermier, puis certains deviennent plus égaux que d'autres.
livre|Le Comte de Monte-Cristo, Alexandre Dumas|Long, mais impossible à lâcher. Un marin injustement emprisonné revient riche et méthodique. La grande série avant les séries.
livre|Si c'est un homme, Primo Levi|Le témoignage d'un chimiste italien déporté à Auschwitz. Précis, sans haine, essentiel.
livre|L'Alchimiste, Paulo Coelho|Un berger andalou suit son rêve jusqu'aux pyramides. Simple et lumineux, facile à lire quand on reprend la lecture.
livre|Le Joueur d'échecs, Stefan Zweig|Un prisonnier privé de tout trouve un manuel d'échecs. Moins de cent pages et une tension incroyable.
livre|Une si longue lettre, Mariama Bâ|Une institutrice sénégalaise écrit à son amie après la mort de son mari. Un classique court sur l'amitié, le mariage et la dignité.
livre|Les Identités meurtrières, Amin Maalouf|Peut-on être plusieurs choses à la fois ? Un essai limpide pour tous ceux qui vivent entre deux cultures.
livre|Sapiens, Yuval Noah Harari|Un survol de l'histoire humaine, très agréable à lire. À lire avec esprit critique : plusieurs spécialistes contestent certaines généralisations.
livre|Système 1 / Système 2, Daniel Kahneman|Comment notre cerveau décide vite, et se trompe. À savoir : certaines études citées n'ont pas été bien reproduites depuis.
livre|Clean Code, Robert C. Martin|Un classique pour ceux qui codent, sur les noms, les fonctions et la lisibilité. Certains conseils sont débattus, ce qui en fait un bon livre pour se forger un avis.
livre|The Pragmatic Programmer, Hunt et Thomas|Des conseils de métier plus que de syntaxe : automatiser, ne pas se répéter, prendre soin de son code. Vieillit très bien.
livre|Fahrenheit 451, Ray Bradbury|Des pompiers qui brûlent les livres et des gens collés à leurs écrans. Écrit en 1953.
livre|Le Vieil Homme et la mer, Ernest Hemingway|Un pêcheur, un poisson, trois jours. Une leçon de persévérance en une centaine de pages.
livre|Candide, Voltaire|Un jeune naïf découvre que tout ne va pas si bien dans le meilleur des mondes possibles. Drôle et rapide.
livre|Le Prophète, Khalil Gibran|Un sage répond aux questions d'un village sur l'amour, le travail, la douleur. Un recueil poétique, à ouvrir n'importe où.
livre|Une brève histoire du temps, Stephen Hawking|Le Big Bang et les trous noirs avec une seule équation. Certains passages demandent deux lectures, et c'est normal.
espace|Un jour plus long qu'une année|Vénus met environ 243 jours terrestres à tourner sur elle-même, mais seulement 225 à faire le tour du Soleil.
espace|La lumière du Soleil est en retard|Elle met environ 8 minutes et 20 secondes à nous atteindre. Si le Soleil s'éteignait, on ne le saurait pas tout de suite.
espace|Saturne flotterait|Sa densité moyenne est inférieure à celle de l'eau. Il faudrait juste trouver une baignoire assez grande.
espace|Une étoile à neutrons dans une cuillère|Une cuillère à café de sa matière pèserait des milliards de tonnes.
espace|La Lune s'éloigne|Elle s'écarte de la Terre d'environ 3,8 cm par an, à peu près la vitesse de pousse des ongles.
espace|Le plus haut volcan|Olympus Mons, sur Mars, culmine à environ 22 km, plus de deux fois et demie l'Everest.
espace|Des empreintes qui restent|Sur la Lune, pas de vent ni de pluie : les traces des astronautes peuvent durer des millions d'années.
espace|Voyager 1|Lancée en 1977, elle est l'objet humain le plus lointain. Elle emporte un disque d'or avec des sons de la Terre et des salutations en 55 langues.
espace|Le ciel est une machine à remonter le temps|La galaxie d'Andromède est à 2,5 millions d'années-lumière. On la voit telle qu'elle était avant l'apparition de notre espèce.
espace|Jupiter, le poids lourd|Elle est environ 2,5 fois plus massive que toutes les autres planètes du système solaire réunies.
espace|Le silence de l'espace|Le son a besoin de matière pour voyager. Dans le vide, une explosion ne ferait aucun bruit.
espace|Seize levers de soleil|À bord de la Station spatiale internationale, on fait le tour de la Terre en 90 minutes environ, donc à peu près 16 levers de soleil par jour.
espace|Uranus roule sur le côté|Son axe est incliné d'environ 98 degrés. Chaque pôle connaît environ 42 ans de jour, puis 42 ans de nuit.
espace|Poussières d'étoiles|Le calcium de tes os et le fer de ton sang ont été fabriqués par des étoiles mortes avant la naissance du Soleil.
espace|Des éclipses parfaites|Le Soleil est environ 400 fois plus large que la Lune, mais aussi environ 400 fois plus loin. D'où deux disques de même taille dans le ciel.
espace|Le ciel de Mars au coucher|Sur Mars, le ciel est plutôt rosé le jour et bleuté autour du Soleil couchant, l'inverse de chez nous.
nature|Trois cœurs et du sang bleu|La pieuvre a trois cœurs, et son sang est bleu car il transporte l'oxygène avec du cuivre plutôt que du fer.
nature|Le plus gros animal de tous les temps|La baleine bleue peut dépasser 30 mètres. On ne connaît aucun dinosaure plus lourd avec certitude.
nature|Des crottes en cube|Le wombat fait des crottes cubiques. La forme vient de l'élasticité inégale de ses parois intestinales.
nature|Le miel ne se périme presque pas|Trop peu d'eau, trop acide : les bactéries n'y survivent pas. Bien fermé, il peut se conserver des années, voire bien plus.
nature|Le requin plus vieux que les arbres|Les requins existent depuis plus de 400 millions d'années, avant les premiers vrais arbres, apparus il y a environ 385 millions d'années.
nature|Le plus grand être vivant|Dans l'Oregon, un champignon, l'armillaire, s'étend sous terre sur environ 9 km².
nature|La danse des abeilles|Une abeille indique à ses sœurs la direction et la distance d'une source de nectar en dansant en forme de huit.
nature|Le requin du Groenland|Il pourrait vivre plus de 250 ans, ce qui en fait le vertébré le plus longévif connu.
nature|La crevette-pistolet|Elle claque sa pince si vite qu'elle crée une bulle dont l'effondrement produit un bruit assommant pour ses proies.
nature|Le martinet dort en vol|Le martinet noir peut rester en l'air jusqu'à dix mois sans se poser.
nature|Des arbres vieux de 4 800 ans|En Californie, le pin Mathusalem a germé avant la construction de la grande pyramide de Gizeh.
nature|Les corbeaux n'oublient pas|Des expériences montrent que les corneilles reconnaissent le visage d'une personne qui les a menacées pendant des années.
nature|Le tardigrade|Moins d'un millimètre, mais il survit au gel extrême, à la sécheresse et a même résisté à une exposition au vide spatial.
nature|Flamants roses, naissance grise|Leur couleur vient des pigments de leur nourriture, algues et petites crevettes.
nature|Le bambou, sprinteur|Certaines espèces peuvent pousser de près de 90 cm en une journée.
nature|La banane est une baie|En botanique, la banane, la tomate et l'aubergine sont des baies. La fraise, non.
nature|Les éléphants et leurs morts|On les a observés s'arrêter longuement près des ossements d'autres éléphants et les toucher avec la trompe.
nature|La fourmi, championne de gym|Selon les espèces, une fourmi peut porter de 10 à 50 fois son propre poids.
nature|Le poisson-clown change de sexe|Dans un groupe, si la femelle dominante meurt, le mâle dominant devient femelle.
nature|L'axolotl se répare|Cet amphibien du Mexique peut régénérer une patte entière, une partie du cœur et même de la moelle épinière.
nature|La moitié de l'oxygène vient de la mer|Environ la moitié de la production d'oxygène de la planète est due au plancton et aux autres organismes marins.
nature|Le chat passe sa vie à dormir|Entre 12 et 16 heures par jour en moyenne. C'est l'héritage d'un chasseur qui économise son énergie.
corps|Un estomac qui se renouvelle|La muqueuse de l'estomac se renouvelle en quelques jours, sans quoi il serait attaqué par son propre acide.
corps|206 os|C'est le compte chez l'adulte. Un bébé en a près de 300 : beaucoup se soudent en grandissant.
corps|La moitié dans les mains et les pieds|Sur 206 os, 106 se trouvent dans les mains et les pieds.
corps|Le plus petit os|L'étrier, dans l'oreille, mesure environ 3 millimètres.
corps|Un cerveau gourmand|Il pèse environ 2 % du corps mais consomme près de 20 % de son énergie au repos.
corps|Le mythe des 10 %|On n'utilise pas seulement 10 % de son cerveau. L'imagerie montre une activité dans presque toutes les zones au fil d'une journée.
corps|Tes bactéries te valent bien|Ton corps abrite à peu près autant de bactéries que de cellules humaines.
corps|Ton cœur bat 100 000 fois par jour|À environ 70 battements par minute, cela donne plus de 2 milliards sur une vie.
corps|Des empreintes uniques|Même les vrais jumeaux n'ont pas les mêmes empreintes digitales : elles se forment aussi selon les conditions dans l'utérus.
corps|Le sommeil range la mémoire|Pendant la nuit, le cerveau rejoue et consolide ce qu'on a appris. Réviser puis dormir vaut mieux que réviser toute la nuit.
corps|Bâiller est contagieux|Voir, entendre ou même lire le mot « bâiller » peut suffire à en déclencher un.
corps|L'œil voit à l'envers|L'image formée sur la rétine est inversée. C'est le cerveau qui interprète le tout à l'endroit.
corps|Tu es plus grand le matin|On perd environ un centimètre dans la journée, car les disques de la colonne se tassent.
corps|Des os très solides|À poids égal, l'os est plus résistant que l'acier sous certaines contraintes, tout en restant léger.
corps|La chair de poule|Un reste de nos ancêtres poilus : redresser les poils aidait à garder la chaleur et à paraître plus gros.
corps|Le goût, c'est surtout le nez|Une grande partie des saveurs passe par l'odorat. D'où les repas fades quand on est enrhumé.
histoire|Cléopâtre et la Lune|Cléopâtre a vécu plus près dans le temps des premiers pas sur la Lune que de la construction de la grande pyramide.
histoire|Oxford avant les Aztèques|On enseignait à Oxford dès 1096 environ. Tenochtitlan, la capitale aztèque, a été fondée en 1325.
histoire|La guerre la plus courte|En 1896, le conflit entre le Royaume-Uni et Zanzibar a duré moins d'une heure.
histoire|Le vrai Napoléon|Il mesurait autour de 1,69 m, plutôt au-dessus de la moyenne de son époque. Sa petite taille est surtout une légende.
histoire|La bibliothèque d'Assurbanipal|Plus de 30 000 tablettes et fragments ont été retrouvés à Ninive, dont l'épopée de Gilgamesh.
histoire|Le plus vieux contrat de paix|Vers 1259 av. J.-C., Égyptiens et Hittites signent un traité dont on a les deux versions. Une copie est exposée au siège de l'ONU.
histoire|Gengis Khan|Son empire et celui de ses successeurs ont formé le plus vaste territoire d'un seul tenant de l'histoire.
histoire|La révolution haïtienne|En 1804, Haïti devient la première république noire indépendante, née d'une révolte d'esclaves victorieuse.
histoire|L'écriture est née de la compta|Les premières tablettes de Mésopotamie, vers 3300 av. J.-C., servaient surtout à compter des biens et des rations.
histoire|Le premier tour du monde|Magellan est mort en route, aux Philippines, en 1521. C'est Elcano qui a terminé le voyage avec 18 hommes en 1522.
histoire|L'éruption qui a volé l'été|Après l'explosion du Tambora en 1815, l'année 1816 est restée « l'année sans été » en Europe et en Amérique du Nord.
histoire|La tour Eiffel devait disparaître|Construite pour l'Exposition de 1889, elle devait être démontée après vingt ans. La radio l'a sauvée.
histoire|Le téléphone plus vieux qu'on croit|Alexander Graham Bell dépose son brevet en 1876, l'année même où Custer est battu à Little Bighorn.
histoire|La variole, vaincue|C'est la seule maladie humaine totalement éradiquée, officiellement depuis 1980.
histoire|Rosa Parks n'était pas la première|Neuf mois avant elle, Claudette Colvin, 15 ans, avait déjà refusé de céder sa place dans un bus de Montgomery.
histoire|Les pharaons noirs|Au VIIIe siècle av. J.-C., des rois venus de Koush, dans l'actuel Soudan, ont régné sur l'Égypte : la XXVe dynastie.
histoire|Le Soudan a plus de pyramides|On en compte plus de 200 dans l'ancien royaume de Koush, davantage qu'en Égypte.
histoire|L'emmental de Verdun|La « zone rouge » de la Première Guerre mondiale contient encore des obus. Des démineurs en retirent toujours chaque année.
histoire|Le Grand Zimbabwe|Entre le XIe et le XVe siècle, cette cité africaine a bâti de grands murs de pierre sans aucun mortier.
histoire|Un mètre universel|En 1799, la France adopte le mètre, défini comme un dix-millionième de la distance entre le pôle Nord et l'équateur.
science|L'eau chaude qui gèle plus vite|L'effet Mpemba, du nom d'un lycéen tanzanien : dans certaines conditions, l'eau chaude gèlerait avant la froide. Les scientifiques en débattent encore.
science|Le verre n'est pas un liquide|Les vitres anciennes plus épaisses en bas viennent de leur fabrication, pas d'un écoulement lent.
science|Tu es surtout du vide|Un atome est presque entièrement vide. Si le noyau était une bille au centre d'un stade, les électrons seraient dans les tribunes.
science|52 cartes, un ordre unique|Il y a environ 8 × 10^67 façons de mélanger un jeu de cartes. Un bon mélange donne presque sûrement un ordre jamais vu.
science|Le paradoxe des anniversaires|Dans un groupe de 23 personnes, il y a plus d'une chance sur deux que deux d'entre elles aient le même anniversaire.
science|La foudre est plus chaude que le Soleil|Elle peut chauffer l'air à près de 30 000 °C, environ cinq fois la surface du Soleil.
science|La pénicilline, un oubli|En 1928, Fleming retrouve une boîte de culture contaminée par une moisissure. Autour d'elle, les bactéries ont disparu.
science|Marie Curie|Seule personne à avoir reçu un prix Nobel dans deux sciences différentes, la physique et la chimie. Ses carnets sont encore radioactifs.
science|L'ADN déroulé|Mis bout à bout, l'ADN d'une seule de tes cellules mesurerait environ deux mètres.
science|Le temps ralentit avec la vitesse|Les horloges des satellites GPS sont corrigées pour tenir compte de la relativité. Sinon, l'erreur grandirait de plusieurs kilomètres par jour.
science|Zéro, une invention|Le zéro comme nombre a été formalisé en Inde, notamment par Brahmagupta en 628, puis transmis par les savants de langue arabe.
science|Le nombre de Graham|Il est si grand que l'univers observable ne suffirait pas à l'écrire en chiffres ordinaires. Il sert pourtant dans un vrai problème de maths.
science|Les diamants ne sont pas éternels|À la surface de la Terre, le diamant est instable : il se transforme en graphite, mais si lentement qu'on ne le verra jamais.
science|Pourquoi le ciel est bleu|L'air disperse bien plus la lumière bleue que la rouge. Le soir, la lumière traverse plus d'air, le bleu se perd et il reste le rouge.
science|La glace flotte|L'eau solide est moins dense que l'eau liquide, ce qui est rare. Sans cela, les lacs gèleraient par le fond.
science|Une infinité plus grande qu'une autre|Cantor a prouvé qu'il y a plus de nombres réels que de nombres entiers, alors que les deux sont infinis.
geo|Le pays aux 11 fuseaux|La Russie s'étend sur 11 fuseaux horaires. Mais la France en compte 12, grâce à ses territoires d'outre-mer.
geo|Le lac le plus profond|Le Baïkal, en Sibérie, descend à plus de 1 600 mètres et contient environ 20 % de l'eau douce liquide de surface.
geo|Un désert glacé|Le plus grand désert du monde n'est pas le Sahara mais l'Antarctique : on mesure un désert à ses faibles précipitations.
geo|L'Afrique est immense|On pourrait y faire tenir les États-Unis, la Chine, l'Inde et une bonne partie de l'Europe. Les cartes de type Mercator la rapetissent beaucoup.
geo|Le Sahara nourrit l'Amazonie|Chaque année, les vents emportent des millions de tonnes de poussière saharienne, riche en phosphore, jusqu'à la forêt amazonienne.
geo|Le Sahara était vert|Il y a environ 6 000 à 11 000 ans, on y trouvait des lacs, des girafes et des hippopotames. Les gravures rupestres en témoignent.
geo|Le point le plus profond|La fosse des Mariannes descend à près de 11 km. L'Everest y disparaîtrait entièrement.
geo|Un pays dans un pays|Le Lesotho est entièrement entouré par l'Afrique du Sud. Deux autres États sont dans ce cas : Saint-Marin et le Vatican, tous deux dans l'Italie.
geo|La plus longue chaîne de montagnes|Elle est sous l'eau : la dorsale océanique s'étire sur environ 65 000 km.
geo|Istanbul, deux continents|La ville s'étend de part et d'autre du Bosphore, à la fois en Europe et en Asie.
geo|La Papouasie aux 800 langues|La Papouasie-Nouvelle-Guinée est le pays où l'on parle le plus de langues, plus de 800.
geo|Le point le plus éloigné du centre de la Terre|Ce n'est pas l'Everest mais le Chimborazo, en Équateur, car la Terre est renflée à l'équateur.
geo|Un drapeau pas comme les autres|Le Népal est le seul pays dont le drapeau n'est pas un rectangle ou un carré.
geo|Le désert d'Atacama|Au Chili, certaines stations météo n'ont presque jamais enregistré de pluie. On y teste des robots destinés à Mars.
geo|La mer Morte|Sa rive est le point émergé le plus bas du monde, à plus de 430 mètres sous le niveau de la mer. On y flotte sans effort.
geo|La frontière la plus longue|Entre le Canada et les États-Unis, elle mesure près de 8 900 km.
tech|Le premier bug|En 1947, l'équipe de Grace Hopper colle dans son journal un papillon de nuit trouvé dans un relais du Mark II. Le mot « bug » existait déjà, mais l'anecdote est restée.
tech|La première programmeuse|En 1843, Ada Lovelace publie un algorithme pour la machine analytique de Babbage, un siècle avant les ordinateurs.
tech|Apollo et ton téléphone|L'ordinateur d'Apollo 11 avait environ 4 Ko de mémoire vive. Un simple chargeur moderne peut contenir une puce plus puissante.
tech|Linux partout|Les 500 supercalculateurs les plus puissants du monde tournent tous sous Linux, tout comme le cœur d'Android.
tech|Pourquoi Python ?|Le langage ne doit pas son nom au serpent mais aux Monty Python, la troupe d'humour britannique.
tech|JavaScript en dix jours|Brendan Eich a écrit la première version en 1995 en une dizaine de jours. Il n'a pas grand-chose à voir avec Java.
tech|Git, né d'une dispute|En 2005, Linus Torvalds l'a créé en quelques jours après avoir perdu l'accès gratuit à l'outil utilisé pour Linux.
tech|Le canard en plastique|Expliquer son code ligne par ligne à un canard suffit souvent à trouver l'erreur. La méthode a un nom : le « rubber duck debugging ».
tech|La première page web|Mise en ligne au CERN en 1991 par Tim Berners-Lee, elle expliquait simplement ce qu'était le World Wide Web.
tech|Le bug de l'an 2038|Beaucoup de systèmes comptent les secondes depuis 1970 sur 32 bits. Le compteur débordera le 19 janvier 2038.
tech|Le défilement infini|Aza Raskin, l'un de ses inventeurs, a dit publiquement regretter le temps que cette idée fait perdre aux gens. À méditer ici aussi.
tech|QWERTY|La disposition vient des machines à écrire des années 1870. AZERTY en est la cousine française.
tech|Les câbles sous la mer|Plus de 95 % des données entre continents passent par des câbles posés au fond des océans, pas par des satellites.
tech|0,1 + 0,2|En JavaScript comme dans la plupart des langages, le résultat est 0,30000000000000004, car 0,1 n'a pas d'écriture exacte en binaire.
tech|Le Wi-Fi ne veut rien dire|« Wireless Fidelity » est une explication inventée après coup. Le nom a été choisi par une agence pour sonner comme « Hi-Fi ».
art|La Joconde volée|En 1911, un vitrier italien la cache sous sa blouse et la garde deux ans. Le vol l'a rendue mondialement célèbre.
art|Van Gogh, une vente presque|De son vivant, il n'a vendu que très peu de toiles. « La Vigne rouge » est la seule vente bien documentée.
art|Hokusai recommence tout|Il peint « La Grande Vague » vers 70 ans et disait que rien de ce qu'il avait fait avant cet âge ne valait la peine.
art|Beethoven sourd|Il a composé sa Neuvième symphonie en étant presque totalement sourd. À la première, on a dû le tourner vers le public pour qu'il voie les applaudissements.
art|Les statues grecques étaient peintes|Le marbre blanc que l'on admire portait à l'origine des couleurs vives, disparues avec le temps.
art|Le bleu plus cher que l'or|L'outremer venait du lapis-lazuli d'Afghanistan. À la Renaissance, on le réservait souvent aux manteaux de la Vierge.
art|La calligraphie arabe|Les proportions des lettres se mesurent en points faits par la plume. Ibn Muqla a fixé ce système au Xe siècle.
art|Le Taj Mahal|L'empereur Shah Jahan l'a fait construire au XVIIe siècle pour son épouse Mumtaz Mahal. Le chantier a mobilisé environ 20 000 personnes.
art|Lascaux|Des adolescents ont découvert la grotte en 1940. Les peintures ont environ 17 000 à 20 000 ans.
art|Le premier film|En 1895, « La Sortie de l'usine Lumière à Lyon » dure moins d'une minute.
art|Le kintsugi|Au Japon, on répare une céramique cassée avec de la laque et de la poudre d'or. La cicatrice devient la beauté de l'objet.
art|Agatha Christie|Avec environ deux milliards de livres vendus, elle est l'autrice de romans la plus lue de l'histoire.
langue|Un mot qui a tout son sens|« Saudade », en portugais : le manque doux d'une personne ou d'une époque, mêlé au bonheur de l'avoir connue.
langue|Tsundoku|En japonais, le fait d'acheter des livres et de les laisser s'empiler sans les lire.
langue|Le plus long mot français courant|« Anticonstitutionnellement », 25 lettres, est le plus long mot non technique des dictionnaires habituels.
langue|Le lion et ses noms|L'arabe classique possède une grande quantité de mots pour le lion. Des linguistes comme Ibn Khalawayh en ont dressé des listes de plusieurs centaines.
langue|Le basque, seul au monde|On ne lui connaît aucune langue parente. Il était parlé avant l'arrivée des langues indo-européennes dans la région.
langue|D'où vient « salaire » ?|Du latin « salarium », lié au sel (sal). Que les soldats aient vraiment été payés en sel, en revanche, n'est pas prouvé.
langue|« Oiseaux »|C'est un des rares mots français dont on n'entend aucune lettre avec son son habituel.
langue|7 000 langues|C'est l'ordre de grandeur des langues parlées aujourd'hui. Environ quatre sur dix sont menacées de disparaître.
langue|Racines à trois lettres|En arabe, k-t-b donne kitab (livre), maktab (bureau), maktaba (bibliothèque), katib (écrivain).
langue|Esperluette|C'est le nom du signe &. Il vient de la fusion des lettres e et t du latin « et ».
langue|Le langage sifflé|À La Gomera, aux Canaries, on communique d'une vallée à l'autre en sifflant l'espagnol.
langue|Robot|Le mot vient du tchèque « robota », la corvée. Il apparaît en 1920 dans une pièce de Karel Čapek.
langue|Sérendipité|Trouver par hasard ce qu'on ne cherchait pas. Le mot vient de Serendip, un ancien nom du Sri Lanka, lui-même issu de l'arabe Sarandib.
psy|L'effet Dunning-Kruger|Ceux qui débutent ont tendance à surestimer leur niveau. L'ampleur de l'effet est encore discutée par les chercheurs.
psy|L'effet Zeigarnik|On retiendrait mieux une tâche inachevée qu'une tâche finie. D'où les séries qui coupent au pire moment.
psy|Le biais de confirmation|On cherche surtout les informations qui confirment ce que l'on pense déjà. Bon réflexe : cherche ce qui te donnerait tort.
psy|L'effet spectateur|Plus il y a de témoins, plus chacun attend que quelqu'un d'autre agisse. En cas d'urgence, désigne une personne précise.
psy|La courbe de l'oubli|Ebbinghaus l'a mesurée sur lui-même en 1885 : on oublie vite au début. Réviser à intervalles croissants ralentit la chute.
psy|66 jours, pas 21|Dans une étude de 2009, il a fallu en moyenne 66 jours pour installer une habitude, avec de grands écarts entre les personnes.
psy|Le coût du changement de tâche|Passer sans cesse d'une chose à l'autre ralentit et fait faire plus d'erreurs. Le multitâche est surtout une alternance rapide.
psy|Le biais du survivant|Pendant la guerre, Abraham Wald conseille de blinder les avions là où il n'y a pas d'impacts : ceux touchés à ces endroits ne sont pas revenus.
psy|L'effet IKEA|On accorde plus de valeur à ce qu'on a construit soi-même, même de travers.
psy|Le paradoxe du choix|Trop d'options peut fatiguer et rendre moins satisfait. L'effet dépend beaucoup des situations.
psy|L'ancrage|Le premier chiffre entendu influence tout le reste. Un prix barré à 200 € fait paraître 120 € raisonnable.
psy|La règle de Hofstadter|« Ça prend toujours plus de temps que prévu, même en tenant compte de la règle de Hofstadter. » Tous les développeurs confirment.
insolite|La licorne d'Écosse|L'animal national de l'Écosse est la licorne.
insolite|Le roi en exil des échecs|Il y a plus de parties d'échecs possibles que d'atomes dans l'univers observable, selon l'estimation de Shannon.
insolite|La tomate au tribunal|En 1893, la Cour suprême des États-Unis a classé la tomate comme légume, pour des raisons de taxes.
insolite|Le grand cambriolage du sirop|Entre 2011 et 2012, environ 3 000 tonnes de sirop d'érable ont été volées dans la réserve stratégique du Québec.
insolite|La carotte n'était pas orange|Les premières carottes cultivées, en Asie centrale, étaient surtout violettes et jaunes.
insolite|Un pigeon décoré|En 1918, le pigeon Cher Ami aurait porté, blessé, un message qui a contribué à sauver près de 200 soldats américains.
insolite|La guerre des émeus|En 1932, l'armée australienne a affronté des émeus qui ravageaient les récoltes. Les émeus ont gagné.
insolite|Le ketchup médicament|Dans les années 1830, un médecin de l'Ohio vendait des extraits de tomate comme remède.
insolite|Le Monopoly contre les monopoles|Lizzie Magie avait créé son ancêtre en 1904 pour dénoncer les propriétaires trop riches.
insolite|Une forêt en Suède pour des navires|Dans les années 1830, la Suède a planté des chênes pour sa future flotte. Ils étaient prêts en 1975 : la marine n'en avait plus besoin.
insolite|Le scotch et les rayons X|Dérouler du ruban adhésif dans le vide émet des rayons X. Des chercheurs ont réussi à radiographier un doigt ainsi, en 2008.
insolite|La bataille contre la mer|En 40 apr. J.-C., selon Suétone, Caligula aurait ordonné à ses soldats de ramasser des coquillages comme butin.`;

/* Capitales : continent:pays=capitale */
const CAPITALES = `
Afrique:Algérie=Alger;Maroc=Rabat;Tunisie=Tunis;Libye=Tripoli;Égypte=Le Caire;Soudan=Khartoum;Soudan du Sud=Djouba;Éthiopie=Addis-Abeba;Érythrée=Asmara;Djibouti=Djibouti;Somalie=Mogadiscio;Kenya=Nairobi;Ouganda=Kampala;Rwanda=Kigali;Sénégal=Dakar;Mali=Bamako;Mauritanie=Nouakchott;Niger=Niamey;Tchad=N'Djamena;Burkina Faso=Ouagadougou;Côte d'Ivoire=Yamoussoukro;Ghana=Accra;Togo=Lomé;Bénin=Porto-Novo;Nigeria=Abuja;Cameroun=Yaoundé;Gabon=Libreville;Congo=Brazzaville;République démocratique du Congo=Kinshasa;Angola=Luanda;Zambie=Lusaka;Zimbabwe=Harare;Mozambique=Maputo;Madagascar=Antananarivo;Botswana=Gaborone;Namibie=Windhoek;Tanzanie=Dodoma;Malawi=Lilongwe;Guinée=Conakry;Gambie=Banjul;Liberia=Monrovia;Sierra Leone=Freetown;Comores=Moroni;Cap-Vert=Praia;Lesotho=Maseru
Europe:Portugal=Lisbonne;Allemagne=Berlin;Autriche=Vienne;Suisse=Berne;Belgique=Bruxelles;Pays-Bas=Amsterdam;Danemark=Copenhague;Suède=Stockholm;Norvège=Oslo;Finlande=Helsinki;Islande=Reykjavik;Irlande=Dublin;Pologne=Varsovie;Tchéquie=Prague;Slovaquie=Bratislava;Hongrie=Budapest;Roumanie=Bucarest;Bulgarie=Sofia;Grèce=Athènes;Albanie=Tirana;Serbie=Belgrade;Croatie=Zagreb;Slovénie=Ljubljana;Bosnie-Herzégovine=Sarajevo;Monténégro=Podgorica;Macédoine du Nord=Skopje;Estonie=Tallinn;Lettonie=Riga;Lituanie=Vilnius;Biélorussie=Minsk;Ukraine=Kiev;Moldavie=Chisinau;Malte=La Valette;Liechtenstein=Vaduz
Asie:Turquie=Ankara;Liban=Beyrouth;Syrie=Damas;Irak=Bagdad;Jordanie=Amman;Arabie saoudite=Riyad;Yémen=Sanaa;Oman=Mascate;Émirats arabes unis=Abou Dabi;Qatar=Doha;Bahreïn=Manama;Iran=Téhéran;Afghanistan=Kaboul;Pakistan=Islamabad;Inde=New Delhi;Népal=Katmandou;Bhoutan=Thimphou;Bangladesh=Dacca;Birmanie=Naypyidaw;Thaïlande=Bangkok;Laos=Vientiane;Cambodge=Phnom Penh;Vietnam=Hanoï;Malaisie=Kuala Lumpur;Philippines=Manille;Chine=Pékin;Mongolie=Oulan-Bator;Japon=Tokyo;Corée du Sud=Séoul;Corée du Nord=Pyongyang;Kazakhstan=Astana;Ouzbékistan=Tachkent;Turkménistan=Achgabat;Tadjikistan=Douchanbé;Kirghizistan=Bichkek;Azerbaïdjan=Bakou;Arménie=Erevan;Géorgie=Tbilissi;Maldives=Malé
Amériques:Canada=Ottawa;États-Unis=Washington;Mexique=Mexico;Cuba=La Havane;Haïti=Port-au-Prince;République dominicaine=Saint-Domingue;Jamaïque=Kingston;Guatemala=Guatemala;Honduras=Tegucigalpa;Salvador=San Salvador;Nicaragua=Managua;Costa Rica=San José;Panama=Panama;Colombie=Bogota;Venezuela=Caracas;Équateur=Quito;Pérou=Lima;Chili=Santiago;Argentine=Buenos Aires;Uruguay=Montevideo;Paraguay=Asuncion;Brésil=Brasilia;Suriname=Paramaribo;Guyana=Georgetown;Trinité-et-Tobago=Port-d'Espagne;Bahamas=Nassau
Océanie:Australie=Canberra;Nouvelle-Zélande=Wellington;Papouasie-Nouvelle-Guinée=Port Moresby;Fidji=Suva;Samoa=Apia;Tonga=Nuku'alofa;Vanuatu=Port-Vila`;

/* Quiz : question|bonne réponse|mauvaise|mauvaise|mauvaise|explication */
const QUIZ = `
Quelle sourate a pour nom « La lumière » ?|An-Nur|Ash-Shams|Al-Fajr|Al-Qamar|An-Nur est la sourate 24. Ash-Shams est « Le soleil », Al-Fajr « L'aube », Al-Qamar « La lune ».
Combien de sourates compte le Coran ?|114|99|120|86|114 sourates, de l'Ouverture aux Hommes.
Quel compagnon fut le premier muezzin ?|Bilal|Salman|Abu Dharr|Zayd|Bilal, ancien esclave d'origine abyssine.
Quel mois suit Ramadan ?|Chawwal|Rajab|Muharram|Cha'ban|L'Aïd al-Fitr tombe le 1er Chawwal.
Quelle sourate ne commence pas par la basmala ?|At-Tawba|Al-Anfal|Yunus|Al-Kahf|At-Tawba, la sourate 9.
Quel prophète fut avalé par le grand poisson ?|Yunus|Nuh|Ayyub|Musa|Yunus (Jonas), dont l'invocation figure en 21:87.
Quel savant a donné son nom au mot « algorithme » ?|Al-Khwarizmi|Ibn Sina|Al-Biruni|Al-Kindi|Al-Khwarizmi, à Bagdad, au IXe siècle.
Qui a écrit la Muqaddima ?|Ibn Khaldoun|Ibn Battuta|Averroès|Al-Farabi|Ibn Khaldoun, en 1377.
Quelle école juridique domine traditionnellement au Maghreb ?|Malikite|Hanafite|Chafiite|Hanbalite|L'école de l'imam Malik, de Médine.
Que veut dire « Iqra » ?|Lis|Prie|Crois|Marche|Le premier mot révélé, au début de la sourate 96.
Quelle planète tourne sur le côté ?|Uranus|Neptune|Mars|Mercure|Son axe est incliné d'environ 98 degrés.
Quel est le plus grand océan ?|Pacifique|Atlantique|Indien|Arctique|Il couvre près d'un tiers de la planète.
Quel philosophe a écrit « Je pense, donc je suis » ?|Descartes|Pascal|Kant|Spinoza|Dans le Discours de la méthode, en 1637.
Combien de cœurs a une pieuvre ?|3|1|2|8|Deux pour les branchies, un pour le reste du corps.
Qui a peint « La Grande Vague de Kanagawa » ?|Hokusai|Hiroshige|Monet|Utamaro|Vers 1831, à environ 70 ans.
Quel métal est liquide à température ambiante ?|Le mercure|Le plomb|L'étain|Le zinc|Il fond à environ -39 °C.
Qui a écrit « 1984 » ?|George Orwell|Aldous Huxley|Ray Bradbury|H. G. Wells|Huxley a écrit « Le Meilleur des mondes ».
Qui a créé Git ?|Linus Torvalds|Guido van Rossum|Dennis Ritchie|Tim Berners-Lee|En 2005, pour développer Linux.
En JavaScript, que vaut typeof null ?|"object"|"null"|"undefined"|"number"|Une erreur historique du langage, gardée pour ne pas casser le web.
Quel est le plus petit pays du monde ?|Le Vatican|Monaco|Saint-Marin|Nauru|Environ 0,44 km².
Quel fleuve traverse Bagdad ?|Le Tigre|L'Euphrate|Le Nil|Le Jourdain|L'Euphrate passe plus à l'ouest.
En quelle année l'homme a-t-il marché sur la Lune ?|1969|1959|1972|1965|Apollo 11, le 20 juillet 1969 (heure américaine).
Quel gaz est le plus présent dans l'air ?|L'azote|L'oxygène|Le CO₂|L'argon|Environ 78 %, contre 21 % pour l'oxygène.
Quelle est la langue la plus parlée comme langue maternelle ?|Le mandarin|L'anglais|L'espagnol|L'hindi|L'anglais passe devant si on compte ceux qui l'ont apprise.
Qui a écrit « Le Prince » ?|Machiavel|Montesquieu|Hobbes|Voltaire|Rédigé vers 1513, publié en 1532.
Combien de zéros dans un milliard ?|9|6|12|8|Un milliard vaut mille millions.
Quel organe produit l'insuline ?|Le pancréas|Le foie|La rate|Le rein|Dans des groupes de cellules appelés îlots de Langerhans.
Quel pays a offert la statue de la Liberté ?|La France|Le Royaume-Uni|L'Italie|L'Espagne|Œuvre de Bartholdi, avec une structure de Gustave Eiffel.
Quelle ville fut la capitale des Abbassides, fondée en 762 ?|Bagdad|Damas|Le Caire|Cordoue|Fondée par le calife al-Mansur.
Que veut dire HTTP 418 ?|Je suis une théière|Page déplacée|Trop de requêtes|Serveur occupé|Un poisson d'avril de 1998 resté dans les frameworks.`;
