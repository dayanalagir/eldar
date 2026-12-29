/* Десятый слой, тексты: театр (Леди Гага), ротонда времени («Доктор Кто»), вторые искры, дело, клуб.
   Песни и образы только упоминаются по названиям, строк из песен здесь нет. Факты о концерте: 12.12.2012, «Олимпийский», The Born This Way Ball. */
const EG2 = {
 hall:[80,57,"Билет на 12 декабря 2012 года","турне The Born This Way Ball","Москва, «Олимпийский». На обороте приписка: «Горло не щадить»."],
 lib:[96,50,"Дневник в синей обложке","«Доктору Кто»","На первой странице просьба: не читать вперёд. На второй: «Я же просила»."],
 common:[27,56,"Карты в масках","песне Poker Face","Вся колода улыбается одинаково. Угадать, у кого туз, не смог даже Рагнар."],
 green:[74,54,"Статуя, которой вчера не было","«Доктору Кто»","Каменный ангел закрыл лицо руками. Кажется, секунду назад он стоял дальше. Постарайся не моргать."],
 tower:[70,20,"Созвездие Бант","причёске-банту 2009 года","Два светлых крыла и узелок посередине. Загорается, если громко петь."],
 gym:[24,60,"Кровавая Мэри без капли спиртного","песне Bloody Mary","Томатный сок, соль, перец. Зелье танцует в стакане само, мешать не нужно."],
 pitch:[8,58,"Шарф длиной с поле","четвёртому Доктору","Вязальщице дали пряжи на выбор, а она извела всю. Так и носят."],
 market:[48,30,"Платье из мясной лавки","образу с премии MTV 2010 года","Висит в витрине. Ценник: «Не жарить. История моды»."],
 forest:[66,57,"Звуковая отвёртка","«Доктору Кто»","Застряла в коре. Открывает любые замки, но на дерево не действует."],
 lake:[25,52,"Светящаяся палочка для танцев","песне LoveGame","Русалки приняли её за новую работу мастера Орешника и просят ещё три."],
 hut:[12,58,"Пакетик мармеладок","четвёртому Доктору","Бран угощает всех, кто входит. Буран берёт зелёные."],
 inn:[84,60,"Рыбные палочки с заварным кремом","одиннадцатому Доктору","Марта внесла в меню один раз, ради одного гостя. Гость доел и попросил рецепт."],
 duel:[14,57,"Лошадь в доспехах","выезду на сцену в 2012 году","Стоит у стены и ждёт своего выхода. Доспехи начищены, взгляд концертный."],
 trophy:[80,54,"Часы, которые тикают дважды","«Доктору Кто»","У хозяина два сердца. Терапевт послушал и записал: «Вариант нормы»."],
 school:[4,58,"Парта с надписью Bad Kids","песне Bad Kids","Инспектор Пунктик исправил на Good Kids. Ночью надпись вернулась."],
 cab:[22,58,"Розовый журавлик из бумаги","платью-оригами с того самого турне","Из тысячи таких можно сшить наряд. Один уже есть."],
 yard:[86,60,"Жестяной пёс","«Доктору Кто»","Арчи обошёл его трижды, понюхал и решил: коллега."],
 cable:[42,60,"Мотоцикл у сугроба","песне Highway Unicorn","К рулю привязана грива. Номер: BTW-2012."],
 night:[26,55,"Телефон, который не берут","песне Telephone","Тридцать семь пропущенных. Доктор был на танцполе, то есть на обходе."],
 mail:[93,52,"Письмо из следующего вторника","«Доктору Кто»","Штемпель правильный, ошибся календарь. Внутри: «Ты справился. Подробностей не скажу»."],
 wand:[70,40,"Палочка, которая просится на сцену","клубу маленьких монстров","Орешник клянётся, что в сердцевине обычное перо. Палочка требует прожектор."],
 owls:[74,55,"Сова с билетом туда и обратно","«Доктору Кто»","Письмо доставила вчера. Отправят его завтра."],
 station:[36,52,"Расписание на вчера","«Доктору Кто»","Все поезда уже прибыли вовремя. Опоздать на них невозможно, успеть тоже."],
 gala:[88,55,"Место номер 2012","маленькому монстру из Нальчика","На кресле табличка: «Занято. Хозяин поёт»."],
 box:[88,56,"Табличка «Тяни на себя»","«Доктору Кто»","Дверь синей будки открывается внутрь. За шестьдесят лет никто не признался, что читал табличку."] };
for (const k in EG2) window.EGGS[k+"_2"]=EG2[k];
window.ROOMN.gala=["Театр в башне","Замок","Бархат, оркестровая яма и гардероб, где одно платье съедобное.",["gala","","За кулисы"]];
window.ROOMN.box=["Ротонда за шкафом","Замок","Дверца шкафа из Кабинета ведёт сюда. Внутри, разумеется, больше, чем снаружи.",["time","","К машине времени"]];
window.TALKS.lurex={ de:[["Willkommen! Welches Kostüm möchten Sie anprobieren?","Добро пожаловать! Какой костюм хотите примерить?",["Das silberne, bitte.","Der silberne Kostüm, bitte.","Ich bin silbern, bitte."],"Серебряный, пожалуйста."],["Waren Sie schon einmal auf einem großen Konzert?","Вы уже бывали на большом концерте?",["Ja, 2012 in Moskau. Es war der Wahnsinn!","Ja, ich bin 2012 ein Konzert.","Nein, ich war gestern morgen."],"Да, в 2012 году в Москве. Это было безумно круто!"],["Und wie ist Ihre Stimme heute?","И как сегодня ваш голос?",["Noch ein bisschen heiser.","Noch ein bisschen Heizung.","Meine Stimme ist zwei Meter."],"Ещё немного хриплый."]],
 en:[["Welcome! Which costume would you like to try on?","Добро пожаловать! Какой костюм хотите примерить?",["The silver one, please.","The silver ones is, please.","I am silver try, please."],"Серебряный, пожалуйста."],["Have you ever been to a really big concert?","Вы когда-нибудь были на большом концерте?",["Yes, in Moscow in 2012. It was insane!","Yes, I have been a concert in 2012 ago.","No, I am never go yesterday."],"Да, в Москве в 2012 году. Это было безумие!"],["And how's your voice today?","И как сегодня ваш голос?",["Still a bit hoarse.","Still a bit horse.","My voice is two metres."],"Ещё немного хриплый."]] };
window.CASES.push({ t:"Дело о пропавшем журавлике", need:12, ref:"Леди Гаге и её платью-оригами", intro:"Из театра в башне исчез бумажный журавлик. Без него платье из тысячи птиц не хочет выходить на сцену. Костюмер Люрекс рыдает блёстками. До концерта одна ночь.", s:[
 ["gala","der Vorhang","Ich bin rot und schwer. Hinter mir wartet die Show.","I am red and heavy. The show is waiting behind me.","Я красный и тяжёлый. За мной ждёт представление.","За занавесом розовая бумажная чешуйка и след маленькой лапы."],
 ["school","das Klavier","Ich habe schwarze und weiße Zähne, aber ich beiße nicht.","I have black and white teeth, but I never bite.","У меня чёрные и белые зубы, но я не кусаюсь.","На клавишах пыльца. Кто-то наигрывал здесь ночью и сбивался на одном месте."],
 ["pitch","das Schloss","Ich habe Türme und dicke Mauern. Früher wohnten hier Könige.","I have towers and thick walls. Kings used to live here.","У меня башни и толстые стены. Раньше здесь жили короли.","В бойнице застрял билет: «12.12.2012». Дата обведена сердечком."],
 ["box","die Uhr","Ich habe zwei Hände, aber keine Finger.","I have two hands but no fingers.","У меня две руки, но нет пальцев.","Журавлик сидит на стрелке и держит минуту до концерта. Он просто хотел, чтобы вечер не кончался. Ты пообещал ему бис, и он вернулся на платье."] ] });
/* Гардероб: загадка о наряде на двух языках. [немецкий, английский, верный ответ, неверные, справка] */
window.GALA = { dress:[
 ["Dieses Kleid ist aus Fleisch. Bitte nicht grillen!","This dress is made of meat. Please don't grill it!","Платье из сырого мяса",["Платье из бархата","Платье из мела"],"Премия MTV, сентябрь 2010 года. Позже наряд засушили и показали в музее."],
 ["Dieses Kleid besteht aus durchsichtigen Blasen.","This dress is made of transparent bubbles.","Платье из прозрачных пузырей",["Платье из бусин","Платье из стекла"],"2009 год. Настоящие пузыри не дожили бы до второй песни, поэтому они пластиковые."],
 ["Dieses Kleid ist aus Papier gefaltet, wie viele kleine Kraniche.","This dress is folded from paper, like lots of little cranes.","Платье-оригами",["Платье из перьев","Платье из газет"],"Его видели и в Москве, на том самом концерте."],
 ["Sie kam nicht in einem Kleid, sondern in einem Ei.","She didn't come in a dress but in an egg.","Прибытие в огромном яйце",["Прибытие на лебеде","Прибытие в карете"],"«Грэмми» 2011 года. Несли на руках, как завтрак императора."],
 ["Zu diesem Auftritt gehört ein Pferd in goldener Rüstung.","This entrance needs a horse in golden armour.","Выезд на коне в доспехах",["Выезд на мотоцикле","Полёт на канате"],"Так начинался The Born This Way Ball."],
 ["Ihre Haare sehen aus wie eine große Schleife.","Her hair looks like a big bow.","Причёска-бант",["Причёска-башня","Шляпа с вишнями"],"Бант целиком из волос. Парикмахеры до сих пор вздрагивают."] ],
 /* Песня по описанию нашими словами: [немецкий, английский, название, неверные] */
 song:[
 ["Niemand sieht an meinem Gesicht, welche Karten ich habe.","Nobody can tell from my face which cards I'm holding.","Poker Face",["Telephone","Hair"]],
 ["Diese Liebe tut mir nicht gut, aber ich will sie trotzdem.","This love isn't good for me, but I want it anyway.","Bad Romance",["Just Dance","Shallow"]],
 ["Hör auf, mich anzurufen, ich bin beschäftigt!","Stop calling me, I'm busy!","Telephone",["Paparazzi","Judas"]],
 ["Überall sind Fotografen, und einer lässt mich nicht in Ruhe.","There are photographers everywhere, and one won't leave me alone.","Paparazzi",["Alejandro","Poker Face"]],
 ["Ich habe meinen Schlüssel verloren, aber die Musik ist gut.","I've lost my keys, but the music is good.","Just Dance",["Bad Kids","Bloody Mary"]],
 ["So, wie ich geboren wurde, bin ich richtig.","I'm right just the way I came into the world.","Born This Way",["Bad Romance","Telephone"]],
 ["Wir schwimmen weg vom Ufer, ins tiefe Wasser.","We're swimming away from the shore, into deep water.","Shallow",["Just Dance","Paparazzi"]],
 ["Ich stehe ganz am Rand und bin nicht mehr weit vom großen Moment.","I'm standing right on the edge, close to the big moment.","The Edge of Glory",["Alejandro","Shallow"]] ],
 /* Вечер 2012 года: [рассказ, вопрос по-немецки, по-английски, перевод, ответы de, ответы en] первый ответ верный */
 night:[
 ["Москва, 12 декабря 2012 года. Мороз такой, что хрустят шнурки. У «Олимпийского» толпа в блёстках и пуховиках. Девушка с бантом на голове оборачивается к тебе.","Wie lange wartest du schon?","How long have you been waiting?","Давно ждёшь?",["Seit drei Stunden.","Vor drei Stunden lang.","In drei Stunden."],["For three hours.","Since three hours.","Three hours ago I wait."],"Уже три часа."],
 ["Двери открываются. Внутри тепло, темно, и кто-то продаёт воду по цене зелья. Свет гаснет. Весь зал вдыхает одновременно.","Siehst du die Burg auf der Bühne?","Can you see the castle on the stage?","Видишь замок на сцене?",["Ja, sie ist riesig!","Ja, es ist riesig ihn!","Ja, ich bin riesig!"],["Yes, it's huge!","Yes, it huge is!","Yes, I'm castle!"],"Да, он огромный!"],
 ["Ворота замка распахиваются. Из дыма выходит конь в доспехах. Человек рядом с тобой плачет и не стесняется.","Alles in Ordnung?","Are you all right?","Всё в порядке?",["Ja, ich weine vor Freude.","Ja, ich weine aus Kälte die Freude.","Nein, ich bin das Pferd."],["Yes, I'm crying with joy.","Yes, I cry at joyful.","No, I'm the horse."],"Да, я плачу от радости."],
 ["Начинается твоя самая любимая песня. Вокруг девятнадцать тысяч человек, и все поют. Ты терапевт, ты знаешь, что связки надо беречь.","Singst du mit?","Are you singing along?","Подпеваешь?",["Natürlich, so laut ich kann!","Natürlich, so laut wie ich kann nicht!","Ich mitsinge laut!"],["Of course, as loud as I can!","Of course, so loud than I can!","I singing loud!"],"Конечно, изо всех сил!"],
 ["Последняя песня, конфетти, свет. Никто не уходит. Все топают.","Was wollt ihr?","What do you want?","Чего вы хотите?",["Eine Zugabe!","Ein Ausgabe!","Eine Aufgabe!"],["An encore!","An anchor!","A homework!"],"Бис!"],
 ["Ночь, снег, метро. Голоса нет. Ты улыбаешься незнакомым людям, и они улыбаются в ответ, потому что у них такие же блёстки на щеках. Дома спрашивают, как прошло.","Wie war es?","How was it?","Ну как?",["Unvergesslich. Ich erzähle es dir morgen, ich bin heiser.","Vergesslich. Ich habe es dir morgen erzählt.","Unvergesslich, ich bin ein Konzert."],["Unforgettable. I'll tell you tomorrow, I've lost my voice.","Forgetful. I told you tomorrow.","Unforgettable, I am concert."],"Незабываемо. Расскажу завтра, я охрип."] ],
 /* Машина времени: год, рассказ, фраза с пропуском и три формы на каждом языке */
 time:[
 [1963,"Лондон, 23 ноября. По телевизору показывают первую серию «Доктора Кто». У экрана мало кто понимает, что это надолго.",["Damals ___ die erste Folge im Fernsehen.",["lief","läuft","wird laufen"],"Тогда по телевизору шла первая серия."],["The first episode ___ on TV that evening.",["was shown","is shown","will be shown"],"В тот вечер по телевизору показали первую серию."]],
 [1969,"Июль. Двое стоят на Луне, третий ждёт на орбите и варит себе кофе. Земля смотрит, не дыша.",["Zwei Menschen ___ auf dem Mond gelandet.",["sind","haben","werden"],"Два человека высадились на Луне."],["Two people ___ on the Moon.",["landed","have land","are landing tomorrow"],"Двое высадились на Луне."]],
 [1989,"Берлин, 9 ноября. Стена простояла двадцать восемь лет. Сегодня люди забираются на неё и обнимаются.",["Die Mauer war gefallen, und fremde Menschen ___ sich.",["umarmten","umarmen werden","umarmt"],"Стена пала, и незнакомые люди обнимались."],["The Wall had fallen, and strangers ___ each other.",["were hugging","hug tomorrow","hugs"],"Стена пала, и незнакомцы обнимались."]],
 [2012,"Москва, 12 декабря. На сцене «Олимпийского» замок. Где-то в толпе поёт будущий терапевт.",["Während sie sang, ___ er seine Stimme.",["verlor","verliert morgen","verloren"],"Пока она пела, он терял голос."],["While she was singing, he ___ his voice.",["was losing","loses tomorrow","lost be"],"Пока она пела, он терял голос."]],
 [2026,"Изумрудный. Дом растёт, Арчи руководит, на столе открыта эта страница.",["Eldar ___ gerade Deutsch.",["lernt","lernte morgen","gelernt"],"Эльдар сейчас учит немецкий."],["Eldar ___ right now.",["is studying","study","studied tomorrow"],"Эльдар сейчас занимается."]],
 [2031,"Будущее ещё не решено, но приборы показывают свет в окнах и немецкую книгу без словаря.",["In fünf Jahren ___ er wohl alles verstehen.",["wird","hat","war"],"Через пять лет он, наверное, будет понимать всё."],["In five years he ___ everything.",["will understand","understood","has understand"],"Через пять лет он будет понимать всё."]] ] };
window.galaVoice = l => { const i=l==="de"?0:1, g=window.GALA, o=[]; for (const d of g.dress) o.push(d[i]); for (const s of g.song) o.push(s[i]); for (const n of g.night) { o.push(n[1+i]); o.push(n[l==="de"?4:5][0]); } for (const t of g.time) { const x=t[2+i]; o.push(x[0].replace("___",x[1][0])); } for (const t of window.TALKS.lurex[l]) o.push(t[0],t[2][0]); for (const s of window.CASES[window.CASES.length-1].s) o.push(s[2+i]); return o; };
