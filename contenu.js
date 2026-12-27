/* Contenu d'Iqra. Une ligne = une carte. AJOUTER EN FIN DE BLOC seulement : l'ordre donne les identifiants enregistrés.
   Versets : sourate:verset|sens en français|thème. L'arabe est ajouté depuis versets-ar.js. */
const VERSETS = `
1:2|Louange à Allah, Seigneur des mondes.|gratitude
1:5|C'est Toi seul que nous adorons, et c'est de Toi seul que nous implorons l'aide.|foi
1:6|Guide-nous sur le droit chemin.|invocation
2:45|Cherchez secours dans la patience et la prière. C'est certes une lourde charge, sauf pour les humbles.|patience
2:83|Et dites aux gens de bonnes paroles.|comportement
2:115|À Allah appartiennent l'Orient et l'Occident. Où que vous vous tourniez, là est la Face d'Allah.|foi
2:152|Souvenez-vous de Moi, Je Me souviendrai de vous. Remerciez-Moi et ne soyez pas ingrats envers Moi.|gratitude
2:153|Ô vous qui croyez, cherchez secours dans la patience et la prière. Allah est avec les patients.|patience
2:155|Nous vous éprouverons par un peu de peur, de faim, et de perte de biens, de vies et de récoltes. Annonce la bonne nouvelle aux patients.|épreuve
2:156|Ceux qui, quand un malheur les touche, disent : « Nous appartenons à Allah, et c'est vers Lui que nous retournerons. »|épreuve
2:186|Quand Mes serviteurs t'interrogent à Mon sujet, Je suis tout proche : Je réponds à l'appel de celui qui M'appelle, quand il M'appelle.|invocation
2:201|Et certains disent : « Seigneur, accorde-nous un bien ici-bas, un bien dans l'au-delà, et protège-nous du châtiment du Feu. »|invocation
2:216|Il se peut que vous détestiez une chose alors qu'elle est un bien pour vous, et que vous en aimiez une alors qu'elle est un mal pour vous. Allah sait, et vous ne savez pas. (extrait)|confiance
2:256|Nulle contrainte en religion : la bonne voie s'est distinguée de l'égarement. (extrait)|foi
2:261|Ceux qui dépensent leurs biens dans le sentier d'Allah sont à l'image d'un grain qui produit sept épis, et dans chaque épi cent grains.|générosité
2:263|Une parole bienveillante et un pardon valent mieux qu'une aumône suivie d'un tort.|générosité
2:269|Il donne la sagesse à qui Il veut. Celui à qui la sagesse est donnée a reçu un bien immense.|savoir
2:286|Allah n'impose à aucune âme une charge au-dessus de sa capacité. (extrait)|épreuve
3:8|Seigneur, ne laisse pas dévier nos cœurs après nous avoir guidés, et accorde-nous Ta miséricorde.|invocation
3:26|Dis : « Ô Allah, Maître de la royauté, Tu donnes la royauté à qui Tu veux et Tu l'enlèves à qui Tu veux. » (extrait)|foi
3:92|Vous n'atteindrez la vraie bonté que lorsque vous donnerez de ce que vous aimez.|générosité
3:103|Accrochez-vous tous ensemble au câble d'Allah et ne vous divisez pas. (extrait)|fraternité
3:134|Ceux qui dépensent dans l'aisance comme dans la gêne, qui maîtrisent leur colère et pardonnent aux gens. Allah aime ceux qui font le bien.|pardon
3:139|Ne faiblissez pas et ne vous affligez pas : vous êtes les plus élevés si vous êtes croyants.|courage
3:159|C'est par une miséricorde d'Allah que tu as été doux envers eux. Si tu avais été rude, au cœur dur, ils se seraient dispersés d'autour de toi. (extrait)|comportement
3:173|Allah nous suffit, et quel excellent garant ! (extrait)|confiance
3:185|Toute âme goûtera la mort. La vie d'ici-bas n'est qu'une jouissance trompeuse. (extrait)|ici-bas
3:190|Dans la création des cieux et de la terre, et dans l'alternance de la nuit et du jour, il y a des signes pour les gens doués d'intelligence.|création
3:200|Ô vous qui croyez, soyez patients, rivalisez de patience, tenez bon, et craignez Allah afin de réussir.|patience
4:1|Ô hommes, craignez votre Seigneur qui vous a créés d'un seul être. (extrait)|fraternité
4:28|Allah veut alléger vos charges, car l'homme a été créé faible.|miséricorde
4:36|Adorez Allah sans rien Lui associer, et soyez bons envers vos parents, les proches, les orphelins, les pauvres et le voisin. (extrait)|comportement
4:86|Quand on vous adresse un salut, répondez par un salut meilleur, ou rendez-le.|comportement
4:110|Quiconque commet un mal ou se fait tort à lui-même, puis demande pardon à Allah, trouvera Allah Pardonneur et Miséricordieux.|pardon
4:135|Ô vous qui croyez, soyez fermes dans la justice, témoins pour Allah, fût-ce contre vous-mêmes. (extrait)|justice
5:2|Entraidez-vous dans la bonté et la piété, et non dans le péché et l'agression. (extrait)|fraternité
5:8|Que la haine envers un peuple ne vous pousse pas à être injustes. Soyez justes : c'est plus proche de la piété. (extrait)|justice
5:32|Quiconque sauve une vie, c'est comme s'il avait sauvé l'humanité entière. (extrait)|justice
6:32|La vie d'ici-bas n'est que jeu et distraction. La demeure dernière est meilleure pour ceux qui sont pieux.|ici-bas
6:59|C'est Lui qui détient les clés de l'invisible. Pas une feuille ne tombe sans qu'Il le sache. (extrait)|création
6:160|Qui vient avec une bonne action en aura dix fois autant ; qui vient avec une mauvaise ne sera rétribué que par son équivalent.|miséricorde
6:162|Dis : « Ma prière, mes rites, ma vie et ma mort sont pour Allah, Seigneur des mondes. »|foi
7:23|Ils dirent : « Seigneur, nous nous sommes fait tort à nous-mêmes. Si Tu ne nous pardonnes pas et ne nous fais pas miséricorde, nous serons du nombre des perdants. »|pardon
7:31|Mangez et buvez, mais sans excès : Il n'aime pas ceux qui commettent des excès. (extrait)|équilibre
7:156|Ma miséricorde embrasse toute chose. (extrait)|miséricorde
7:199|Choisis l'indulgence, ordonne ce qui est convenable et détourne-toi des ignorants.|pardon
8:2|Les vrais croyants sont ceux dont les cœurs tremblent quand Allah est mentionné, et dont la foi augmente quand Ses versets leur sont récités. (extrait)|foi
8:46|Soyez patients : Allah est avec les patients. (extrait)|patience
9:40|Ne t'afflige pas, Allah est avec nous. (extrait)|confiance
9:51|Dis : « Rien ne nous atteindra en dehors de ce qu'Allah a prescrit pour nous. Il est notre Protecteur. »|confiance
10:62|Les proches d'Allah n'ont rien à craindre et ne seront pas affligés.|confiance
11:6|Il n'est pas une bête sur terre dont la subsistance n'incombe à Allah. (extrait)|confiance
11:88|Ma réussite ne dépend que d'Allah. En Lui je place ma confiance, et c'est vers Lui que je reviens. (extrait)|confiance
11:114|Les bonnes actions effacent les mauvaises. (extrait)|pardon
12:18|Une belle patience, donc ! C'est Allah qu'il faut appeler au secours. (extrait)|patience
12:64|Allah est le meilleur gardien, et Il est le plus Miséricordieux des miséricordieux. (extrait)|confiance
12:86|Je ne me plains qu'à Allah de ma peine et de ma tristesse. (extrait)|épreuve
12:87|Ne désespérez pas de la miséricorde d'Allah. (extrait)|espoir
13:11|Allah ne change pas l'état d'un peuple tant que ses membres ne changent pas ce qui est en eux-mêmes. (extrait)|effort
13:28|N'est-ce pas par le rappel d'Allah que les cœurs s'apaisent ? (extrait)|apaisement
14:7|Si vous êtes reconnaissants, Je vous donnerai davantage encore. (extrait)|gratitude
14:34|Si vous comptiez les bienfaits d'Allah, vous ne pourriez les dénombrer. (extrait)|gratitude
14:40|Seigneur, fais que j'accomplisse la prière, ainsi qu'une partie de ma descendance. Seigneur, exauce ma prière.|invocation
15:49|Annonce à Mes serviteurs que Je suis, Moi, le Pardonneur, le Très Miséricordieux.|pardon
15:99|Et adore ton Seigneur jusqu'à ce que te vienne la certitude.|foi
16:18|Si vous comptez les bienfaits d'Allah, vous ne saurez pas les dénombrer. Allah est Pardonneur et Miséricordieux.|gratitude
16:53|Tout bienfait dont vous jouissez vient d'Allah. (extrait)|gratitude
16:69|De leur ventre sort une boisson aux couleurs variées, dans laquelle il y a une guérison pour les gens. (à propos des abeilles, extrait)|création
16:90|Allah ordonne la justice, la bienfaisance et la générosité envers les proches. (extrait)|justice
16:97|Tout croyant, homme ou femme, qui fait le bien, Nous lui ferons vivre une bonne vie. (extrait)|espoir
16:128|Allah est avec ceux qui Le craignent et avec ceux qui font le bien.|foi
17:23|Ton Seigneur a décrété que vous n'adoriez que Lui, et que vous soyez bons envers vos parents. (extrait)|famille
17:24|Et dis : « Seigneur, fais-leur miséricorde, comme ils m'ont élevé quand j'étais petit. » (extrait)|famille
17:37|Ne marche pas sur terre avec arrogance : tu ne pourras ni fendre la terre, ni atteindre la hauteur des montagnes.|humilité
17:53|Dis à Mes serviteurs de prononcer les meilleures paroles. (extrait)|comportement
17:70|Nous avons honoré les fils d'Adam. (extrait)|fraternité
17:80|Seigneur, fais-moi entrer par une entrée de vérité et sortir par une sortie de vérité. (extrait)|invocation
18:10|Seigneur, accorde-nous de Ta part une miséricorde, et guide-nous dans notre affaire. (extrait)|invocation
18:46|Les biens et les enfants sont l'ornement de la vie d'ici-bas. Mais les bonnes œuvres qui durent sont meilleures auprès de ton Seigneur.|ici-bas
18:109|Si la mer était une encre pour écrire les paroles de mon Seigneur, la mer s'épuiserait avant que ne s'épuisent les paroles de mon Seigneur. (extrait)|savoir
19:96|À ceux qui croient et font de bonnes œuvres, le Tout Miséricordieux accordera Son amour.|miséricorde
20:25|Il dit : « Seigneur, ouvre-moi la poitrine. »|invocation
20:46|N'ayez pas peur : Je suis avec vous, J'entends et Je vois. (extrait)|confiance
20:114|Et dis : « Seigneur, augmente-moi en savoir. » (extrait)|savoir
21:30|Et Nous avons fait de l'eau toute chose vivante. (extrait)|création
21:33|C'est Lui qui a créé la nuit et le jour, le soleil et la lune, chacun voguant dans une orbite.|création
21:83|Le mal m'a touché, et Tu es le plus Miséricordieux des miséricordieux. (invocation de Job, extrait)|invocation
21:87|Il n'y a de divinité que Toi, gloire à Toi ! J'ai été du nombre des injustes. (invocation de Jonas, extrait)|invocation
21:107|Nous ne t'avons envoyé que comme une miséricorde pour les mondes.|miséricorde
22:46|Ce ne sont pas les yeux qui deviennent aveugles, mais les cœurs dans les poitrines. (extrait)|foi
23:1|Les croyants ont réussi.|foi
23:118|Et dis : « Seigneur, pardonne et fais miséricorde. Tu es le meilleur des miséricordieux. »|invocation
24:22|Qu'ils pardonnent et passent outre. N'aimez-vous pas qu'Allah vous pardonne ? (extrait)|pardon
24:35|Allah est la lumière des cieux et de la terre. (extrait)|foi
25:63|Les serviteurs du Tout Miséricordieux sont ceux qui marchent humblement sur terre et qui, quand les ignorants les interpellent, répondent : « Paix ».|humilité
25:74|Seigneur, fais que nos épouses et nos enfants soient une joie pour nos yeux, et fais de nous un modèle pour les pieux. (extrait)|famille
26:80|Et quand je suis malade, c'est Lui qui me guérit.|espoir
27:19|Seigneur, inspire-moi de Te remercier pour le bienfait dont Tu m'as comblé. (invocation de Salomon, extrait)|gratitude
27:88|Tu vois les montagnes et tu les crois figées, alors qu'elles passent comme passent les nuages. (extrait)|création
28:24|Seigneur, j'ai grand besoin de tout bien que Tu feras descendre vers moi. (invocation de Moïse, extrait)|invocation
28:77|Recherche la demeure dernière à travers ce qu'Allah t'a donné, sans oublier ta part de cette vie. Sois bon comme Allah a été bon envers toi. (extrait)|équilibre
29:2|Les gens pensent-ils qu'on les laissera dire « nous croyons » sans les éprouver ?|épreuve
29:69|Ceux qui font des efforts pour Nous, Nous les guiderons sur Nos chemins.|effort
30:21|Parmi Ses signes : Il a créé de vous, pour vous, des épouses afin que vous trouviez auprès d'elles la tranquillité, et Il a mis entre vous affection et miséricorde. (extrait)|famille
30:22|Parmi Ses signes : la création des cieux et de la terre, et la diversité de vos langues et de vos couleurs. (extrait)|création
31:14|Sois reconnaissant envers Moi et envers tes parents. (extrait)|famille
31:18|Ne détourne pas ton visage des gens avec mépris et ne marche pas sur terre avec arrogance.|humilité
31:19|Sois modeste dans ta démarche et baisse la voix. (extrait)|humilité
32:17|Aucune âme ne sait ce qui lui est réservé comme réjouissance, en récompense de ce qu'elle faisait.|espoir
33:41|Ô vous qui croyez, évoquez Allah abondamment.|apaisement
33:70|Ô vous qui croyez, craignez Allah et parlez avec droiture.|comportement
35:2|La miséricorde qu'Allah ouvre aux gens, nul ne peut la retenir. (extrait)|miséricorde
36:40|Le soleil ne peut rattraper la lune, ni la nuit devancer le jour. Chacun vogue dans une orbite.|création
36:82|Quand Il veut une chose, Il lui dit seulement : « Sois ! », et elle est.|foi
39:9|Ceux qui savent sont-ils égaux à ceux qui ne savent pas ? (extrait)|savoir
39:10|Les patients recevront leur récompense sans compter. (extrait)|patience
39:53|Dis : « Ô Mes serviteurs qui avez commis des excès contre vous-mêmes, ne désespérez pas de la miséricorde d'Allah. Allah pardonne tous les péchés. » (extrait)|espoir
40:60|Votre Seigneur dit : « Appelez-Moi, Je vous répondrai. » (extrait)|invocation
41:34|La bonne action et la mauvaise ne sont pas égales. Repousse le mal par ce qui est meilleur, et celui avec qui tu étais ennemi deviendra comme un ami proche.|pardon
41:46|Qui fait le bien le fait pour lui-même, et qui fait le mal le fait contre lui-même. (extrait)|justice
42:30|Tout malheur qui vous atteint est dû à ce que vos mains ont acquis, et Il pardonne beaucoup.|épreuve
42:43|Celui qui endure et pardonne, voilà une marque de grande résolution.|pardon
46:15|Nous avons recommandé à l'homme la bonté envers ses père et mère. (extrait)|famille
47:7|Si vous soutenez la cause d'Allah, Il vous soutiendra et affermira vos pas. (extrait)|courage
49:10|Les croyants ne sont que des frères. Réconciliez donc vos frères. (extrait)|fraternité
49:11|Qu'un groupe ne se moque pas d'un autre : ceux-là sont peut-être meilleurs qu'eux. (extrait)|comportement
49:12|Évitez de trop conjecturer, car certaines conjectures sont un péché. N'espionnez pas et ne médisez pas les uns des autres. (extrait)|comportement
49:13|Nous vous avons créés d'un homme et d'une femme, et fait de vous des peuples et des tribus pour que vous vous connaissiez. Le plus noble d'entre vous auprès d'Allah est le plus pieux. (extrait)|fraternité
50:16|Nous sommes plus proches de lui que sa veine jugulaire. (extrait)|foi
51:47|Le ciel, Nous l'avons construit avec puissance.|création
51:56|Je n'ai créé les djinns et les hommes que pour qu'ils M'adorent.|foi
53:39|L'homme n'obtient que le fruit de ses efforts.|effort
54:17|Nous avons rendu le Coran facile pour le rappel. Y a-t-il quelqu'un pour s'en souvenir ?|savoir
55:13|Lequel donc des bienfaits de votre Seigneur nierez-vous ?|gratitude
55:60|La récompense du bien est-elle autre chose que le bien ?|comportement
57:4|Il est avec vous où que vous soyez. (extrait)|confiance
57:20|Sachez que la vie d'ici-bas n'est que jeu, distraction, parure et course à l'orgueil entre vous. (extrait)|ici-bas
58:11|Allah élèvera en degrés ceux d'entre vous qui croient et ceux qui ont reçu le savoir. (extrait)|savoir
59:22|C'est Lui Allah, nulle divinité en dehors de Lui, le Connaisseur de l'invisible et du visible. Il est le Tout Miséricordieux, le Très Miséricordieux.|foi
61:2|Ô vous qui croyez, pourquoi dites-vous ce que vous ne faites pas ?|comportement
64:11|Aucun malheur n'arrive sans la permission d'Allah. Qui croit en Allah, Il guide son cœur. (extrait)|épreuve
65:2|À celui qui craint Allah, Il donnera une issue. (extrait)|confiance
65:3|Et Il le pourvoira par où il ne s'y attend pas. Celui qui place sa confiance en Allah, Il lui suffit. (extrait)|confiance
65:7|Allah fera succéder l'aisance à la gêne. (extrait)|espoir
67:2|Celui qui a créé la mort et la vie pour vous éprouver : qui de vous agira le mieux ? (extrait)|épreuve
67:15|C'est Lui qui vous a soumis la terre : parcourez ses étendues et mangez de ce qu'Il vous fournit. (extrait)|création
68:4|Et tu es, certes, d'une noblesse de caractère éminente.|comportement
70:5|Fais donc preuve d'une belle patience.|patience
73:8|Rappelle-toi le nom de ton Seigneur et consacre-toi totalement à Lui.|apaisement
76:9|C'est pour la Face d'Allah que nous vous nourrissons. Nous ne voulons de vous ni récompense ni remerciement.|générosité
87:14|Celui qui se purifie a réussi.|effort
89:27|Ô toi, âme apaisée,|apaisement
89:28|retourne vers ton Seigneur, satisfaite et agréée.|apaisement
91:9|A réussi, certes, celui qui purifie son âme.|effort
93:3|Ton Seigneur ne t'a ni abandonné, ni détesté.|espoir
93:5|Ton Seigneur te donnera, et tu seras satisfait.|espoir
93:11|Et quant au bienfait de ton Seigneur, proclame-le.|gratitude
94:5|À côté de la difficulté, il y a certes une facilité.|espoir
94:6|Oui, à côté de la difficulté, il y a certes une facilité.|espoir
94:7|Quand tu te libères, mets-toi donc à l'effort.|effort
95:4|Nous avons créé l'homme dans la forme la plus parfaite.|création
96:1|Lis, au nom de ton Seigneur qui a créé.|savoir
96:5|Il a enseigné à l'homme ce qu'il ne savait pas.|savoir
97:3|La nuit du Destin vaut mieux que mille mois.|foi
99:7|Qui fait un bien du poids d'un atome le verra.|justice
103:2|L'homme est certes en perdition,|ici-bas
103:3|sauf ceux qui croient, font de bonnes œuvres, s'enjoignent la vérité et s'enjoignent la patience.|patience
112:1|Dis : « Il est Allah, Unique. »|foi
1:3|Le Tout Miséricordieux, le Très Miséricordieux.|miséricorde
2:42|Ne mêlez pas le faux à la vérité. Ne cachez pas la vérité alors que vous la connaissez.|vérité
2:110|Accomplissez la prière et acquittez la zakat. Tout le bien que vous avancez pour vous-mêmes, vous le retrouverez auprès d'Allah. (extrait)|générosité
2:148|Rivalisez donc dans les bonnes œuvres. (extrait)|effort
2:195|Faites le bien, car Allah aime ceux qui font le bien. (extrait)|comportement
2:214|Le secours d'Allah est sûrement proche. (extrait)|espoir
2:222|Allah aime ceux qui se repentent, et Il aime ceux qui se purifient. (extrait)|pardon
2:255|Allah ! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. (début du verset du Trône, extrait)|foi
2:257|Allah est le protecteur de ceux qui croient : Il les fait sortir des ténèbres à la lumière. (extrait)|foi
2:274|Ceux qui dépensent leurs biens de nuit et de jour, en secret et en public, ont leur récompense auprès de leur Seigneur. Ils n'ont rien à craindre et ne seront pas affligés.|générosité
2:280|Si votre débiteur est dans la gêne, accordez-lui un délai jusqu'à ce qu'il soit dans l'aisance. (extrait)|générosité
3:31|Dis : « Si vous aimez Allah, suivez-moi : Allah vous aimera et vous pardonnera vos péchés. » (extrait)|foi
3:104|Qu'il y ait parmi vous une communauté qui appelle au bien, ordonne ce qui est convenable et interdit ce qui est blâmable. (extrait)|justice
3:133|Hâtez-vous vers un pardon de votre Seigneur et vers un Paradis large comme les cieux et la terre. (extrait)|pardon
3:146|Allah aime ceux qui sont patients. (extrait)|patience
3:160|Si Allah vous donne Son secours, nul ne peut vous vaincre. (extrait)|confiance
3:191|Ils méditent sur la création des cieux et de la terre : « Seigneur, Tu n'as pas créé cela en vain. » (extrait)|création
4:32|Ne convoitez pas ce par quoi Allah a favorisé certains d'entre vous par rapport aux autres. (extrait)|gratitude
4:40|Allah ne lèse personne, fût-ce du poids d'un atome. S'il s'agit d'une bonne action, Il la double. (extrait)|justice
4:58|Allah vous ordonne de rendre les dépôts à leurs propriétaires et, quand vous jugez entre des gens, de juger avec équité. (extrait)|justice
4:103|La prière est, pour les croyants, une obligation à des temps déterminés. (extrait)|prière
4:114|Il n'y a rien de bon dans la plupart de leurs conversations secrètes, sauf si quelqu'un ordonne une aumône, une bonne action ou une réconciliation entre les gens. (extrait)|parole
5:100|Dis : « Le mauvais et le bon ne se valent pas, même si l'abondance du mauvais te séduit. » (extrait)|sagesse
6:17|Si Allah fait qu'un malheur te touche, nul autre que Lui ne peut l'enlever. (extrait)|épreuve
6:54|Votre Seigneur S'est prescrit à Lui-même la miséricorde. (extrait)|miséricorde
6:103|Les regards ne peuvent L'atteindre, mais Lui saisit tous les regards. Il est le Subtil, le Parfaitement Informé.|foi
7:55|Invoquez votre Seigneur en toute humilité et en secret. Il n'aime pas les transgresseurs.|invocation
7:56|Invoquez-Le avec crainte et espoir. La miséricorde d'Allah est proche de ceux qui font le bien. (extrait)|invocation
7:180|C'est à Allah qu'appartiennent les plus beaux noms. Invoquez-Le par ces noms. (extrait)|invocation
7:204|Quand on récite le Coran, écoutez-le attentivement et gardez le silence, afin qu'il vous soit fait miséricorde.|foi
9:71|Les croyants et les croyantes sont alliés les uns des autres : ils ordonnent ce qui est convenable et interdisent ce qui est blâmable. (extrait)|fraternité
9:105|Et dis : « Œuvrez ! Allah verra votre œuvre. » (extrait)|effort
9:119|Ô vous qui croyez, craignez Allah et soyez avec ceux qui sont véridiques.|vérité
9:129|Allah me suffit. Il n'y a de divinité que Lui. En Lui je place ma confiance, et Il est le Seigneur du Trône immense. (extrait)|confiance
10:57|Ô gens, une exhortation vous est venue de votre Seigneur : une guérison pour ce qui est dans les poitrines, un guide et une miséricorde pour les croyants.|apaisement
10:109|Suis ce qui t'est révélé et sois patient jusqu'à ce qu'Allah rende Son jugement. Il est le meilleur des juges.|patience
11:56|Je place ma confiance en Allah, mon Seigneur et votre Seigneur. (extrait)|confiance
11:115|Et sois patient, car Allah ne laisse pas perdre la récompense de ceux qui font le bien.|patience
12:92|Il dit : « Pas de reproche contre vous aujourd'hui. Qu'Allah vous pardonne. Il est le plus Miséricordieux des miséricordieux. » (Joseph à ses frères)|pardon
12:101|Fais-moi mourir en étant soumis à Toi et fais-moi rejoindre les vertueux. (invocation de Joseph, extrait)|invocation
13:24|Paix sur vous, pour ce que vous avez enduré ! Quelle excellente demeure finale !|patience
14:24|N'as-tu pas vu comment Allah compare une bonne parole à un bel arbre, dont la racine est ferme et la ramure dans le ciel ?|parole
14:41|Seigneur, pardonne-moi, ainsi qu'à mes père et mère et aux croyants, le jour où se dressera le compte.|invocation
15:9|C'est Nous qui avons fait descendre le Rappel, et c'est Nous qui en sommes le gardien.|foi
15:98|Glorifie donc ton Seigneur par la louange et sois de ceux qui se prosternent.|apaisement
16:78|Allah vous a fait sortir du ventre de vos mères sans que vous ne sachiez rien, et Il vous a donné l'ouïe, la vue et les cœurs, afin que vous soyez reconnaissants.|gratitude
16:125|Appelle au chemin de ton Seigneur par la sagesse et la bonne exhortation, et discute avec eux de la meilleure façon. (extrait)|sagesse
17:9|Ce Coran guide vers ce qu'il y a de plus droit. (extrait)|foi
17:34|Tenez vos engagements, car on vous interrogera sur les engagements. (extrait)|comportement
17:35|Donnez la pleine mesure quand vous mesurez, et pesez avec une balance exacte. (extrait)|justice
17:36|Ne poursuis pas ce dont tu n'as aucune connaissance. L'ouïe, la vue et le cœur : sur tout cela, on sera interrogé.|savoir
17:82|Nous faisons descendre du Coran ce qui est une guérison et une miséricorde pour les croyants. (extrait)|apaisement
18:28|Sois patient en compagnie de ceux qui invoquent leur Seigneur matin et soir, cherchant Sa Face. (extrait)|patience
18:30|Ceux qui croient et font de bonnes œuvres : Nous ne laissons pas perdre la récompense de celui qui agit au mieux.|effort
20:130|Supporte patiemment ce qu'ils disent et célèbre la louange de ton Seigneur avant le lever du soleil et avant son coucher. (extrait)|patience
20:132|Ordonne la prière à ta famille et persévère toi-même dans son accomplissement. (extrait)|prière
21:35|Nous vous éprouvons par le mal et par le bien, à titre de tentation. (extrait)|épreuve
21:89|Seigneur, ne me laisse pas seul, alors que Tu es le meilleur des héritiers. (invocation de Zacharie, extrait)|invocation
21:90|Ils se hâtaient vers les bonnes actions et Nous invoquaient par espoir et par crainte. (extrait)|invocation
22:32|Quiconque honore les rites d'Allah, cela vient de la piété des cœurs. (extrait)|foi
22:77|Ô vous qui croyez, inclinez-vous, prosternez-vous, adorez votre Seigneur et faites le bien, afin de réussir.|prière
23:96|Repousse le mal par ce qui est meilleur. (extrait)|pardon
23:115|Pensiez-vous que Nous vous avions créés sans but, et que vous ne seriez pas ramenés vers Nous ?|foi
25:58|Place ta confiance en Celui qui est Vivant et ne meurt jamais. (extrait)|confiance
25:70|Ceux qui se repentent, croient et font de bonnes œuvres : Allah changera leurs mauvaises actions en bonnes. (extrait)|pardon
26:83|Seigneur, accorde-moi la sagesse et fais-moi rejoindre les vertueux.|invocation
27:62|N'est-ce pas Lui qui répond à l'angoissé quand il L'invoque, et qui dissipe le mal ? (extrait)|espoir
29:45|La prière préserve de la turpitude et du blâmable. Le rappel d'Allah est certes ce qu'il y a de plus grand. (extrait)|prière
29:57|Toute âme goûtera la mort. Ensuite, c'est vers Nous que vous serez ramenés.|ici-bas
29:60|Que de bêtes ne se chargent pas de leur propre nourriture ! C'est Allah qui les nourrit, ainsi que vous. (extrait)|confiance
30:60|Sois donc patient, car la promesse d'Allah est vérité. (extrait)|patience
31:17|Ô mon fils, accomplis la prière, ordonne ce qui est convenable, interdis ce qui est blâmable et endure ce qui t'arrive avec patience. (conseil de Louqman, extrait)|patience
33:21|Vous avez dans le Messager d'Allah un excellent modèle. (extrait)|comportement
33:56|Allah et Ses anges prient sur le Prophète. Ô vous qui croyez, priez sur lui et adressez-lui vos salutations.|foi
34:39|Tout ce que vous dépensez, Il le remplace. Il est le meilleur des pourvoyeurs. (extrait)|générosité
35:5|Ô hommes, la promesse d'Allah est vérité. Que la vie présente ne vous trompe donc pas. (extrait)|ici-bas
35:15|Ô hommes, c'est vous qui avez besoin d'Allah, et c'est Allah qui se suffit à Lui-même, le Digne de louange.|humilité
35:28|Parmi Ses serviteurs, seuls les savants craignent vraiment Allah. (extrait)|savoir
37:100|Seigneur, accorde-moi un enfant parmi les vertueux.|famille
38:29|Voici un Livre béni que Nous t'avons révélé, afin qu'ils méditent ses versets et que les gens doués d'intelligence réfléchissent.|savoir
39:18|Ceux qui écoutent la parole et en suivent le meilleur : ceux-là, Allah les a guidés. (extrait)|sagesse
40:44|Je confie mon sort à Allah. Allah voit parfaitement Ses serviteurs. (extrait)|confiance
41:30|Ceux qui disent « Notre Seigneur est Allah » et se tiennent droits, les anges descendent sur eux : « N'ayez pas peur et ne soyez pas affligés. » (extrait)|courage
41:33|Qui tient une meilleure parole que celui qui appelle à Allah, fait le bien et dit : « Je suis du nombre des musulmans » ?|parole
42:19|Allah est doux envers Ses serviteurs. Il donne à qui Il veut. (extrait)|miséricorde
42:25|C'est Lui qui accepte le repentir de Ses serviteurs, pardonne les méfaits et sait ce que vous faites.|pardon
42:40|Celui qui pardonne et réconcilie, sa récompense incombe à Allah. (extrait)|pardon
48:4|C'est Lui qui a fait descendre la sérénité dans les cœurs des croyants. (extrait)|apaisement
49:6|Ô vous qui croyez, si un pervers vous apporte une nouvelle, vérifiez-la, de peur de nuire à des gens par ignorance. (extrait)|vérité
51:18|Et aux dernières heures de la nuit, ils demandaient pardon.|pardon
51:19|Et dans leurs biens, il y avait une part pour le mendiant et le démuni.|générosité
51:55|Et rappelle, car le rappel est utile aux croyants.|savoir
52:48|Supporte avec patience la décision de ton Seigneur : tu es sous Nos yeux. (extrait)|patience
55:2|Il a enseigné le Coran.|savoir
55:4|Il lui a appris à s'exprimer clairement.|parole
57:16|Le moment n'est-il pas venu, pour ceux qui croient, que leurs cœurs s'humilient à l'évocation d'Allah ? (extrait)|foi
59:9|Ils préfèrent les autres à eux-mêmes, même quand ils sont dans le besoin. (à propos des Ansar, extrait)|générosité
59:10|Seigneur, pardonne-nous, ainsi qu'à nos frères qui nous ont précédés dans la foi, et ne mets dans nos cœurs aucune rancune envers ceux qui croient. (extrait)|fraternité
59:18|Ô vous qui croyez, craignez Allah, et que chaque âme regarde ce qu'elle a préparé pour demain. (extrait)|effort
62:10|Quand la prière est achevée, dispersez-vous sur terre, recherchez la grâce d'Allah et évoquez-Le beaucoup, afin de réussir.|équilibre
64:16|Craignez Allah autant que vous le pouvez. (extrait)|équilibre
66:8|Seigneur, parfais-nous notre lumière et pardonne-nous. (extrait)|invocation
67:1|Béni soit Celui qui a la royauté dans Sa main, et Il est capable de toute chose.|foi
67:13|Que vous cachiez vos paroles ou que vous les disiez à voix haute, Il connaît parfaitement le contenu des poitrines.|foi
74:38|Toute âme est l'otage de ce qu'elle a acquis.|justice
75:36|L'homme pense-t-il qu'on le laissera sans obligation à observer ?|foi
76:3|Nous l'avons guidé sur le chemin, qu'il soit reconnaissant ou ingrat.|gratitude
82:6|Ô homme, qu'est-ce qui t'a trompé au sujet de ton Seigneur, le Généreux ?|foi
84:6|Ô homme, toi qui t'efforces vers ton Seigneur sans relâche, tu Le rencontreras.|effort
90:4|Nous avons créé l'homme pour une vie de lutte.|épreuve
90:17|Et c'est être de ceux qui croient, s'enjoignent la patience et s'enjoignent la miséricorde.|miséricorde
93:4|La vie dernière est, pour toi, meilleure que la vie présente.|espoir
93:9|Quant à l'orphelin, ne le maltraite donc pas.|générosité
93:10|Quant au demandeur, ne le repousse pas.|générosité
94:8|Et vers ton Seigneur, tourne ton désir.|apaisement
102:1|La course à l'abondance vous distrait.|ici-bas
104:1|Malheur à tout calomniateur, à tout médisant !|parole
108:1|Nous t'avons accordé l'abondance.|gratitude
110:3|Alors célèbre la louange de ton Seigneur et demande-Lui pardon. Il accepte sans cesse le repentir.|pardon
113:1|Dis : « Je cherche protection auprès du Seigneur de l'aube naissante. »|invocation
114:1|Dis : « Je cherche protection auprès du Seigneur des hommes. »|invocation`;

/* Hadiths : recueil numéro|rapporteur|sens en français|thème (b = Al-Bukhari, m = Muslim) */
const HADITHS = `
b1|Omar ibn al-Khattab|Les actes ne valent que par les intentions, et chacun n'a que ce qu'il a eu l'intention de faire. (extrait)|intention
b10|Abdullah ibn Amr|Le musulman est celui dont les musulmans n'ont à craindre ni la langue ni la main. (extrait)|comportement
b12|Abdullah ibn Amr|Un homme demanda quelle était la meilleure pratique en islam. Le Prophète ﷺ répondit : « Nourrir les gens et saluer celui que tu connais comme celui que tu ne connais pas. »|générosité
b13|Anas|Aucun de vous n'est vraiment croyant tant qu'il n'aime pas pour son frère ce qu'il aime pour lui-même.|fraternité
b33|Abu Hurayra|Les signes de l'hypocrite sont trois : quand il parle, il ment ; quand il promet, il ne tient pas ; quand on lui fait confiance, il trahit.|comportement
b39|Abu Hurayra|La religion est facilité. Quiconque cherche à la rendre trop dure sera vaincu par elle. (extrait)|équilibre
b43|Aïcha|Faites ce que vous êtes capables de faire. L'œuvre préférée d'Allah est celle que l'on accomplit avec constance. (extrait)|constance
b52|An-Nu'man ibn Bachir|Il y a dans le corps un morceau de chair : s'il est sain, tout le corps est sain ; s'il est corrompu, tout le corps est corrompu. C'est le cœur. (extrait)|cœur
b69|Anas|Facilitez et ne compliquez pas. Annoncez de bonnes nouvelles et ne faites pas fuir les gens.|équilibre
b71|Mu'awiya|Celui à qui Allah veut du bien, Il lui donne la compréhension de la religion. (extrait)|savoir
b100|Abdullah ibn Amr|Allah ne retire pas le savoir en l'arrachant aux gens : Il le retire en faisant mourir les savants. (extrait)|savoir
b481|Abu Musa|Le croyant est pour le croyant comme un édifice dont chaque partie soutient l'autre. Et il entrelaça ses doigts.|fraternité
b528|Abu Hurayra|« Si l'un de vous avait une rivière devant sa porte et s'y lavait cinq fois par jour, lui resterait-il de la saleté ? » Ils dirent non. « Telles sont les cinq prières : par elles, Allah efface les péchés. »|prière
b645|Abdullah ibn Omar|La prière en groupe vaut vingt-sept fois plus que la prière accomplie seul.|prière
b676|Aïcha|On demanda à Aïcha ce que faisait le Prophète ﷺ chez lui. Elle répondit : « Il était au service de sa famille, et quand venait l'heure de la prière, il sortait prier. »|famille
b887|Abu Hurayra|Si je ne craignais pas d'imposer une charge à ma communauté, je lui aurais ordonné le siwak à chaque prière.|propreté
b1145|Abu Hurayra|Chaque nuit, dans son dernier tiers, notre Seigneur descend au ciel le plus proche et dit : « Qui M'invoque, que Je lui réponde ? Qui Me demande, que Je lui donne ? Qui Me demande pardon, que Je lui pardonne ? »|invocation
b1423|Abu Hurayra|Parmi les sept qu'Allah couvrira de Son ombre : un homme qui donne une aumône si discrètement que sa main gauche ignore ce que donne sa main droite. (extrait)|générosité
b1417|Adi ibn Hatim|Protégez-vous du Feu, ne serait-ce qu'avec une moitié de datte donnée en aumône.|générosité
b1445|Abu Musa|Tout musulman doit donner l'aumône. Et s'il ne trouve rien ? Qu'il travaille de ses mains. Et s'il ne peut pas ? Qu'il aide celui qui est dans le besoin. (extrait)|générosité
b1469|Abu Sa'id al-Khudri|Celui qui s'efforce d'être patient, Allah lui donne la patience. Personne n'a reçu de don meilleur ni plus vaste que la patience. (extrait)|patience
b1894|Abu Hurayra|Le jeûne est une protection. Si quelqu'un insulte ou attaque le jeûneur, qu'il dise : « Je jeûne. » (extrait)|jeûne
b1904|Abu Hurayra|Le jeûneur a deux joies : une joie quand il rompt son jeûne, et une joie quand il rencontre son Seigneur. (extrait)|jeûne
b1923|Anas|Prenez le repas de l'aube, car il y a en lui une bénédiction.|jeûne
b1957|Sahl ibn Sa'd|Les gens seront toujours dans le bien tant qu'ils se hâteront de rompre le jeûne.|jeûne
b2072|Al-Miqdam|Personne n'a jamais mangé de meilleure nourriture que celle gagnée par le travail de ses mains. Le prophète David mangeait du travail de ses mains.|travail
b2076|Jabir|Qu'Allah fasse miséricorde à l'homme indulgent quand il vend, quand il achète et quand il réclame son dû.|travail
b2320|Anas|Aucun musulman ne plante un arbre ou ne sème une graine dont mange un oiseau, un humain ou une bête, sans que cela lui soit compté comme une aumône.|nature
b2363|Abu Hurayra|Un homme descendit dans un puits et remplit sa chaussure d'eau pour un chien assoiffé. Allah l'en remercia et lui pardonna. (extrait)|animaux
b2365|Abdullah ibn Omar|Une femme fut châtiée à cause d'une chatte qu'elle enferma jusqu'à ce qu'elle meure de faim. (extrait)|animaux
b2442|Abdullah ibn Omar|Le musulman est le frère du musulman. Celui qui soulage un musulman d'une peine, Allah le soulagera d'une des peines du Jour de la Résurrection. (extrait)|fraternité
b2444|Anas|« Secours ton frère, qu'il soit oppresseur ou opprimé. » Et comment l'aider s'il est oppresseur ? « En l'empêchant de commettre l'injustice. »|justice
b2447|Abdullah ibn Omar|L'injustice sera ténèbres le Jour de la Résurrection.|justice
b2472|Abu Hurayra|Un homme trouva sur son chemin une branche épineuse et l'écarta. Allah l'en remercia et lui pardonna.|comportement
b2566|Abu Hurayra|Ô femmes musulmanes, qu'aucune ne méprise le cadeau offert à sa voisine, fût-ce un pied de mouton.|voisinage
b2736|Abu Hurayra|Allah a quatre-vingt-dix-neuf noms. Celui qui les retient entrera au Paradis. (extrait)|foi
b2989|Abu Hurayra|Une bonne parole est une aumône. Chaque pas vers la prière est une aumône. Écarter un obstacle du chemin est une aumône. (extrait)|générosité
b3208|Abdullah ibn Mas'ud|La formation de chacun de vous est réunie dans le ventre de sa mère pendant quarante jours. (extrait)|création
b3461|Abdullah ibn Amr|Transmettez de ma part, ne serait-ce qu'un verset. (extrait)|savoir
b3559|Abdullah ibn Amr|Les meilleurs d'entre vous sont ceux qui ont le meilleur comportement. (extrait)|comportement
b3560|Aïcha|Quand le Prophète ﷺ avait le choix entre deux choses, il prenait toujours la plus facile, tant que ce n'était pas un péché. (extrait)|équilibre
b5027|Othman|Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne.|savoir
b5063|Anas|Moi, je jeûne et je romps le jeûne, je prie et je dors, et j'épouse les femmes. Celui qui se détourne de ma voie n'est pas des miens. (extrait)|équilibre
b5376|Omar ibn Abi Salama|Ô garçon, dis le nom d'Allah, mange avec ta main droite et mange de ce qui est devant toi. (extrait)|table
b5393|Abdullah ibn Omar|Le croyant mange dans un seul intestin, tandis que le mécréant mange dans sept. (extrait)|équilibre
b5409|Abu Hurayra|Le Prophète ﷺ ne critiquait jamais un plat. S'il en avait envie, il le mangeait ; sinon, il le laissait.|table
b5641|Abu Sa'id et Abu Hurayra|Aucune fatigue, maladie, inquiétude ou tristesse ne touche le musulman, pas même la piqûre d'une épine, sans qu'Allah n'efface par cela une partie de ses péchés.|épreuve
b5645|Abu Hurayra|Celui à qui Allah veut du bien, Il l'éprouve.|épreuve
b5678|Abu Hurayra|Allah n'a pas fait descendre de maladie sans faire descendre pour elle un remède.|santé
b5971|Abu Hurayra|« Qui mérite le plus ma bonne compagnie ? — Ta mère. — Et ensuite ? — Ta mère. — Et ensuite ? — Ta mère. — Et ensuite ? — Ton père. »|famille
b5986|Anas|Celui qui aime voir sa subsistance s'élargir et sa vie se prolonger, qu'il entretienne ses liens de parenté.|famille
b5997|Abu Hurayra|Celui qui ne fait pas miséricorde, on ne lui fera pas miséricorde. (dit à un homme qui n'embrassait jamais ses enfants, extrait)|miséricorde
b5999|Omar ibn al-Khattab|Voyant une mère serrer son enfant retrouvé, le Prophète ﷺ dit : « Allah est plus miséricordieux envers Ses serviteurs que cette femme envers son enfant. » (extrait)|miséricorde
b6000|Abu Hurayra|Allah a divisé la miséricorde en cent parts : Il en a gardé quatre-vingt-dix-neuf et en a fait descendre une seule sur terre. C'est d'elle que vient la compassion entre les créatures. (extrait)|miséricorde
b6005|Sahl ibn Sa'd|Moi et celui qui prend en charge l'orphelin serons ainsi au Paradis. Et il montra l'index et le majeur.|générosité
b6011|An-Nu'man ibn Bachir|Dans leur affection et leur compassion, les croyants sont comme un seul corps : si un membre souffre, tout le corps veille et a de la fièvre avec lui.|fraternité
b6014|Aïcha|Gabriel n'a cessé de me recommander le voisin, au point que j'ai cru qu'il allait en faire un héritier.|voisinage
b6018|Abu Hurayra|Celui qui croit en Allah et au Jour dernier, qu'il dise du bien ou qu'il se taise. (extrait)|parole
b6021|Jabir|Tout acte de bien est une aumône.|générosité
b6024|Aïcha|Allah aime la douceur en toute chose. (extrait)|douceur
b6035|Abdullah ibn Amr|Le Prophète ﷺ n'était ni grossier ni vulgaire. Il disait : « Les meilleurs d'entre vous sont ceux qui ont le meilleur caractère. »|comportement
b6056|Hudhayfa|Le colporteur de ragots n'entrera pas au Paradis.|parole
b6065|Anas|Ne vous détestez pas, ne vous enviez pas, ne vous tournez pas le dos. Soyez, serviteurs d'Allah, des frères. (extrait)|fraternité
b6094|Abdullah ibn Mas'ud|La véracité mène à la bonté, et la bonté mène au Paradis. (extrait)|vérité
b6114|Abu Hurayra|L'homme fort n'est pas celui qui terrasse les autres : c'est celui qui se maîtrise quand il est en colère.|colère
b6116|Abu Hurayra|Un homme demanda un conseil au Prophète ﷺ. Il lui dit : « Ne te mets pas en colère. » L'homme répéta sa demande plusieurs fois, et il répondit : « Ne te mets pas en colère. »|colère
b6117|Imran ibn Husayn|La pudeur n'apporte que du bien. (extrait)|pudeur
b6120|Abu Mas'ud|Parmi ce que les gens ont retenu des premières prophéties : « Si tu n'as pas de pudeur, fais ce que tu veux. »|pudeur
b6133|Abu Hurayra|Le croyant ne se fait pas piquer deux fois dans le même trou.|sagesse
b6168|Abdullah ibn Mas'ud|L'homme sera avec ceux qu'il aime.|amitié
b6231|Abu Hurayra|Le plus jeune salue le plus âgé, le passant salue celui qui est assis, et le petit groupe salue le grand.|comportement
b6306|Chaddad ibn Aws|La meilleure demande de pardon commence ainsi : « Ô Allah, Tu es mon Seigneur, il n'y a de divinité que Toi. Tu m'as créé et je suis Ton serviteur. » (extrait)|pardon
b6307|Abu Hurayra|Par Allah, je demande pardon à Allah et je me repens à Lui plus de soixante-dix fois par jour.|pardon
b6340|Abu Hurayra|On exauce l'un de vous tant qu'il ne s'impatiente pas en disant : « J'ai invoqué et je n'ai pas été exaucé. »|invocation
b6405|Abu Hurayra|Celui qui dit cent fois par jour « Gloire et louange à Allah », ses péchés sont effacés, fussent-ils comme l'écume de la mer.|rappel
b6406|Abu Hurayra|Deux paroles légères sur la langue, lourdes dans la balance et aimées du Tout Miséricordieux : « Subhan Allah al-Azim, Subhan Allah wa bi hamdih. »|rappel
b6407|Abu Musa|Celui qui évoque son Seigneur et celui qui ne L'évoque pas sont comme le vivant et le mort.|rappel
b6412|Ibn Abbas|Deux bienfaits dont beaucoup de gens ne profitent pas : la santé et le temps libre.|temps
b6416|Abdullah ibn Omar|Sois dans ce monde comme un étranger ou un passant. (extrait)|ici-bas
b6446|Abu Hurayra|La richesse n'est pas dans l'abondance des biens : la vraie richesse est celle de l'âme.|ici-bas
b6464|Aïcha|Les œuvres les plus aimées d'Allah sont les plus constantes, même si elles sont peu nombreuses. (extrait)|constance
b6490|Abu Hurayra|Quand l'un de vous regarde quelqu'un de mieux loti en biens et en apparence, qu'il regarde aussi celui qui l'est moins que lui.|gratitude
b6502|Abu Hurayra|Allah dit : « Mon serviteur ne cesse de se rapprocher de Moi par les œuvres surérogatoires jusqu'à ce que Je l'aime. » (hadith qudsi, extrait)|foi
b7405|Abu Hurayra|Allah dit : « S'il s'approche de Moi d'un empan, Je M'approche de lui d'une coudée. S'il vient à Moi en marchant, Je viens à lui en courant. » (hadith qudsi, extrait)|miséricorde
m55|Tamim ad-Dari|La religion, c'est la sincérité. (extrait)|sincérité
m91|Abdullah ibn Mas'ud|Allah est Beau et Il aime la beauté. (extrait)|beauté
m223|Abu Malik al-Ach'ari|La purification est la moitié de la foi, et la patience est une lumière. (extrait)|patience
m2564|Abu Hurayra|Allah ne regarde ni vos corps ni vos apparences, mais Il regarde vos cœurs. (extrait)|cœur
m2577|Abu Dharr|Allah dit : « Ô Mes serviteurs, Je Me suis interdit l'injustice et Je l'ai interdite entre vous. Ne soyez donc pas injustes les uns envers les autres. » (hadith qudsi, extrait)|justice
m2588|Abu Hurayra|L'aumône ne diminue en rien la richesse, et Allah n'augmente que la dignité de celui qui pardonne. (extrait)|pardon
m2626|Abu Dharr|Ne méprise aucune bonne action, ne serait-ce que d'accueillir ton frère avec un visage souriant.|comportement
m2664|Abu Hurayra|Recherche avec ardeur ce qui t'est utile, demande l'aide d'Allah et ne baisse pas les bras. (extrait)|effort
m2699|Abu Hurayra|À celui qui emprunte un chemin à la recherche d'un savoir, Allah facilite un chemin vers le Paradis. (extrait)|savoir
m2999|Suhayb|Étonnante est l'affaire du croyant : tout est un bien pour lui. Dans la joie il remercie, dans l'épreuve il patiente, et les deux sont un bien pour lui.|gratitude
m1631|Abu Hurayra|Quand l'homme meurt, ses œuvres s'arrêtent sauf trois : une aumône qui dure, un savoir utile, ou un enfant pieux qui prie pour lui.|savoir
b6|Ibn Abbas|Le Prophète ﷺ était le plus généreux des gens, et il l'était encore plus pendant le Ramadan, quand Gabriel venait le rencontrer. (extrait)|générosité
b8|Abdullah ibn Omar|L'islam est bâti sur cinq piliers : l'attestation de foi, la prière, la zakat, le pèlerinage et le jeûne du Ramadan.|foi
b16|Anas|Trois choses font goûter la douceur de la foi : aimer Allah et Son Messager plus que tout, aimer quelqu'un uniquement pour Allah, et détester revenir à la mécréance comme on détesterait être jeté au feu.|foi
b24|Abdullah ibn Omar|Un homme reprochait à son frère d'être trop pudique. Le Prophète ﷺ lui dit : « Laisse-le, car la pudeur fait partie de la foi. »|pudeur
b38|Abu Hurayra|Celui qui jeûne le Ramadan avec foi et en espérant la récompense, ses péchés passés lui sont pardonnés.|jeûne
b56|Sa'd ibn Abi Waqqas|Tu seras récompensé pour tout ce que tu dépenses en cherchant la Face d'Allah, même pour la bouchée que tu mets dans la bouche de ta femme.|famille
b73|Abdullah ibn Mas'ud|On ne doit envier que deux personnes : celle à qui Allah a donné des biens et qui les dépense pour la vérité, et celle à qui Il a donné la sagesse, qui juge par elle et l'enseigne.|savoir
b220|Abu Hurayra|Un bédouin urina dans la mosquée et les gens s'en prirent à lui. Le Prophète ﷺ dit de le laisser, fit verser un seau d'eau, et ajouta : « Vous avez été envoyés pour faciliter les choses, non pour les rendre difficiles. »|douceur
b450|Othman|Celui qui construit une mosquée en cherchant la Face d'Allah, Allah lui construira son équivalent au Paradis. (extrait)|générosité
b527|Abdullah ibn Mas'ud|« Quelle œuvre Allah aime-t-Il le plus ? — La prière à son heure. — Et ensuite ? — La bonté envers les parents. » (extrait)|famille
b611|Abu Sa'id al-Khudri|Quand vous entendez l'appel à la prière, dites comme dit le muezzin.|prière
b660|Abu Hurayra|Parmi les sept qu'Allah couvrira de Son ombre : un jeune qui a grandi dans l'adoration de son Seigneur, et deux personnes qui s'aiment pour Allah. (extrait)|amitié
b707|Abu Qatada|Je me lève pour prier avec l'intention de prolonger la prière, puis j'entends un enfant pleurer et je l'abrège, pour ne pas mettre sa mère dans la peine.|douceur
b1240|Abu Hurayra|Le musulman a cinq droits sur le musulman : qu'on réponde à son salut, qu'on le visite quand il est malade, qu'on suive son convoi funéraire, qu'on accepte son invitation et qu'on lui réponde quand il éternue.|fraternité
b1303|Anas|À la mort de son fils Ibrahim, le Prophète ﷺ pleura et dit : « L'œil verse des larmes, le cœur est triste, et nous ne disons que ce qui plaît à notre Seigneur. » (extrait)|épreuve
b1410|Abu Hurayra|Qui donne en aumône l'équivalent d'une datte gagnée honnêtement, Allah l'accepte et la fait grandir, comme l'un de vous élève son poulain, jusqu'à ce qu'elle soit comme une montagne. (extrait)|générosité
b1427|Hakim ibn Hizam|La main qui donne est meilleure que celle qui reçoit. Commence par ceux dont tu as la charge. (extrait)|générosité
b1442|Abu Hurayra|Chaque matin, deux anges descendent. L'un dit : « Ô Allah, compense celui qui donne. » (extrait)|générosité
b1521|Abu Hurayra|Celui qui fait le pèlerinage pour Allah, sans relations intimes ni péché, en revient comme le jour où sa mère l'a mis au monde.|pèlerinage
b1903|Abu Hurayra|Celui qui ne délaisse pas le mensonge et les actes qui en découlent, Allah n'a pas besoin qu'il délaisse sa nourriture et sa boisson.|jeûne
b2079|Hakim ibn Hizam|Si le vendeur et l'acheteur disent la vérité et montrent les défauts, leur vente est bénie. S'ils cachent et mentent, sa bénédiction est effacée. (extrait)|travail
b2101|Abu Musa|Le bon et le mauvais compagnon sont comme le vendeur de musc et le forgeron. Du premier, tu achètes du musc ou tu sens son parfum. Le second brûle ton vêtement ou te laisse une mauvaise odeur.|amitié
b2262|Abu Hurayra|« Allah n'a envoyé aucun prophète qui n'ait gardé des moutons. — Et toi aussi ? — Oui, je les gardais pour les gens de La Mecque contre quelques qirats. »|travail
b2387|Abu Hurayra|Celui qui emprunte l'argent des gens avec l'intention de le rendre, Allah l'aidera à le rendre. (extrait)|travail
b2568|Abu Hurayra|Si on m'invitait pour un pied de mouton, j'accepterais. Et si on m'en offrait un, je l'accepterais aussi.|humilité
b2585|Aïcha|Le Prophète ﷺ acceptait les cadeaux et offrait quelque chose en retour.|générosité
b2620|Asma bint Abi Bakr|Ma mère, polythéiste, vint me voir. Je demandai au Prophète ﷺ si je devais garder le lien avec elle. Il répondit : « Oui, garde le lien avec ta mère. »|famille
b2692|Oum Kulthum bint Uqba|N'est pas un menteur celui qui réconcilie les gens en rapportant du bien ou en disant du bien.|fraternité
b2896|Mus'ab ibn Sa'd|Est-ce par autre chose que vos faibles que vous recevez la victoire et la subsistance ?|humilité
b3004|Abdullah ibn Amr|Un homme demanda à partir au combat. « Tes parents sont-ils vivants ? — Oui. — Alors c'est auprès d'eux que tu dois fournir ton effort. »|famille
b3336|Aïcha|Les âmes sont comme des troupes rassemblées : celles qui se reconnaissent s'accordent, celles qui s'ignorent s'opposent.|amitié
b3443|Abu Hurayra|Je suis le plus proche des hommes de Jésus fils de Marie. Les prophètes sont frères d'un même père : leurs mères diffèrent, mais leur religion est une. (extrait)|foi
b3470|Abu Sa'id al-Khudri|Un homme avait tué quatre-vingt-dix-neuf personnes et cherchait à se repentir. Il mourut en route vers la ville où il voulait changer de vie, plus proche d'elle d'un empan, et il fut pardonné. (résumé)|pardon
b3477|Abdullah ibn Mas'ud|Un prophète frappé par son peuple essuyait le sang de son visage en disant : « Ô Allah, pardonne à mon peuple, car ils ne savent pas. »|pardon
b5020|Abu Musa|Le croyant qui récite le Coran est comme le cédrat : son goût est bon et son parfum aussi. Celui qui ne le récite pas est comme la datte : son goût est bon, mais elle n'a pas de parfum. (extrait)|savoir
b5031|Abdullah ibn Omar|Celui qui a mémorisé le Coran est comme le propriétaire de chameaux attachés : s'il veille sur eux, il les garde ; s'il les lâche, ils s'en vont.|constance
b5199|Abdullah ibn Amr|Ton corps a un droit sur toi, tes yeux ont un droit sur toi, et ton épouse a un droit sur toi. (dit à un homme qui jeûnait et priait sans arrêt, extrait)|équilibre
b5353|Abu Hurayra|Celui qui s'occupe de la veuve et du pauvre est comme celui qui lutte dans le sentier d'Allah, ou comme celui qui prie la nuit et jeûne le jour.|générosité
b5373|Abu Musa|Nourrissez celui qui a faim, visitez le malade et libérez le captif.|générosité
b5991|Abdullah ibn Amr|Celui qui entretient les liens de parenté n'est pas celui qui rend la pareille : c'est celui qui les renoue quand on les a rompus avec lui.|famille
b6010|Abu Hurayra|Un bédouin pria : « Ô Allah, fais miséricorde à moi et à Muhammad, et à personne d'autre. » Le Prophète ﷺ lui dit : « Tu as rétréci quelque chose de vaste. »|miséricorde
b6019|Abu Chourayh|Celui qui croit en Allah et au Jour dernier, qu'il honore son voisin. Celui qui croit en Allah et au Jour dernier, qu'il honore son invité. (extrait)|voisinage
b6023|Adi ibn Hatim|Protégez-vous du Feu, ne serait-ce qu'avec une moitié de datte. Et celui qui n'en trouve pas, avec une bonne parole. (extrait)|parole
b6069|Abu Hurayra|Toute ma communauté sera pardonnée, sauf ceux qui étalent leurs péchés : Allah avait couvert sa faute la nuit, et au matin il va lui-même la raconter. (extrait)|pudeur
b6077|Abu Ayyub|Il n'est pas permis de fuir son frère plus de trois nuits, chacun se détournant de l'autre. Le meilleur des deux est celui qui salue le premier.|fraternité
b6138|Abu Hurayra|Celui qui croit en Allah et au Jour dernier, qu'il entretienne ses liens de parenté. (extrait)|famille
b6226|Abu Hurayra|Allah aime l'éternuement et n'aime pas le bâillement. Si l'un de vous éternue et loue Allah, celui qui l'entend doit lui répondre. (extrait)|comportement
b6309|Anas|Allah se réjouit plus du repentir de Son serviteur que l'un de vous qui retrouve son chameau après l'avoir perdu dans le désert.|pardon
b6312|Hudhayfa|En allant dormir, le Prophète ﷺ disait : « En Ton nom je meurs et je vis. » Au réveil : « Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c'est vers Lui la résurrection. »|rappel
b6369|Anas|Ô Allah, je cherche protection auprès de Toi contre l'inquiétude et la tristesse, l'incapacité et la paresse, la lâcheté et l'avarice, le poids des dettes et la domination des hommes.|invocation
b6389|Anas|L'invocation la plus fréquente du Prophète ﷺ était : « Ô Allah, accorde-nous un bien ici-bas, un bien dans l'au-delà, et protège-nous du châtiment du Feu. »|invocation
b6420|Abu Hurayra|Le cœur du vieil homme reste jeune pour deux choses : l'amour de ce monde et les longs espoirs.|ici-bas
b6436|Ibn Abbas|Si le fils d'Adam possédait deux vallées de biens, il en chercherait une troisième. Seule la terre remplira son ventre. Et Allah accepte le repentir de celui qui se repent.|ici-bas
b6442|Abdullah ibn Mas'ud|Ta richesse, c'est ce que tu as envoyé devant toi. Ce que tu laisses est la richesse de ton héritier. (extrait)|générosité
b6474|Sahl ibn Sa'd|Celui qui me garantit ce qui est entre ses mâchoires et ce qui est entre ses jambes, je lui garantis le Paradis.|parole
b6478|Abu Hurayra|Le serviteur dit parfois, sans y prêter attention, une parole qui plaît à Allah, et Allah l'élève par elle en degrés. (extrait)|parole
b6487|Abu Hurayra|Le Feu est voilé par les passions, et le Paradis est voilé par ce qui est pénible.|effort
b6488|Abdullah ibn Mas'ud|Le Paradis est plus proche de chacun de vous que le lacet de sa sandale, et le Feu aussi.|effort
b6491|Ibn Abbas|Celui qui a voulu faire une bonne action sans l'accomplir, Allah l'inscrit auprès de Lui comme une bonne action complète. (hadith qudsi, extrait)|intention
b6514|Anas|Trois choses suivent le mort : sa famille, ses biens et ses œuvres. Deux repartent et une reste. Sa famille et ses biens repartent, ses œuvres restent.|ici-bas
b7288|Abu Hurayra|Si je vous interdis une chose, évitez-la. Et si je vous ordonne une chose, faites-en ce que vous pouvez. (extrait)|équilibre
b7376|Jarir ibn Abdullah|Allah ne fait pas miséricorde à celui qui ne fait pas miséricorde aux gens.|miséricorde
b7422|Abu Hurayra|Quand Allah eut achevé la création, Il écrivit auprès de Lui, au-dessus de Son Trône : « Ma miséricorde a devancé Ma colère. »|miséricorde
b7505|Abu Hurayra|Allah dit : « Je suis tel que Mon serviteur pense que Je suis. » (hadith qudsi, extrait)|espoir`;

/* Les 99 noms : arabe|translittération|sens */
const NOMS = `
الرَّحْمَن|Ar-Rahman|Le Tout Miséricordieux
الرَّحِيم|Ar-Rahim|Le Très Miséricordieux
المَلِك|Al-Malik|Le Souverain
القُدُّوس|Al-Quddus|Le Pur
السَّلَام|As-Salam|La Paix
المُؤْمِن|Al-Mu'min|Celui qui donne la sécurité
المُهَيْمِن|Al-Muhaymin|Le Vigilant
العَزِيز|Al-Aziz|Le Tout-Puissant
الجَبَّار|Al-Jabbar|Celui qui domine et répare
المُتَكَبِّر|Al-Mutakabbir|Le Majestueux
الخَالِق|Al-Khaliq|Le Créateur
البَارِئ|Al-Bari|Celui qui donne un commencement à toute chose
المُصَوِّر|Al-Musawwir|Celui qui façonne
الغَفَّار|Al-Ghaffar|Le Grand Pardonneur
القَهَّار|Al-Qahhar|Le Dominateur suprême
الوَهَّاب|Al-Wahhab|Le Donateur
الرَّزَّاق|Ar-Razzaq|Le Pourvoyeur
الفَتَّاح|Al-Fattah|Celui qui ouvre
العَلِيم|Al-Alim|L'Omniscient
القَابِض|Al-Qabid|Celui qui retient
البَاسِط|Al-Basit|Celui qui étend Ses dons
الخَافِض|Al-Khafid|Celui qui abaisse
الرَّافِع|Ar-Rafi|Celui qui élève
المُعِزّ|Al-Mu'izz|Celui qui donne la puissance
المُذِلّ|Al-Mudhill|Celui qui humilie
السَّمِيع|As-Sami|L'Audient
البَصِير|Al-Basir|Le Clairvoyant
الحَكَم|Al-Hakam|Le Juge
العَدْل|Al-Adl|Le Juste
اللَّطِيف|Al-Latif|Le Subtil, le Bienveillant
الخَبِير|Al-Khabir|Le Parfaitement Informé
الحَلِيم|Al-Halim|Le Longanime
العَظِيم|Al-Azim|L'Immense
الغَفُور|Al-Ghafur|Le Pardonneur
الشَّكُور|Ash-Shakur|Le Très Reconnaissant
العَلِيّ|Al-Ali|Le Très-Haut
الكَبِير|Al-Kabir|Le Très Grand
الحَفِيظ|Al-Hafiz|Le Gardien
المُقِيت|Al-Muqit|Celui qui nourrit
الحَسِيب|Al-Hasib|Celui qui tient compte de tout
الجَلِيل|Al-Jalil|Le Glorieux
الكَرِيم|Al-Karim|Le Généreux
الرَّقِيب|Ar-Raqib|L'Observateur
المُجِيب|Al-Mujib|Celui qui exauce
الوَاسِع|Al-Wasi|Le Vaste
الحَكِيم|Al-Hakim|Le Sage
الوَدُود|Al-Wadud|Le Bien-Aimant
المَجِيد|Al-Majid|Le Très Glorieux
البَاعِث|Al-Ba'ith|Celui qui ressuscite
الشَّهِيد|Ash-Shahid|Le Témoin
الحَقّ|Al-Haqq|La Vérité
الوَكِيل|Al-Wakil|Le Garant
القَوِيّ|Al-Qawiyy|Le Fort
المَتِين|Al-Matin|L'Inébranlable
الوَلِيّ|Al-Waliyy|Le Protecteur
الحَمِيد|Al-Hamid|Le Digne de louange
المُحْصِي|Al-Muhsi|Celui qui dénombre tout
المُبْدِئ|Al-Mubdi|Celui qui crée la première fois
المُعِيد|Al-Mu'id|Celui qui redonne la vie
المُحْيِي|Al-Muhyi|Celui qui fait vivre
المُمِيت|Al-Mumit|Celui qui fait mourir
الحَيّ|Al-Hayy|Le Vivant
القَيُّوم|Al-Qayyum|Celui qui subsiste par Lui-même
الوَاجِد|Al-Wajid|Celui qui ne manque de rien
المَاجِد|Al-Mājid|L'Illustre
الوَاحِد|Al-Wahid|L'Unique
الأَحَد|Al-Ahad|L'Un, le Seul
الصَّمَد|As-Samad|Celui dont tous dépendent
القَادِر|Al-Qadir|Le Capable de tout
المُقْتَدِر|Al-Muqtadir|Le Détenteur de tout pouvoir
المُقَدِّم|Al-Muqaddim|Celui qui avance
المُؤَخِّر|Al-Mu'akhkhir|Celui qui retarde
الأَوَّل|Al-Awwal|Le Premier
الآخِر|Al-Akhir|Le Dernier
الظَّاهِر|Az-Zahir|L'Apparent
البَاطِن|Al-Batin|Le Caché
الوَالِي|Al-Wali|Le Maître de tout
المُتَعَالِي|Al-Muta'ali|Le Sublime
البَرّ|Al-Barr|Le Bienfaisant
التَّوَّاب|At-Tawwab|Celui qui accepte le repentir
المُنْتَقِم|Al-Muntaqim|Celui qui punit justement
العَفُوّ|Al-Afuww|Celui qui efface les fautes
الرَّؤُوف|Ar-Ra'uf|Le Compatissant
مَالِك المُلْك|Malik al-Mulk|Le Maître de la royauté
ذُو الجَلَالِ وَالإِكْرَام|Dhu al-Jalali wa al-Ikram|Le Détenteur de la majesté et de la générosité
المُقْسِط|Al-Muqsit|L'Équitable
الجَامِع|Al-Jami|Celui qui rassemble
الغَنِيّ|Al-Ghaniyy|Celui qui se suffit à Lui-même
المُغْنِي|Al-Mughni|Celui qui enrichit
المَانِع|Al-Mani|Celui qui empêche
الضَّارّ|Ad-Darr|Celui qui peut nuire
النَّافِع|An-Nafi|Celui qui fait profiter
النُّور|An-Nur|La Lumière
الهَادِي|Al-Hadi|Le Guide
البَدِيع|Al-Badi|L'Inventeur sans modèle
البَاقِي|Al-Baqi|L'Éternel
الوَارِث|Al-Warith|L'Héritier de tout
الرَّشِيد|Ar-Rashid|Celui qui mène à la droiture
الصَّبُور|As-Sabur|Le Très Patient`;
