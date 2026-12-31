# -*- coding: utf-8 -*-
"""All texts of hrosso.com in English and Czech; the Slovak ones are in content_sk.py. {n…} are filled in by build_site.py from the data, so they stay right when the tree grows."""

# (graph key of the person, year the plate stands at, title EN, text EN, title CS, text CS)
STORIES = [
("MU_FRANTISEK_1914", 1920, "The boy who got well",
 "In February 1920 the Mutinský family in Lysá nad Labem lost two children in four days: Zdenka, aged one, to pneumonia, and Karel, aged three, to the Spanish flu. Their brother František was five. He lived, and he is our ancestor.",
 "Chlapec, který se uzdravil",
 "V únoru 1920 přišla rodina Mutinských v Lysé nad Labem během čtyř dnů o dvě děti: roční Zdenka zemřela na zápal plic a tříletý Karel na španělskou chřipku. Jejich bratrovi Františkovi bylo pět. Přežil a je to náš předek."),
("AR-4", 1881, "The double wedding",
 "On 7 November 1881 two cousins from one house married a sister and brother from another. Emericus Hroššo took Magdaléna Grman, and Emericus’s cousin Zuzana took Magdaléna’s brother Jozef. The two entries follow each other in the register, with the same two witnesses.",
 "Dvojitá svatba",
 "7. listopadu 1881 si bratranec a sestřenice z jednoho domu vzali sestru a bratra z druhého. Emericus Hroššo si vzal Magdalénu Grmanovou a jeho sestřenice Zuzana si vzala Magdalénina bratra Jozefa. Oba zápisy jdou v matrice hned po sobě a mají stejné dva svědky."),
("AR-2", 1869, "One house, three households",
 "The census of 1869 found three Hroššo households in one farmhouse in Kuzmice: Josef with seven children and a servant, Ján with three sons, and Michal with his young wife, while his brother was away in the army. That makes nearly twenty people.",
 "Jeden dům, tři domácnosti",
 "Sčítání lidu v roce 1869 našlo v jednom statku v Kuzmicích tři domácnosti Hroššů: Josefa se sedmi dětmi a čeledínem, Jána se třemi syny a Michala s mladou ženou, zatímco jeho bratr byl na vojně. Dohromady skoro dvacet lidí."),
("LK_JAN_SPICAR", 1848, "Two soldiers, one wedding day",
 "František and Jan Špicar had both been soldiers. On 20 February 1848, aged 39 and 33, they were married in the same parish on the same day. Jan’s daughter Anna was already seven, and only now was her father’s name written beside her baptism.",
 "Dva vojáci, jeden svatební den",
 "František a Jan Špicarovi byli oba vojáci. 20. února 1848, ve 39 a 33 letech, se oba oženili ve stejné farnosti a ve stejný den. Janově dceři Anně bylo už sedm let a teprve teď k jejímu křtu připsali jméno otce."),
("FS_JOSEF_MASOPUST", 1828, "Carnival marries Carnival",
 "In Czech, masopust means carnival. In 1828 at Kraselov, Josef Masopust married Anna Masopustová. She was 18 or 19, he was 18, so both fathers had to give their consent, and each signed with three crosses.",
 "Masopust si bere Masopustovou",
 "V roce 1828 se v Kraselově oženil Josef Masopust s Annou Masopustovou. Jemu bylo osmnáct, jí osmnáct nebo devatenáct, a tak museli dát svolení oba otcové. Oba se podepsali třemi křížky."),
("FS_JAN_SVAGR", 1827, "The orphan’s money",
 "Jan Švagr’s father died before Jan was grown up, and the office kept the boy’s inheritance. In July 1828 Jan asked the priest for his baptism certificate so that he could collect it. The priest wrote the reason beside the baptism, where it can still be read.",
 "Sirotčí peníze",
 "Janu Švagrovi zemřel otec dřív, než Jan dospěl, a dědictví mu schovával úřad. V červenci 1828 si Jan řekl faráři o křestní list, aby si peníze mohl vyzvednout. Farář důvod připsal ke křtu a dá se tam přečíst dodnes."),
("RB_ANNA_VOHLA", 1820, "Seventeen and one day",
 "Anna Vohla was born in the village of Třebouň, and the priest left the space for her father empty. When she was nine, her mother died. On 27 November 1813 she turned ten, and on that day her grandmother died too. On 28 November 1820 she married Joseph Scharf. She had turned seventeen the day before.",
 "Sedmnáct let a jeden den",
 "Anna Vohla se narodila ve vsi Třebouň a farář nechal místo pro jméno otce prázdné. V devíti letech jí zemřela matka. 27. listopadu 1813 jí bylo deset a ten den zemřela i babička. 28. listopadu 1820 se vdala za Josepha Scharfa. Den předtím jí bylo sedmnáct."),
("AR-1", 1802, "The great migration",
 "Until 1801 the Hroššos lived in Kolárovice, a village in the hills near Bytča. By 1804 they were in Kuzmice, some 90 km to the south in a straight line. No record tells of the move or of the reason. The family remembered the old village for two hundred years and forgot only the date.",
 "Velké stěhování národů",
 "Do roku 1801 žili Hroššovi v Kolárovicích, horské vsi u Bytče. V roce 1804 už byli v Kuzmicích, vzdušnou čarou asi o 90 km jižněji. O stěhování ani o jeho důvodu žádný zápis není. Rodina si starou ves pamatovala dvě stě let a zapomněla jen datum."),
("FG_KATERINA_GILKOVA", 1790, "The widow who kept the farm",
 "Pavel Gilek of Výheň died of consumption in May 1790. His widow Kateřina was forty and had children at home. When she married again in October, the register called her a farmer, and her new husband moved to her farm. A year later her daughter Marie married the neighbour’s son Florián. We come from them.",
 "Vdova, která si nechala statek",
 "Pavel Gilek z Výhně zemřel v květnu 1790 na souchotiny. Jeho vdově Kateřině bylo čtyřicet a měla doma děti. Když se v říjnu znovu vdávala, matrika ji zapsala jako selku a nový muž se přistěhoval na její statek. O rok později se její dcera Marie vdala za sousedova syna Floriána. Z nich pocházíme."),
("RB_JAN_PAVEL_1730", 1786, "The painter from the other branch",
 "Jan Pavel Rabas of the Mozolín mill had, among other children, the sons Jan and Antonín. Antonín is our ancestor. For Jan his father got the Podhrázský mill near Mladotice in 1786. Jan’s grandson Josef became the miller at Krušovice, and there, in 1885, his son Václav Rabas was born. He became a painter and painted mostly the country around Krušovice and Rakovník. He and our Anna Rabasová, born in 1902, had the same great-great-grandfather.",
 "Malíř z vedlejší větve",
 "Jan Pavel Rabas z mlýna Mozolín měl mimo jiné syny Jana a Antonína. Antonín je náš předek. Pro Jana získal otec v roce 1786 Podhrázský mlýn u Mladotic. Janův vnuk Josef se stal mlynářem v Krušovicích a tam se mu v roce 1885 narodil syn Václav Rabas, pozdější malíř, který maloval hlavně krajinu kolem Krušovic a Rakovníka. S naší Annou Rabasovou, narozenou v roce 1902, měl společného prapradědečka."),
("KC_JAN_PESIK_SR", 1782, "Protestants, by permission",
 "The Pešík and Němeček families belonged to the Reformed church, and so did the men of the Ježek family. In Bohemia that was forbidden until 1781, when Emperor Joseph II allowed it. There were no Czech pastors left, so the ones who married and baptised our family came from Hungary.",
 "Evangelíci s povolením",
 "Pešíkovi a Němečkovi patřili k reformované církvi a u Ježků k ní patřili muži. To bylo v Čechách zakázané až do roku 1781, kdy ji povolil císař Josef II. Čeští faráři už žádní nebyli, a tak naši rodinu oddávali a křtili kazatelé z Uher."),
("KC_VACLAV_ZANTOVSKY", 1774, "The headman’s house",
 "In 1772, after two years of famine, the house of the village headman at Jizerní Vtelno lost four people between March and June: two small children, their grandmother, and Jan Žantovský the headman himself, aged 73 according to the register. A year later a boy was born there. He was named Václav, like his dead brother, and he is our ancestor.",
 "Rychtářův dům",
 "V roce 1772, po dvou letech hladu, zemřeli v domě rychtáře v Jizerním Vtelně od března do června čtyři lidé: dvě malé děti, jejich babička a sám rychtář Jan Žantovský, kterému bylo podle matriky 73. Za rok se tam narodil chlapec. Dostal jméno Václav po mrtvém bratrovi a je to náš předek."),
("LS_JIRI_VINKLAR", 1772, "Thirty days after the burial",
 "About fifty people died in the parish of Libštát in a usual year. In 1772, the year of hunger, the priest counted 562. In one week of July the farmer Jiří Vinklář buried his wife Alžběta, a boy of thirteen from his house and his own little son. Thirty days after his wife’s burial he married Anna Křížová, who was seventeen. Their first daughter is our ancestor.",
 "Třicet dní po pohřbu",
 "Ve farnosti Libštát umíralo v běžném roce kolem padesáti lidí. V roce 1772, v době hladu, jich farář napočítal 562. V červenci pohřbil sedlák Jiří Vinklář během jednoho týdne ženu Alžbětu, třináctiletého chlapce ze svého domu a malého syna. Třicet dní po pohřbu ženy se oženil s Annou Křížovou, které bylo sedmnáct. Jejich první dcera je naše předkyně."),
("SB_MATEJ_VIBLINGER_1737", 1760, "An excellent smith",
 "Matěj Viblinger was baptised in 1737, a smith’s son. Years later a priest came back to the entry and added that the boy had become an excellent farrier. He also sold beer.",
 "Výborný kovář",
 "Matěj Viblinger byl pokřtěn v roce 1737 jako syn kováře. Po letech se farář k zápisu vrátil a připsal, že se z chlapce stal výborný podkovář. Také prodával pivo."),
("MH238", 1745, "The claimant",
 "Stephanus Hrušo was buried at Vidrná in April 1757, aged 55. He may be the next man in the line of the name, but nothing proves it yet. That is what a dashed root means on this page: probable or possible, not proven.",
 "Uchazeč o trůn",
 "Štefana Hruša pohřbili ve Vydrné v dubnu 1757, když mu bylo 55. Možná je dalším mužem v linii jména, ale zatím to nic nedokazuje. Přesně to tady znamená čárkovaný kořen: pravděpodobné nebo možné, ale nedokázané."),
("RB_ROZINA_HLUSIKOVA", 1728, "Rozina gives away the mill",
 "On 3 May 1728 Rozina Rabasová told the officials at Plasy that she was too old to run the Burnt Mill any longer. She gave it to her youngest son Adam, with two oxen, three cows, two calves and two pigs. For herself she wanted no money. The clerk wrote that Adam must do her every kindness and give her food and clothes. She lived three more years.",
 "Rozina předává mlýn",
 "3. května 1728 řekla Rozina Rabasová úředníkům v Plasích, že je už moc stará na to, aby vedla Spálený mlýn. Dala ho nejmladšímu synovi Adamovi a s ním dva voly, tři krávy, dvě telata a dvě prasata. Pro sebe nechtěla žádné peníze. Písař zapsal, že jí má Adam prokazovat všechno dobré a dávat jí jídlo a šaty. Žila ještě tři roky."),
("RB_MAGDALENA_KONDELOVA", 1722, "The builder in the family",
 "The miller’s wife Magdalena had a brother who built a monastery. Matěj Ondřej Kondel, also called Kučera after the family farm, was a farmer’s son from Kaznějov. In 1718 the priest calls him master of the masons, and eight years later architect. He built for the monastery at Plasy for many years.",
 "Stavitel v rodině",
 "Mlynářka Magdalena měla bratra, který stavěl klášter. Matěj Ondřej Kondel, po rodinném gruntu zvaný také Kučera, byl sedlákův syn z Kaznějova. V roce 1718 ho farář nazývá zednickým mistrem a o osm let později architektem. Pro klášter v Plasích stavěl mnoho let."),
("RB_JAKUB_VODRAZKA", 1718, "The list of everybody",
 "In 1718 the lord of Manětín had every single person in his villages written down, even the babies. The clerks also noted where everybody was: which men had been taken to be soldiers, who went begging and who had run away. In the mill at Spankov they found Jakub Vodrážka, aged three. He is our ancestor.",
 "Soupis všech lidí",
 "V roce 1718 dal pán na Manětíně sepsat úplně každého člověka ve svých vesnicích, i nemluvňata. Písaři zapisovali také, kde kdo je: koho vzali na vojnu, kdo chodí žebrat a kdo utekl. Ve mlýně ve Spankově našli tříletého Jakuba Vodrážku. Je to náš předek."),
("RB_JAN_1675", 1706, "Twins called Adam and Eva",
 "In June 1710 twins were born at the Pobuda mill, a boy and a girl. The miller Jan and his wife Judita had them baptised Adam and Eva.",
 "Dvojčata Adam a Eva",
 "V červnu 1710 se v Pobudově mlýně narodila dvojčata, chlapec a holčička. Mlynář Jan a jeho žena Judita je dali pokřtít Adam a Eva."),
("KD_JIRIK_JARES", 1688, "A wedding on leap day",
 "Jiřík Jareš and Magdalena Baštářová of Semice were married on 29 February 1688. Two weeks earlier another couple from the same village had married, Jakub Kašička and Dorota Čepičková. Both brides were eighteen. In 1716 a son of the first couple married a daughter of the second.",
 "Svatba 29. února",
 "Jiřík Jareš a Magdalena Baštářová ze Semic měli svatbu 29. února 1688. O dva týdny dřív se vzal jiný pár ze stejné vsi, Jakub Kašička a Dorota Čepičková. Oběma nevěstám bylo osmnáct. V roce 1716 se syn prvního páru oženil s dcerou druhého."),
("RB_JAKUB_1634", 1672, "One man, three names",
 "At his wedding in 1671 he is Jakub Rabas. At a baptism in 1673 he is Feyffar. In 1675 he is just “the miller of the Burnt Mill”, and at his burial in 1714 he is Rabbas. People were often called after the mill or farm they lived on.",
 "Jeden muž, tři jména",
 "Na svatbě v roce 1671 je to Jakub Rabas. Při křtu v roce 1673 Feyffar. V roce 1675 jen „mlynář ze Spáleného mlýna“ a na pohřbu v roce 1714 Rabbas. Lidem se často říkalo podle mlýna nebo statku, kde žili."),
("RB_VAVRINEC_KABAT", 1660, "A place at the table",
 "When the Kabát brothers of Horní Bříza divided their farm in 1676, they gave a share to their disabled brother Barta and one to their blind niece Kateřina. Their mother Eva was to keep a cow and a calf and eat at the same table for as long as she lived.",
 "Místo u stolu",
 "Když si bratři Kabátové z Horní Břízy v roce 1676 dělili statek, dali podíl i postiženému bratru Bartovi a slepé neteři Kateřině. Jejich matka Eva si měla nechat krávu a tele a do smrti jíst s nimi u stolu."),
("MR_JAKUB_RUZICKA", 1655, "The headman of Malinová",
 "Jakub Růžička was headman of the village of Malinová in 1657. The big church book at Rakovník has the baptisms of seven of his children. Another child, Anna, is our ancestor, and her baptism has not been found.",
 "Rychtář z Malinové",
 "Jakub Růžička byl v roce 1657 rychtářem ve vsi Malinová. Ve velké matrice v Rakovníku jsou křty sedmi jeho dětí. Další dítě, Anna, je naše předkyně a její křest se zatím nenašel."),
("RB_MATOUS_1609", 1634, "The abbey’s miller",
 "Around 1650 Matouš Pfeyfar was a miller at Plasy, most likely in the mill of the monastery itself. The list of 1651 names him right beside the abbot’s own people: the cooks, the bakers, the organist and the brewer.",
 "Klášterní mlynář",
 "Kolem roku 1650 byl Matouš Pfeyfar mlynářem v Plasích, nejspíš přímo v klášterním mlýně. Soupis z roku 1651 ho uvádí hned vedle opatových lidí: kuchařů, pekařů, varhaníka a sládka."),
("RW_STEPAN_KRISTAL", 1642, "Markéta and the soldiers",
 "During the Thirty Years’ War Markéta Křístalová of Obora left home. When her brothers divided the farm in 1642, the clerk wrote that she had gone among the soldiers of her own will and so lost her share. Nothing more is known about her. Her brother Štěpán stayed on the farm, and we probably come from him.",
 "Markéta a vojáci",
 "Za třicetileté války odešla Markéta Křístalová z Obory z domova. Když si bratři v roce 1642 dělili statek, písař zapsal, že šla mezi vojáky z vlastní vůle, a tak o svůj podíl přišla. Víc o ní nevíme. Její bratr Štěpán na statku zůstal a my jsme nejspíš jeho potomci."),
("RB_HAVEL", 1600, "Three brothers and one mill",
 "In 1610 three brothers came to terms about the mill they had inherited. Havel kept it and paid out his mother and his brothers, 45 kop of groschen each, ten kop a year in all. The land book records the payments until 1623. Their widowed mother had married a man called Řehoř Rabas, and his name stayed with the mill and then with the family.",
 "Tři bratři a jeden mlýn",
 "V roce 1610 se tři bratři dohodli o mlýně, který zdědili. Havel si ho nechal a matce a bratrům vyplácel po 45 kopách grošů, dohromady deset kop ročně. Pozemková kniha zapisuje splátky až do roku 1623. Jejich ovdovělá matka si vzala Řehoře Rabase a jeho jméno zůstalo mlýnu a potom i rodině."),
("RB_VAVRINEC", 1552, "The deepest roots",
 "Three men stand at the bottom. Brykcí Brejcha had his farm at Lomnička before 1564. Jíra Matějovec is written down at Horní Bříza in 1571. Vávra Pfeyfar built the Lower mill at Buček, probably in 1587. They were all born before 1560 or so. The last links to them are probable, not proven, and we don’t know who their parents were.",
 "Nejhlubší kořeny",
 "Úplně dole stojí tři muži. Brykcí Brejcha měl statek v Lomničce už před rokem 1564. Jíra Matějovec je zapsaný v Horní Bříze v roce 1571. Vávra Pfeyfar postavil Dolní mlýn u Bučku, nejspíš v roce 1587. Všichni se narodili nejspíš před rokem 1560. Poslední vazby k nim jsou pravděpodobné, ne dokázané, a kdo byli jejich rodiče, nevíme."),
]

TRADES = {  # key: (EN one, EN many, CS one, CS 2-4, CS many)
"farmer": ("farmer","farmers","sedlák","sedláci","sedláků"), "labourer": ("day labourer or lodger","day labourers and lodgers","nádeník","nádeníci a podruzi","nádeníků a podruhů"), "cottager": ("cottager","cottagers","chalupník","chalupníci","chalupníků"),
"miller": ("miller","millers","mlynář","mlynáři","mlynářů"), "mason": ("mason","masons","zedník","zedníci","zedníků"), "smith": ("smith","smiths","kovář","kováři","kovářů"), "headman": ("village headman","village headmen","rychtář","rychtáři","rychtářů"),
"burgher": ("burgher","burghers","měšťan","měšťané","měšťanů"), "cooper": ("cooper","coopers","bednář","bednáři","bednářů"), "steward": ("farm steward or foreman","farm stewards and foremen","šafář","šafáři","šafářů"), "shepherd": ("shepherd","shepherds","ovčák","ovčáci","ovčáků"),
"carpenter": ("carpenter","carpenters","tesař","tesaři","tesařů"), "baker": ("baker","bakers","pekař","pekaři","pekařů"), "weaver": ("weaver","weavers","tkadlec","tkalci","tkalců"), "innkeeper": ("innkeeper","innkeepers","hospodský","hospodští","hospodských"),
"railwayman": ("railwayman","railwaymen","železničář","železničáři","železničářů"), "gardener": ("gardener","gardeners","zahradník","zahradníci","zahradníků"), "brickmaker": ("brickmaker","brickmakers","cihlář","cihláři","cihlářů"),
"soldier": ("soldier","soldiers","voják","vojáci","vojáků"), "tailor": ("tailor","tailors","krejčí","krejčí","krejčích"), "wheelwright": ("wheelwright","wheelwrights","kolář","koláři","kolářů"), "shoemaker": ("shoemaker","shoemakers","švec","ševci","ševců"),
"tinsmith": ("tinsmith","tinsmiths","klempíř","klempíři","klempířů"), "butcher": ("butcher","butchers","řezník","řezníci","řezníků"), "forester": ("forester","foresters","hajný","hajní","hajných"),
"schoolmaster": ("schoolmaster","schoolmasters","kantor","kantoři","kantorů"), "glazier": ("glazier or glass worker","glaziers and glass workers","sklenář","sklenáři","sklenářů"),
"fitter": ("machine fitter","machine fitters","strojník","strojníci","strojníků"),
}

# heads of the house, latest first: (name EN, name CS, years, text EN, text CS)
HEADS = [
("Emericus II", "Emericus II.", "1890–1943", "Born at Kuzmice. Married Emília Bednáriková.", "Narozen v Kuzmicích. Oženil se s Emílií Bednárikovou."),
("Emericus I, the Groom", "Emericus I., Ženich", "1857–1920", "Married Magdaléna Grman on the same day, in the same church, as his cousin married her brother.", "Vzal si Magdalénu Grmanovou ve stejný den a ve stejném kostele, kdy se jeho sestřenice vdala za jejího bratra."),
("Joannes II, the Father", "Joannes II., Otec", "born 1833", "Married Maria Adamkovics in 1853. They had fourteen children. Four of them grew up.", "V roce 1853 si vzal Marii Adamkovičovou. Měli čtrnáct dětí. Dospěly čtyři z nich."),
("Joannes I, the Settler", "Joannes I., Osadník", "1785–1847", "Probably the Joannes baptised at Bytča in March 1785. He came to Kuzmice as a teenager and died there a farmer.", "Nejspíš ten Joannes, kterého pokřtili v Bytči v březnu 1785. Do Kuzmic přišel jako dospívající kluk a zemřel tam jako sedlák."),
("Nicolaus I, the Founder", "Nicolaus I., Zakladatel", "first seen 1780", "Appears at Kolárovice with his wife Dorothea on 23 August 1780, at a baptism, and is gone after 1801. We don’t know where he was born.", "Objevuje se v Kolárovicích s ženou Dorotheou 23. srpna 1780 při křtu a po roce 1801 zmizí. Kde se narodil, nevíme."),
]
HEADS_YEARS_CS = {"born 1833": "narozen 1833", "first seen 1780": "poprvé 1780"}

NAMES = [  # year, spelling, place EN, place CS
("1715", "Hruſofski", "tax list, Lazy", "daňový soupis, Lazy"), ("1728", "Hrušovský", "wedding, Lazy", "svatba, Lazy"), ("1757", "Hrušo", "burial, Vidrná", "pohřeb, Vydrná"),
("1785", "Hroßo", "baptism, Bytča", "křest, Bytča"), ("1833", "Hrosso", "baptism, Jacovce", "křest, Jacovce"), ("1920", "Hroššo", "birth of Július, and all of us since", "narození Júlia a my všichni po něm")]

SONG = ("Mám ja hrušku a nič na nej,", "mám frajerku, čo mám po nej?", "Ja ju ľúbim, ona mňa nie,", "aké je to milovanie, aká je to láska?")  # Slovak on both pages; T[...]["song"] is the translation

T = {
"en": dict(
 lang="en", own_name="English", title="Hroššo: an ordinary family, or a dynasty?",
 desc="A pear tree with {n} ancestors for roots: farmers, millers, smiths and headmen from Slovakia and Bohemia, back to the 16th century.",
 nav=[("roots","Roots"),("house","The house"),("name","The name"),("realm","The realm")], nav_tree="Explore the tree", nav_names="All names", skip="Skip to the content", home="Home",
 lead="An ordinary family, or a dynasty?",
 intro="The family tree of the Hroššos and of the families they come from. It has {n} ancestors, going back to the 16th century, mostly farmers, cottagers and day labourers from Slovak and Czech villages. It is based on parish registers, land books, censuses and the stories told in the family.",
 hero_link="See who is who in the tree",
 motto="The pear does not fall far from the tree.",
 ground="This is the ground line, {ground}. Everyone below it was born more than a hundred years ago and died more than thirty years ago. Czech law keeps birth and death registers closed for the same time. For the living, above it, we give no dates and no addresses.",
 hud="{n} ancestors alive", hud1="1 ancestor alive", rootslabel="Roots: every known ancestor, placed at the year of birth", hint="Hover over a root to see who it is. Click to open it in the tree.", hint_touch="Tap a root to see who it is.",
 open="Open in the tree", bottom_h="Below this, nobody is known yet.", bottom="The church books here begin around 1650. Older names come from the land books of the monastery at Plasy, or they are the parents of the first people in the church books.",
 house_h="House of Hroššo", house_sub="as a royal almanac would have printed it, if one had ever heard of Kuzmice",
 dl=[("Rank","Farmers. Emericus I is said to have owned a mill as well."),("Seat","A farmhouse in Kuzmice, near Topoľčany in Slovakia. Before 1801: Kolárovice, near Bytča."),("Arms","On a green field, a golden pear. Designed in 2026, because the family never had any."),("Motto","Pirum non procul ab arbore cadit. The pear does not fall far from the tree."),("Conquests","None."),("Court","Among the ancestors on all sides: {court}.")],
 heads_h="Heads of the house", heads_note="Later heads of the house are above the ground line.", pretender="Claimant to the throne: Stephanus Hrušo, about 1702–1757. His claim is not proven.", arms_label="Arms of the family: a golden pear on a green shield",
 song=("I have a pear tree with nothing on it,", "I have a sweetheart, what good is she to me?", "I love her, she does not love me.", "What kind of loving is that, what kind of love?"), song_src="Slovak folk song",
 name_h="How to spell a pear", name_p1="Hruška is Czech and Slovak for pear. Hrušov is a village named after pear trees, and Hrušovský is a man from there. Priests wrote down what they heard, and the longer name may gradually have become Hroššo.",
 name_p2="That is one possible story, not a proven one. The first three spellings belong to a family from the same hills that may or may not be ours. The last three are our own line. In the first spelling, the letter that looks like an f is an old long s. No single record shows our own line under the long name.",
 realm_h="The realm", realm_p="Move the year and see where the ancestors lived. Almost all of them were villagers, and most of the families probably never met.", realm_out="In {y}, {n} ancestors were alive, in about {v} villages.", realm_play="Play from {first}", realm_pause="Pause", realm_year="Year",
 realm_note="Yellow marks the Hroššos. Where a village is not recorded, the person stands in their child’s village. Birth and death years are partly estimated.",
 src_h="How we know", src=["Every person here comes from a parish register, a census, a land book, a family document or, in some places, another family’s online tree. Solid roots are links we have no reason to doubt. Dashed roots are probable or possible, and the reasons are written down.",
  "The registers were read in the online collections of the regional archives in Plzeň (Porta fontium), Prague and Zámrsk, and on FamilySearch, which also holds the Slovak and South Bohemian books. The land books belonged to the estates of the monastery at Plasy and of Manětín.",
  "Much of the reading was done with the help of an AI model. Old handwriting is hard for people and machines, so some of it will be wrong. If you see a mistake, please tell us."],
 src_all="Sources for every ancestor and every story", src_stories="Stories in the roots", src_texts="Other texts",
 stat=[("{n}","ancestors below the ground"),("{gen}","generations"),("{vill}","villages"),("{unproven}","people whose link is not proven")],
 contact_h="Is one of these roots yours too?", contact_p="Hroššo is a rare name. If yours is Hroššo, Hrošo, Hrošík or Hrušovský, or if you know one of the names in the list, we may be related. Please write to us.", contact_btn="Write to {email}", contact_names="See all {s} surnames",
 foot="No cookies, no tracking, nothing loaded from other servers.", foot_map="Village coordinates and borders: © OpenStreetMap contributors.", foot_fonts="Typefaces: Latin Modern (GUST) and Clear Sans (Intel).",
 tree_title="Explore the tree", tree_help="Drag to move, scroll or pinch to zoom, click a pear or a root to see who it is.", search="Find a name or a village", noresult="Nobody with that name is in the tree.", fit="Show everyone", zin="Zoom in", zout="Zoom out", close="Close",
 p_mn="Her maiden name is very probable, but not proven.", p_born="born", p_about="about", p_est="born around {y} (estimated)", p_died="died", p_diedby="died by {y}", p_village="Village", p_trade="Trade", p_parents="Parents", p_child="Child", p_noparents="Not found yet. If you know, please write to us.", p_partner="Partner", p_step={"M": "Stepfather", "F": "Stepmother"}, p_stepchild={"M": "Stepson", "F": "Stepdaughter"}, p_children="Children", p_town="Town", p_dead="No longer living", p_nee="née {s}", p_siblings="Brothers and sisters", p_above="Above the ground", flat="In 2D", p_private="A descendant who is not named here", p_unproven="The link to the next generation up is probable or possible, not proven.", p_unproven2="A link higher up this root is not proven, so this person may not belong here.", p_husband="married name {s}", p_path="Path to the surface", p_nomaiden="Maiden name not known; her married name was {s}.",
 names_title="All names", names_p="The surnames of all {n} ancestors below the ground line, with the villages and years where they appear. Women are listed under the name they were born with, when it is known.", names_cols=("Surname","People","Years of birth","Villages"), names_nomaiden="(maiden name not known)", nf_h="There is no root here.", nf_p="This page does not exist. The tree is this way.", nf_a="Go to the tree"),
"cs": dict(
 lang="cs", own_name="Česky", title="Hroššo: obyčejná rodina, nebo dynastie?",
 desc="Hrušeň, která má místo kořenů {n} předků: sedláky, mlynáře, kováře a rychtáře ze Slovenska a Čech až do 16. století.",
 nav=[("roots","Kořeny"),("house","Rod"),("name","Jméno"),("realm","Kraj")], nav_tree="Prozkoumat strom", nav_names="Všechna jména", skip="Přeskočit na obsah", home="Domů",
 lead="Obyčejná rodina, nebo dynastie?",
 intro="Rodokmen Hroššů a rodin, ze kterých pocházejí. Je v něm {n} předků od 16. století, hlavně sedláků, chalupníků a nádeníků ze slovenských a českých vesnic. Vychází z matrik, pozemkových knih, sčítání lidu a z toho, co se v rodině vypráví.",
 hero_link="Podívat se, kdo je kdo ve stromu",
 motto="Hruška nepadá daleko od stromu.",
 ground="Tady začínají kořeny, rok {ground}. Všichni předkové v nich se narodili před víc než sto lety a zemřeli před víc než třiceti. Stejně dlouho zůstávají podle českého zákona zavřené matriky narozených a zemřelých. U těch, kdo jsou naživu, neuvádíme data ani adresy.",
 hud="předků naživu: {n}", hud1="předků naživu: 1", rootslabel="Kořeny: všichni známí předkové podle roku narození", hint="Najeďte na kořen a uvidíte, kdo to je. Kliknutím ho otevřete ve stromu.", hint_touch="Klepněte na kořen a uvidíte, kdo to je.",
 open="Otevřít ve stromu", bottom_h="Níž zatím nikoho neznáme.", bottom="Zdejší matriky začínají kolem roku 1650. Starší jména jsou z pozemkových knih plaského kláštera, nebo to jsou rodiče prvních lidí zapsaných v matrikách.",
 house_h="Rod Hroššů", house_sub="tak, jak by ho otiskl šlechtický almanach, kdyby kdy slyšel o Kuzmicích",
 dl=[("Stav","Sedláci. Emericus I. prý měl i mlýn."),("Sídlo","Statek v Kuzmicích u Topoľčan na Slovensku. Před rokem 1801 Kolárovice u Bytče."),("Erb","V zeleném poli zlatá hruška. Navržen v roce 2026, protože rodina nikdy žádný neměla."),("Heslo","Pirum non procul ab arbore cadit. Hruška nepadá daleko od stromu."),("Výboje","Žádné."),("Dvůr","Mezi předky ze všech stran: {court}.")],
 heads_h="Hlavy rodu", heads_note="Pozdější hlavy rodu jsou v koruně stromu.", pretender="Uchazeč o trůn: Štefan Hrušo, asi 1702–1757. Jeho nárok není dokázaný.", arms_label="Rodinný erb: zlatá hruška na zeleném štítě",
 song=(), song_src="Slovenská lidová píseň",
 name_h="Jak se píše hruška", name_p1="Hrušov je vesnice pojmenovaná podle hrušní a Hrušovský je člověk odtamtud. Faráři psali, co slyšeli, a z delšího jména mohlo postupně vzniknout Hroššo.",
 name_p2="Je to jedno z možných vysvětlení, ne dokázané. První tři tvary patří rodině ze stejných hor, o které nevíme, jestli je naše. Poslední tři jsou naše vlastní linie. Písmeno, které v prvním tvaru vypadá jako f, je staré dlouhé s. Žádný záznam neukazuje naši vlastní linii pod dlouhým jménem.",
 realm_h="Kraj", realm_p="Posouvejte rok a uvidíte, kde předkové žili. Skoro všichni byli z vesnic a většina těch rodin se nejspíš nikdy nepotkala.", realm_out="V roce {y} žilo {n} předků, asi v {v} obcích.", realm_play="Přehrát od roku {first}", realm_pause="Zastavit", realm_year="Rok",
 realm_note="Žlutě jsou Hroššovi. Kde obec neznáme, stojí člověk v obci svého dítěte. Roky narození a úmrtí jsou zčásti odhadnuté.",
 src_h="Odkud to víme", src=["Každý člověk tady pochází z matriky, sčítání lidu, pozemkové knihy, rodinného dokumentu nebo místy z internetového rodokmenu jiné rodiny. Plné kořeny jsou vazby, o kterých nemáme důvod pochybovat. Čárkované jsou pravděpodobné nebo možné a důvody máme zapsané.",
  "Matriky jsme četli v internetových sbírkách oblastních archivů v Plzni (Porta fontium), Praze a Zámrsku a na FamilySearch, kde jsou i slovenské a jihočeské knihy. Pozemkové knihy patřily panství plaského kláštera a panství Manětín.",
  "Velkou část čtení udělal model umělé inteligence. Staré písmo je těžké pro lidi i pro stroje, takže něco bude špatně. Když najdete chybu, napište nám, prosím."],
 src_all="Zdroje ke každému předkovi a ke každému příběhu", src_stories="Příběhy v kořenech", src_texts="Další texty",
 stat=[("{n}","předků v kořenech"),("{gen}","generací"),("{vill}","obcí"),("{unproven}","lidí s nedokázanou vazbou")],
 contact_h="Je některý z těch kořenů i váš?", contact_p="Hroššo je vzácné jméno. Pokud se jmenujete Hroššo, Hrošo, Hrošík nebo Hrušovský, nebo pokud v seznamu poznáváte některé příjmení, možná jsme příbuzní. Napište nám, prosím.", contact_btn="Napsat na {email}", contact_names="Zobrazit všech {s} příjmení",
 foot="Žádné cookies, žádné sledování, nic se nenačítá z cizích serverů.", foot_map="Souřadnice obcí a hranice: © přispěvatelé OpenStreetMap.", foot_fonts="Písma: Latin Modern (GUST) a Clear Sans (Intel).",
 tree_title="Prozkoumat strom", tree_help="Tažením posouváte, kolečkem nebo dvěma prsty přibližujete, kliknutím na hrušku nebo kořen zjistíte, kdo to je.", search="Najít jméno nebo obec", noresult="Nikdo toho jména ve stromu není.", fit="Zobrazit všechny", zin="Přiblížit", zout="Oddálit", close="Zavřít",
 p_mn="Rodné příjmení je velmi pravděpodobné, ale ne dokázané.", p_born="narození", p_about="asi", p_est="narození kolem roku {y} (odhad)", p_died="úmrtí", p_diedby="úmrtí nejpozději {y}", p_village="Obec", p_trade="Povolání", p_parents="Rodiče", p_child="Dítě", p_noparents="Zatím nenalezeni. Pokud je znáte, napište nám, prosím.", p_partner="Partner", p_step={"M": "Nevlastní otec", "F": "Nevlastní matka"}, p_stepchild={"M": "Nevlastní syn", "F": "Nevlastní dcera"}, p_children="Děti", p_town="Město", p_dead="Už nežije", p_nee="rozená {s}", p_siblings="Sourozenci", p_above="V koruně", flat="Ve 2D", p_private="Potomek, který tu není jmenovaný", p_unproven="Vazba na mladší generaci je pravděpodobná nebo možná, ne dokázaná.", p_unproven2="Některá vazba výš na tomto kořeni není dokázaná, takže sem tento člověk možná nepatří.", p_husband="provdaná {s}", p_path="Cesta do koruny", p_nomaiden="Rodné příjmení neznáme; po muži se jmenovala {s}.",
 names_title="Všechna jména", names_p="Příjmení všech {n} předků s obcemi a roky, kde se objevují. Ženy jsou uvedené pod rodným příjmením, pokud ho známe.", names_cols=("Příjmení","Lidí","Roky narození","Obce"), names_nomaiden="(rodné příjmení neznáme)", nf_h="Tady žádný kořen není.", nf_p="Tahle stránka neexistuje. Strom je tudy.", nf_a="Jít ke stromu"),
}


def bind(s):
    """Czech and Slovak setting for the page with the sources: a one-letter word does not stand at the end of a line, and a number stays with "č."."""
    return re.sub(r"(?<!\d)\bč\. (?=\d)", "č.\u00a0", re.sub(r"(?<![^\s(„])([ksvzouaiKSVZOUAI]) (?=\S)", "\\1\u00a0", s))


# The page with the sources (sources_page.py). {n}, {facts}, {entries} and {links} are filled in from the data; the Slovak texts are in content_sk.py
SRC = {
"en": dict(
 file="sources.html", nav="Sources", title="Sources", thousands=",", nomaiden="Maiden name not known",
 desc="For every ancestor: the parish register, land book or census where the information was found, with a link to the entry.",
 intro=["For every ancestor this page says where the information comes from: a parish register, a land book, a census or something else. The stories and the other texts of the home page are listed the same way.",
  "There are {facts} facts about {n} ancestors here. We found them on {entries} pages of parish registers, land books and other sources, and {links} of these pages have a link to the picture in an archive’s online collection. The pictures on FamilySearch open only after you sign in. An account there is free.",
  "An AI model read a large part of the entries, so some readings will be wrong. Names of books and villages are given as they are in Czech or Slovak."],
 pictures="The cut-outs of the entries are for personal use only. The archives’ terms don’t allow publishing them.",
 no_pictures="There are no pictures of the entries here, because the archives’ terms don’t allow publishing them.",
 arch_h="Where we looked", arch_cols=("Source", "What it holds", "Pages"),
 arch=dict(porta=("Porta fontium", "State Regional Archive in Plzeň: parish registers, land books, lists of subjects and censuses from West Bohemia."),
  ebad=("eBadatelna", "State Regional Archive in Prague: parish registers from Central Bohemia."),
  aron=("Aron", "State Regional Archive in Zámrsk: parish registers from East Bohemia."),
  fs=("FamilySearch", "Pictures of Slovak registers and of South Bohemian ones, which belong to the archive in Třeboň, and indexes."),
  paper=("Family documents", "Birth and marriage certificates and other papers kept in the family."),
  told=("Told in the family", "What the family remembers."),
  tree=("Online family trees", "What other families have put together about shared ancestors. Such a tree proves nothing by itself."),
  book=("Books, chronicles and websites", "Village chronicles, scholarly books and pages about mills and villages.")),
 short=dict(porta="Plzeň archive", ebad="Prague archive", aron="Zámrsk archive", fs="FamilySearch"),
 fixed=dict(mh="another family’s tree on MyHeritage", fstree="family tree on FamilySearch", told="told in the family"),
 nobook=dict(paper="family document", chron="chronicle", web="website", other="other source"), image="image {n}",
 how_h="How we know", how_cols=("Label", "What it means", "Facts"),
 how=dict(entry=("read in the entry", "We found the entry about the event itself and read it."),
  margin=("note beside an entry", "The information was added in the margin of another entry, such as a date of death beside a baptism."),
  mentioned=("mentioned in another entry", "The information is in an entry about somebody else or about another event, such as the father’s name at a child’s baptism."),
  age=("from an age", "We worked out the year of birth from the age given at a wedding or a death. Priests often only guessed ages, so it can be a few years off."),
  index=("from an index", "The information is in an index. We haven’t read the entry itself."),
  paper=("from a family document", "The information is in a document kept in the family."),
  told=("told in the family", "We have no entry for it."),
  tree=("from another family’s tree", "Another family’s online tree says so. We haven’t seen the entry."),
  inferred=("our conclusion", "No entry says it directly. The reason is given with the fact."),
  estimate=("estimate", "The year of birth isn’t given anywhere. We estimated it from the children’s births or from the wedding."),
  none=("no source yet", "The site shows it, but we haven’t found the entry yet.")),
 age="aged {a} {at}", at=dict(death="at death", burial="at the burial", marriage="at the wedding", census="in the census"),
 texts_h="Stories and texts", people_h="Ancestors by surname", find="Find a name or a village", found="Found: {n}", nobody="Nobody with that name is here.", abc="First letter of the surname", back="Show in the tree",
 open_entry="Open the entry", open_book="Open the book", open_page="Open the page", close="Close", todo="The sources aren’t listed here yet.", alt="Cut-out of the entry ({what}): {who}. {src}",
 facts=dict(name="Name", maiden="Maiden name", birth="Birth", baptism="Baptism", parents="Parents", link="Link in the tree", betrothal="Betrothal", marriage="Wedding", residence="Home", village="Village", trade="Trade", death="Death", burial="Burial", deathplace="Place of death", other="Other"),
 descendant="a later descendant above the ground", about="about", est="around {y}", uncertain="uncertain reading", perhaps=("probably his entry", "probably her entry"),
 before=("died by {y}", "died by {m} {y}", "died before {d} {m} {y}") * 2,
 alive=("still alive in {y}", "still alive in {m} {y}", "still alive on {d} {m} {y}"),
 date="{d} {m} {y}", month="{m} {y}", months=("January February March April May June July August September October November December".split(),) * 4,
 women=dict(miller="miller’s wife or widow", farmer="farmer", innkeeper="innkeeper", hostess="innkeeper", maid="maid", dressmaker="dressmaker"),
 trades={"lodger": "lodger", "herdsman": "herdsman", "farmhand": "farmhand", "servant": "farmhand", "thresher": "thresher", "retired farmer": "retired farmer", "retired cottager": "retired cottager", "miller's helper": "miller’s helper", "stonemason": "stonemason", "miner": "miner", "furrier": "furrier", "roadman": "road-mender",
  "varnisher": "varnisher", "upholsterer": "upholsterer", "day labourer": "day labourer", "cutter": "cutter"},
 # the data describe books and entries in Czech
 in_words=dict(of=" of ", other="another entry", events=[("odhad gruntu", ("valuation of a farm", "")), ("prevod gruntu", ("transfer of a farm", "")), ("dohoda", ("agreement", "")), ("(pre)?dani mlyna", ("handover of a mill", "")), ("splatky mlyna", ("instalments for a mill", "")), ("histori\\w+ mlyna", ("history of a mill", "")), ("prevzeti gruntu synem", ("a son taking over the farm", "")), ("krest|krt", ("baptism", "own baptism")), ("naroz", ("birth", "own birth")), ("zasnoub", ("betrothal", "own betrothal")), ("svat", ("wedding", "own wedding")), ("umrt|zemrel", ("death", "own death")), ("pohreb|pohrb", ("burial", "own burial")), ("scitan", ("census", "census")), ("poznamk|oprav", ("note", "note")), ("soupis", ("list of subjects", "list of subjects")), ("smlouv", ("contract about a farm", "")), ("dedict", ("inheritance", "inheritance"))],
  whose=[("syna", "a son"), ("synu", "two sons"), ("dcery", "a daughter"), ("dcer", "daughters"), ("dvojcat", "twins"), ("vnuka", "a grandson"), ("vnuck", "a granddaughter"), ("pravnu", "a great-grandchild"), ("ditete|deti", "a child"), ("vdovy|vdove\\b", "the widow"), ("manzelk|zeny", "the wife"), ("manzela|muze", "the husband"), ("rodicu", "the parents"), ("tchan", "the father-in-law"), ("bratra", "a brother"), ("sestry", "a sister")],
  more=[("sved", "as a witness"), ("kmot", "as a godparent"), ("nezij|zemrel", "named as deceased"), ("zijici|jeste zil", "named as living")]),
 book_words=[
  (r"„([^“]*)“", r"“\1”"), (r"Sčítání lidu v Česku (?=\d)", "Census of the Czech lands "), (r"Domovský list .*?(\d{4})", r"Certificate of domicile, issued \1"), (r", dole\b", ", at the bottom"), (r"Sčítání lidu|Sčítanie ľudu", "Census"), (r"Dolní Rabasův mlýn", "Dolní Rabas mill"), (r"Smlouvy mlýnů panství", "Contracts of the mills, estate of"), (r"součty farnosti", "totals of the parish"), (r"Soupis poplatníků Uherska (\d+), databáze Maďarského národního archivu", r"Taxpayers of Hungary \1, database of the Hungarian National Archives"), (r"\(vydání Národního archivu\)", "(edition of the National Archives)"), (r"Rodinná zpráva o předcích.*", "Family report on ancestors, 2003"), (r"\(čtrnáct zápisů\)", "(fourteen entries)"), (r"\bdíl (?=\w)", "part "), (r"\búmrtia\b", "deaths"), (r"Kniha smluv o mlýnech a hospodách panství", "Book of contracts on mills and inns, estate of"), (r"Pozemková kniha vsi", "Land book of the village of"), (r", panství", ", estate of"), (r"Pozemková kniha panství", "Land book of the estate of"), (r"Urbář(?: \(registra platů\))? kláštera", "Rent roll of the monastery of"), (r"(?:Soupis|Seznam) poddaných podle víry(?: z roku)?", "List of subjects by faith,"), (r"(?:Soupis|Seznam) poddaných panství", "List of subjects of the estate of"), (r"\bVs (?=Manětín)", "estate of "), (r"tištěné vydání", "printed edition"), (r"kniha vsi", "book of the village of"), (r"Kronika obce", "Chronicle of"), (r"Pamětní kniha", "Memorial book of"), (r"\(psal ", "(written by "), (r"z let ", ""), (r"\s*\(svazek a strana nejsou v poznámkách\)", ""), (r"Pozemková kniha", "Land book"), (r"Rodinný graf předků z roku (\d+)", r"Family chart of ancestors, \1"), (r"rukopisné doplňky", "handwritten additions"),
  (r"Rodinná kniha předků", "Family book of ancestors"), (r"Rodinná kniha", "Family book"), (r"Rodinná zpráva", "Family report"), (r"Rodinný formulář s rodokmenem|Rodinný rodokmenový formulář|Rodinný rodokmen \(vyplněný formulář\)", "Family tree form"), (r"Rodinný rodokmen", "Family tree"),
  (r"Rodinný zápis o rodině.*|Rukopisný list o rodinách.*", "Family notes (manuscript)"), (r"ručně psaný list", "handwritten sheet"), (r"rukopis\b", "manuscript"), (r"Úmrtní list, rodinné papíry", "Death certificate"), (r"Úmrtní list .*?(\d{4})", r"Death certificate, issued \1"), (r"Křestní list .*?(\d{4})", r"Certificate of baptism, issued \1"),
  (r"Oddací list .*?(\d{4})", r"Marriage certificate, issued \1"), (r"Kupní smlouva z roku (\d+)", r"Purchase contract, \1"), (r"(?:v rejstříku )?odkaz na", "index refers to"), (r"strojopisný rejstřík|rejstřík (?=křtů|sňatků|odd|zem)", "index of "), (r"index of  ", "index of "), (r"rejstřík|register\b", "index"), (r"\bkniha (?=\d)", "book "), (r"\bmatrika\b", "register"),
  (r"\b(?:křty|křtů|krsty|krstov)\b", "baptisms"), (r"oddací části", "of the marriages"), (r"\b(?:sňatky|sňatků|oddací|oddaní|oddaných|sobáše|svatby)\b", "marriages"), (r"\bnarození\b", "births"), (r"\b(?:úmrtí|zemřelí|zemřelých|zomretí)\b", "deaths"), (r"\b(?:pohřby|pohreby)\b", "burials"),
  (r"[Ss]oupis poddaných", "List of subjects"), (r"[Ss](?:eznam|oupis) obyvatel", "list of inhabitants"), (r"okresní úřad", "district office"), (r"\bobec\b", "village of"), (r"\bokres\b", "district of"), (r"\b(?:č\. ?p\.|č\. ?d\.|dom č\.) ?", "No. "), (r"\binv\. č\.", "inv. no."), (r"\bsign\.", "ref."), (r"\bsv\. (?=\d)", "vol. "), (r"\bč\. ?(?=\d)", "no. "),
  (r"\b(?:s|str)\. ?(?=\d)", "p. "), (r"(\d)\. strana", r"page \1"), (r"ve sbírce sčítání 1921 na MyHeritage", "in the 1921 census collection on MyHeritage"), (r"sbírka MyHeritage", "MyHeritage collection"), (r"\b(?:snímek|snímku|snímky|obraz|obrazy)\b", "image"), (r"\bzápis\b", "entry"), (r"\bzápisy\b", "entries"), (r"\břádek\b", "line"),
  (r"levá strana|\bvlevo\b", "left page"), (r"pravá strana|\bvpravo\b", "right page"), (r"\boddíl\b", "section"), (r"\bmlynáři\b", "millers"), (r"\bsplátky\b", "payments"), (r"nejisté čtení|čtení nejisté", "uncertain reading"), (r"\boddílu\b", "of the section"), (r"poslední entry|poslední zápis", "last entry"), (r"\boddací části", "of the marriages"), (r"svědci na svatbách", "witnesses at weddings"), (r"číslo snímku nezapsáno", "image number not noted"), *[(rf"\b{a}(?= \d{{4}})", b) for a, b in zip("leden únor březen duben květen červen červenec srpen září říjen listopad prosinec".split(), "January February March April May June July August September October November December".split())], (r"(\d)\. entry", r"entry \1"), (r"\bkolem\b", "around"), (r"\brok\b", "year"), (r"\bcivilní\b", "civil"), (r"(?<=[\wÀ-ž]) a (?=\w)", " and "), (r"\broku (?=\d)", ""), (r"entry z (?=\d)", "entry of "), (r"baptisms Košťálova", "baptisms, Košťálov"), (r"Kostomlat nad", "Kostomlaty nad"), (r"\b(baptisms|births|marriages|deaths) (?=[A-ZÀ-Ž])", r"\1, "), (r"(?<=\d) z (?=\d)", " of "),
  (r"\b(\d+)\. ledna\b", r"\1 January"), (r"\b(\d+)\. února\b", r"\1 February"), (r"\b(\d+)\. března\b", r"\1 March"), (r"\b(\d+)\. dubna\b", r"\1 April"), (r"\b(\d+)\. května\b", r"\1 May"), (r"\b(\d+)\. června\b", r"\1 June"), (r"\b(\d+)\. července\b", r"\1 July"), (r"\b(\d+)\. srpna\b", r"\1 August"), (r"\b(\d+)\. září\b", r"\1 September"), (r"\b(\d+)\. října\b", r"\1 October"), (r"\b(\d+)\. listopadu\b", r"\1 November"), (r"\b(\d+)\. prosince\b", r"\1 December")],
 left_over="ěščřžýáíéůúťďň",
),
"cs": dict(
 file="zdroje.html", nav="Zdroje", title="Zdroje", thousands="\u00a0", nomaiden="Bez rodného příjmení",
 desc="U každého předka je uvedeno, ve které matrice, pozemkové knize nebo sčítání lidu jsme údaj našli, s odkazem na zápis.",
 intro=["U každého předka je tu napsáno, odkud jeho údaje máme: z matriky, z pozemkové knihy, ze sčítání lidu nebo odjinud. Stejně jsou rozepsané i příběhy a další texty z úvodní stránky.",
  "Je tu {facts} údajů o {n} předcích. Našli jsme je na {entries} stránkách matrik, pozemkových knih a dalších zdrojů. U {links} z nich je odkaz na snímek v internetové sbírce archivu. Snímky na FamilySearch se ukážou až po přihlášení, účet je tam zdarma.",
  "Velkou část zápisů přečetl model umělé inteligence, takže v nich nějaké chyby určitě budou."],
 pictures="Výřezy zápisů jsou jen pro osobní potřebu. Podmínky archivů je nedovolují zveřejnit.",
 no_pictures="Obrázky zápisů tu nejsou, podmínky archivů je nedovolují zveřejnit.",
 arch_h="Kde jsme hledali", arch_cols=("Zdroj", "Co v něm je", "Stránek"),
 arch=dict(porta=("Porta fontium", "Státní oblastní archiv v Plzni: matriky, pozemkové knihy, soupisy poddaných a sčítání lidu ze západních Čech."),
  ebad=("eBadatelna", "Státní oblastní archiv v Praze: matriky ze středních Čech."),
  aron=("Aron", "Státní oblastní archiv v Zámrsku: matriky z východních Čech."),
  fs=("FamilySearch", "Snímky slovenských matrik a matrik z jižních Čech, které patří archivu v Třeboni, a rejstříky."),
  paper=("Rodinné dokumenty", "Rodné a oddací listy a další papíry, které se v rodině zachovaly."),
  told=("Vyprávění v rodině", "Co si v rodině pamatujeme."),
  tree=("Rodokmeny na internetu", "Co o společných předcích sestavily jiné rodiny. Sám o sobě takový rodokmen nic nedokazuje."),
  book=("Knihy, kroniky a weby", "Místní kroniky, odborné knihy a stránky o mlýnech a obcích.")),
 short=dict(porta="SOA Plzeň", ebad="SOA Praha", aron="SOA Zámrsk", fs="FamilySearch"),
 fixed=dict(mh="cizí rodokmen na MyHeritage", fstree="rodinný strom na FamilySearch", told="vyprávění v rodině"),
 nobook=dict(paper="rodinný dokument", chron="kronika", web="webová stránka", other="jiný zdroj"), image="snímek {n}",
 how_h="Jak který údaj víme", how_cols=("Označení", "Co znamená", "Údajů"),
 how=dict(entry=("opsáno ze zápisu", "Našli jsme přímo zápis o té události a přečetli ho."),
  margin=("poznámka u zápisu", "Údaj je připsaný na okraji jiného zápisu, třeba datum úmrtí u křtu."),
  mentioned=("zmínka v jiném zápisu", "Údaj je v zápisu o někom jiném nebo o jiné události, třeba jméno otce u křtu dítěte."),
  age=("z věku", "Rok narození jsme spočítali z věku uvedeného u svatby nebo úmrtí. Faráři věk často jen odhadli, takže se může o pár let lišit."),
  index=("z rejstříku", "Údaj je v rejstříku. Samotný zápis jsme nečetli."),
  paper=("z rodinného dokumentu", "Údaj je v dokumentu, který se zachoval v rodině."),
  told=("vypráví se v rodině", "Zápis k tomu nemáme."),
  tree=("z cizího rodokmenu", "Údaj uvádí rodokmen jiné rodiny na internetu. Zápis jsme neviděli."),
  inferred=("úsudek", "Žádný zápis to neříká přímo. Důvod je u údaje napsaný."),
  estimate=("odhad", "Rok narození nikde uvedený není. Odhadli jsme ho podle narození dětí nebo podle svatby."),
  none=("zdroj zatím nemáme", "Údaj na stránkách je, ale zápis k němu jsme zatím nenašli.")),
 age="{a} let {at}", at=dict(death="při úmrtí", burial="při pohřbu", marriage="při svatbě", census="při sčítání lidu"),
 book_words=[(r"(?<!č\. )(?<!č\.)\b(?:p|str)\. ?(?=\d)", "s. "), (r"\bobraz (?=\d)", "snímek ")],
 texts_h="Příběhy a texty", people_h="Předkové podle příjmení", find="Najít jméno nebo obec", found="Nalezeno: {n}", nobody="Nikoho takového tu nemáme.", abc="Začáteční písmeno příjmení", back="Ukázat ve stromu",
 open_entry="Otevřít zápis", open_book="Otevřít knihu", open_page="Otevřít stránku", close="Zavřít", todo="Zdroje tu ještě nejsou vypsané.", alt="Výřez zápisu ({what}): {who}. {src}",
 facts=dict(name="Jméno", maiden="Rodné příjmení", birth="Narození", baptism="Křest", parents="Rodiče", link="Vazba ve stromu", betrothal="Zásnuby", marriage="Svatba", residence="Bydliště", village="Obec", trade="Povolání", death="Úmrtí", burial="Pohřeb", deathplace="Místo úmrtí", other="Další údaj"),
 descendant="mladší potomek v koruně", about="asi", est="kolem roku {y}", uncertain="nejisté čtení", perhaps=("zápis je nejspíš jeho", "zápis je nejspíš její"),
 before=("zemřel nejpozději v roce {y}", "zemřel nejpozději v {m} {y}", "zemřel před {d}. {m} {y}", "zemřela nejpozději v roce {y}", "zemřela nejpozději v {m} {y}", "zemřela před {d}. {m} {y}"), alive=("naživu ještě v roce {y}", "naživu ještě v {m} {y}", "naživu ještě {d}. {m} {y}"),
 date="{d}. {m} {y}", month="{m} {y}",
 months=("ledna února března dubna května června července srpna září října listopadu prosince".split(), "leden únor březen duben květen červen červenec srpen září říjen listopad prosinec".split(),
  "lednu únoru březnu dubnu květnu červnu červenci srpnu září říjnu listopadu prosinci".split(), "lednem únorem březnem dubnem květnem červnem červencem srpnem zářím říjnem listopadem prosincem".split()),
 # trades of women, and trades that are only in the sources
 women=dict(miller="mlynářka", farmer="selka", cottager="chalupnice", labourer="nádenice", lodger="podruhyně", innkeeper="hospodská", hostess="hospodská", burgher="měšťanka", servant="děvečka", maid="děvečka", dressmaker="švadlena", midwife="porodní bába", headman="rychtářka"),
 trades={"thresher": "mlatec", "retired farmer": "výměnkář", "retired cottager": "výměnkář", "servant": "čeledín", "farmhand": "čeledín", "miller's helper": "mlynářský pomocník", "lodger": "podruh", "herdsman": "pastýř", "stonemason": "kameník", "miner": "horník", "furrier": "kožešník", "roadman": "cestář",
  "varnisher": "lakýrník", "upholsterer": "čalouník", "cooper": "bednář", "steward": "šafář", "day labourer": "nádeník", "cutter": "řezáč"},
),
}

FEM = {"Falladová": "Fallada", "Hovorková": "Hovorka", "Konopásková": "Konopásek", "Konvalinková": "Konvalinka", "Mikutová": "Mikuta", "Pletková": "Pletka", "Plichtová": "Plichta",
       "Suchánková": "Suchánek", "Doubková": "Doubek", "Hažová": "Haže", "Froňková": "Froněk", "Vítková": "Vítek", "Šafránková": "Šafránek", "Makalová": "Makalová"}
GUESSED = set()
# {words in braces} are only shown when there are people above the ground (living.js)
T3 = {
"en": dict(nav="In 3D", title="The roots in 3D", help="Drag to turn, scroll to go back in time, click {a pear or }a root to see who it is.", help_touch="Swipe sideways to turn, up to go back in time. Two fingers tilt and zoom.", intro="Every root goes down at the village where the person was born, and as deep as the year.{ Above the ground a thin line leads from every household to its town.}", side="From the side", above="From above", turn="Turn slowly", stop="Stop turning", next="Next story", prev="Previous story", year="Year", no3d="This browser cannot show 3D graphics. The flat tree has the same people."),
"cs": dict(nav="Ve 3D", title="Kořeny ve 3D", help="Tažením otáčíte, kolečkem jdete do minulosti, kliknutím na {hrušku nebo }kořen zjistíte, kdo to je.", help_touch="Tahem do strany otáčíte, nahoru jdete do minulosti. Dvěma prsty nakláníte a přibližujete.", intro="Každý kořen vede do vsi, kde se ten člověk narodil, a sahá tak hluboko, jak dávno to bylo.{ Z koruny vede od každé domácnosti linka k jejímu městu.}", side="Z boku", above="Shora", turn="Pomalu otáčet", stop="Zastavit otáčení", next="Další příběh", prev="Předchozí příběh", year="Rok", no3d="Tento prohlížeč neumí 3D grafiku. Plochý strom ukazuje stejné lidi."),
}
import re, content_sk as SK
T["sk"], T3["sk"], SRC["sk"] = SK.T, SK.T3, SK.SRC
LANGS = [("en", ""), ("cs", "cs/"), ("sk", "sk/")]     # language, folder; the first one is also what other languages get
def story(s, lang): return {"en": s[2:4], "cs": s[4:6]}[lang] if lang != "sk" else SK.STORIES[s[0]]
def trade(k, lang, c=1):
    w = {"en": TRADES[k][:2] + TRADES[k][1:2], "cs": TRADES[k][2:], "sk": SK.TRADES[k]}[lang]
    return w[0 if c == 1 else 1 if c < 5 else 2]
def heads(lang): return SK.HEADS if lang == "sk" else [(h[0], h[2], h[3]) if lang == "en" else (h[1], HEADS_YEARS_CS.get(h[2], h[2]), h[4]) for h in HEADS]
def names(lang): return [(n[0], n[1], SK.NAMES[i] if lang == "sk" else n[2 if lang == "en" else 3]) for i, n in enumerate(NAMES)]
AND = {"en": " and ", "cs": " a ", "sk": " a "}
def check():
    """Nothing may be missing in one of the languages, and the fill-ins in braces must be the same."""
    bad = [f"story {s[0]}" for s in STORIES if s[0] not in SK.STORIES] + [f"trade {k}" for k in TRADES if k not in SK.TRADES] + [f"extra story {k}" for k in SK.STORIES if k not in {s[0] for s in STORIES}]
    if len(SK.HEADS) != len(HEADS) or len(SK.NAMES) != len(NAMES): bad.append("heads or names")
    marks = lambda v: sorted(re.findall(r"\{\w+\}", str(v)))
    for t in (T, T3):
        for l in t:
            bad += [f"{l}: {k}" for k in set(t["en"]) ^ set(t[l])] + [f"{l}: fill-ins of {k}" for k in t["en"] if k in t[l] and k not in ("intro", "hud1") and marks(t["en"][k]) != marks(t[l][k])]
            bad += [f"{l}: length of {k}" for k in ("nav", "dl", "src", "stat", "names_cols") if isinstance(t["en"].get(k), (list, tuple)) and len(t["en"][k]) != len(t[l][k])]
    for l in SRC:
        bad += [f"sources, {l}: {k}" for k in set(SRC["cs"]) ^ set(SRC[l]) - {"in_words", "left_over"}] + [f"sources, {l}: {k}" for k, v in SRC["cs"].items() if isinstance(v, dict) and k not in ("women", "trades") and set(v) != set(SRC[l].get(k, ()))]
        bad += [f"sources, {l}: fill-ins of {k}" for k in SRC["cs"] if k not in ("before", "alive", "age", "book_words") and marks(SRC["cs"][k]) != marks(SRC[l].get(k))]
    if bad: raise SystemExit("texts missing: " + ", ".join(bad))

def norm_surname(s, masc=()):
    """One heading per surname: feminine forms go under the masculine one."""
    s = s.strip()
    if s in FEM: return FEM[s]
    if s.endswith("ová"):
        b = s[:-3]
        for k in (b, b + "a", b[:-1] + "e" + b[-1:]):
            if k in masc: return k
        GUESSED.add((s, b)); return b
    if s.endswith("á"): return s[:-1] + "ý"
    return s
_CZ = "aábcčdďeéěfghiíjklmnňoópqrřsštťuúůvwxyýzž"
def sortkey(s):
    s = s.lower(); return [(_CZ.index(ch) if ch in _CZ else 99) for ch in s]
