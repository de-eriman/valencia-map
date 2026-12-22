// Что внутри: туалеты, планировка, фото. ok: 2 официальный источник, 1 отзывы или путеводители, 0 не подтверждено.
const INSIDE = {
 "cccc": {
  "wc": "Есть, по отзывам чистые. Этаж не указан, спроси на входе",
  "ok": 1,
  "plan": [
   "Бывший монастырь: готический и ренессансный дворы, вокруг них залы выставок",
   "Несколько этажей, есть лифт",
   "Есть тихая зона отдыха и шкафчики для вещей"
  ],
  "img": [
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Claustro_renacentista_del_convento_del_Carmen_de_Valencia_01.jpg/960px-Claustro_renacentista_del_convento_del_Carmen_de_Valencia_01.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Claustro_renacentista_del_convento_del_Carmen_de_Valencia_01.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Ренессансный двор"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Claustro_renacentista_del_convento_del_Carmen_de_Valencia_06.jpg/960px-Claustro_renacentista_del_convento_del_Carmen_de_Valencia_06.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Claustro_renacentista_del_convento_del_Carmen_de_Valencia_06.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Сад внутри двора"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Claustro_g%C3%B3tico_del_convento_del_Carmen_de_Valencia_14.jpg/960px-Claustro_g%C3%B3tico_del_convento_del_Carmen_de_Valencia_14.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Claustro_g%C3%B3tico_del_convento_del_Carmen_de_Valencia_14.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Готический двор"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Claustro_g%C3%B3tico_del_convento_del_Carmen_de_Valencia_01.jpg/960px-Claustro_g%C3%B3tico_del_convento_del_Carmen_de_Valencia_01.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Claustro_g%C3%B3tico_del_convento_del_Carmen_de_Valencia_01.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Галерея двора"
   }
  ]
 },
 "bellas": {
  "wc": "Этаж 0: два у коридора между двориком Вич и клуатром, ещё один у временных выставок. Этаж 1: у лестницы",
  "ok": 2,
  "plan": [
   "Этаж 0: круглый холл, справа шкафчики (монета 1 €), клуатр и дворик Вич, слева кафе и временные выставки, прямо живопись XV-XVI веков",
   "Этаж 1: живопись XVII-XIX веков",
   "Этаж 2: скульптура",
   "Этаж 3: XX век, Соролья"
  ],
  "svg": "bellas",
  "link": [
   "Официальный план музея, PDF",
   "https://museobellasartesvalencia.gva.es/documents/d/museo-de-bellas-artes-de-valencia/plano-museo-2026_eng"
  ],
  "img": [
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/C%C3%BApula_del_vest%C3%ADbulo_del_Museo_de_Bellas_Artes_de_Valencia_02.jpg/960px-C%C3%BApula_del_vest%C3%ADbulo_del_Museo_de_Bellas_Artes_de_Valencia_02.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:C%C3%BApula_del_vest%C3%ADbulo_del_Museo_de_Bellas_Artes_de_Valencia_02.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Круглый холл"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Claustro_del_Museo_de_Bellas_Artes_de_Valencia.jpg/960px-Claustro_del_Museo_de_Bellas_Artes_de_Valencia.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Claustro_del_Museo_de_Bellas_Artes_de_Valencia.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Клуатр с пальмами"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Museo_de_Bellas_Artes_-_Renaissance_Courtyard_of_former_Ambassador_Vich_Palace_-_Valencia_Spain.jpg/960px-Museo_de_Bellas_Artes_-_Renaissance_Courtyard_of_former_Ambassador_Vich_Palace_-_Valencia_Spain.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Museo_de_Bellas_Artes_-_Renaissance_Courtyard_of_former_Ambassador_Vich_Palace_-_Valencia_Spain.jpg",
    "by": "MCAE Consulting",
    "lic": "CC0",
    "c": "Дворик Вич"
   }
  ]
 },
 "cervero": {
  "wc": "Данных не нашёл, спроси на входе",
  "ok": 0,
  "plan": [
   "Крытый вход ведёт во внутренний двор",
   "В глубине двора лестница на верхние этажи",
   "Выставка приборов в выставочном зале, этаж не указан"
  ],
  "img": [
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Portada_del_Palau_de_Cerver%C3%B3%2C_Val%C3%A8ncia_02.jpg/960px-Portada_del_Palau_de_Cerver%C3%B3%2C_Val%C3%A8ncia_02.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Portada_del_Palau_de_Cerver%C3%B3,_Val%C3%A8ncia_02.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Вход"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Palacio_de_Cerver%C3%B3_AA.jpg/960px-Palacio_de_Cerver%C3%B3_AA.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Palacio_de_Cerver%C3%B3_AA.jpg",
    "by": "19Tarrestnom65",
    "lic": "CC BY-SA 4.0",
    "c": "Площадь перед дворцом"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Photo_Institute_1.JPG/960px-Photo_Institute_1.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Photo_Institute_1.JPG",
    "by": "IHMC",
    "lic": "CC BY-SA 4.0",
    "c": "Фасад"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Polar%C3%ADmetre%2C_col%C2%B7lecci%C3%B3_cientificom%C3%A8dica_de_la_Universitat_de_Val%C3%A8ncia%2C_palau_de_Cerver%C3%B3_02.jpg/960px-Polar%C3%ADmetre%2C_col%C2%B7lecci%C3%B3_cientificom%C3%A8dica_de_la_Universitat_de_Val%C3%A8ncia%2C_palau_de_Cerver%C3%B3_02.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Polar%C3%ADmetre,_col%C2%B7lecci%C3%B3_cientificom%C3%A8dica_de_la_Universitat_de_Val%C3%A8ncia,_palau_de_Cerver%C3%B3_02.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Прибор из коллекции"
   }
  ]
 },
 "prehistoria": {
  "wc": "Этаж 0: у временных выставок со стороны Guillem de Castro и в дальнем конце у лифта. Этаж 1: там же. Этаж 2: один в середине",
  "ok": 2,
  "plan": [
   "Пять внутренних дворов",
   "Этаж 0: вход с C/ Corona, магазин, кафе, временные выставки",
   "Этаж 1: библиотека и залы о городе и полях",
   "Этаж 2: залы о горах",
   "Есть бесплатный гардероб и шкафчики",
   "План только для L'ETNO, для Prehistòria отдельного не нашёл"
  ],
  "pic": [
   "https://letno.dival.es/sites/default/files/Im%C3%A1genes/museu/PLANOS%20DEFINITIVOS%20ENGL..png",
   "Официальный план L'ETNO: 3 и 4 это туалеты, 1 лифт, 2 лестница",
   "https://letno.dival.es/en/pagina/museum-building"
  ],
  "img": [
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/101_Centre_cultural_La_Benefic%C3%A8ncia_%28Val%C3%A8ncia%29%2C_pati.jpg/960px-101_Centre_cultural_La_Benefic%C3%A8ncia_%28Val%C3%A8ncia%29%2C_pati.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:101_Centre_cultural_La_Benefic%C3%A8ncia_(Val%C3%A8ncia),_pati.jpg",
    "by": "Enric",
    "lic": "CC BY-SA 4.0",
    "c": "Двор"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Centre_Cultural_la_Benefic%C3%A8ncia_02.JPG/960px-Centre_Cultural_la_Benefic%C3%A8ncia_02.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Centre_Cultural_la_Benefic%C3%A8ncia_02.JPG",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Здание с угла"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Centre_Cultural_la_Benefic%C3%A8ncia_01.JPG/960px-Centre_Cultural_la_Benefic%C3%A8ncia_01.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Centre_Cultural_la_Benefic%C3%A8ncia_01.JPG",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Главный вход"
   }
  ]
 },
 "militar": {
  "wc": "Этаж 0, точное место не указано. По отзывам чистые",
  "ok": 2,
  "plan": [
   "Этаж 0: 7 залов и внутренний двор с галереей",
   "Этаж 1: ещё 10 залов, наверх лестница и небольшой лифт"
  ],
  "img": [
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Museo_Hist%C3%B3rico_Militar_de_Valencia_01.JPG/960px-Museo_Hist%C3%B3rico_Militar_de_Valencia_01.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Museo_Hist%C3%B3rico_Militar_de_Valencia_01.JPG",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Вход"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Museo_Hist%C3%B3rico_Militar_de_Valencia_02.JPG/960px-Museo_Hist%C3%B3rico_Militar_de_Valencia_02.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Museo_Hist%C3%B3rico_Militar_de_Valencia_02.JPG",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Здание с улицы"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Museo_hist%C3%B3rico_militar%2C_Valencia%2C_Espa%C3%B1a%2C_2014-06-30%2C_DD_168.JPG/960px-Museo_hist%C3%B3rico_militar%2C_Valencia%2C_Espa%C3%B1a%2C_2014-06-30%2C_DD_168.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Museo_hist%C3%B3rico_militar,_Valencia,_Espa%C3%B1a,_2014-06-30,_DD_168.JPG",
    "by": "Diego Delso",
    "lic": "CC BY-SA 3.0",
    "c": "Танк из коллекции"
   }
  ]
 },
 "benlliure": {
  "wc": "Данных не нашёл, спроси на входе",
  "ok": 0,
  "plan": [
   "Вестибюль и жилые комнаты: зал Сорольи, столовая, спальня",
   "Сад и мастерская художника"
  ],
  "img": [
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/573_Casa_Museu_Benlliure_%28Val%C3%A8ncia%29%2C_vest%C3%ADbul_d%27entrada.jpg/960px-573_Casa_Museu_Benlliure_%28Val%C3%A8ncia%29%2C_vest%C3%ADbul_d%27entrada.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:573_Casa_Museu_Benlliure_(Val%C3%A8ncia),_vest%C3%ADbul_d%27entrada.jpg",
    "by": "Enric",
    "lic": "CC BY-SA 4.0",
    "c": "Вестибюль"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/576_Casa_Museu_Benlliure_%28Val%C3%A8ncia%29%2C_sala_Sorolla.jpg/960px-576_Casa_Museu_Benlliure_%28Val%C3%A8ncia%29%2C_sala_Sorolla.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:576_Casa_Museu_Benlliure_(Val%C3%A8ncia),_sala_Sorolla.jpg",
    "by": "Enric",
    "lic": "CC BY-SA 4.0",
    "c": "Зал Сорольи"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/583_Casa_Museu_Benlliure_%28Val%C3%A8ncia%29%2C_menjador.jpg/960px-583_Casa_Museu_Benlliure_%28Val%C3%A8ncia%29%2C_menjador.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:583_Casa_Museu_Benlliure_(Val%C3%A8ncia),_menjador.jpg",
    "by": "Enric",
    "lic": "CC BY-SA 4.0",
    "c": "Столовая"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/624_Casa_Museu_Benlliure_%28Val%C3%A8ncia%29%2C_estudi_del_pintor.jpg/960px-624_Casa_Museu_Benlliure_%28Val%C3%A8ncia%29%2C_estudi_del_pintor.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:624_Casa_Museu_Benlliure_(Val%C3%A8ncia),_estudi_del_pintor.jpg",
    "by": "Enric",
    "lic": "CC BY-SA 4.0",
    "c": "Мастерская"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/637_Casa_Museu_Benlliure_%28Val%C3%A8ncia%29%2C_part_posterior_de_la_casa_i_bust_de_J._Benlliure_Ortiz.jpg/960px-637_Casa_Museu_Benlliure_%28Val%C3%A8ncia%29%2C_part_posterior_de_la_casa_i_bust_de_J._Benlliure_Ortiz.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:637_Casa_Museu_Benlliure_(Val%C3%A8ncia),_part_posterior_de_la_casa_i_bust_de_J._Benlliure_Ortiz.jpg",
    "by": "Enric",
    "lic": "CC BY-SA 4.0",
    "c": "Задняя сторона дома"
   }
  ]
 },
 "monforte": {
  "wc": "У входа, на нижнем этаже дворца. Отзывы разные: от чистых до запущенных",
  "ok": 1,
  "plan": [
   "Старый партер: стриженые изгороди и статуи",
   "Новый партер: кипарисы, мирт и фонтаны",
   "Роща и длинная аллея с плющом и скамейками"
  ],
  "img": [
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Jard%C3%AD_de_Monfort_de_Val%C3%A8ncia%2C_palauet.JPG/960px-Jard%C3%AD_de_Monfort_de_Val%C3%A8ncia%2C_palauet.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Jard%C3%AD_de_Monfort_de_Val%C3%A8ncia,_palauet.JPG",
    "by": "Joanbanjo",
    "lic": "CC BY-SA 3.0",
    "c": "Дворец у входа"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Jard%C3%AD_de_Monfort%2C_Val%C3%A8ncia.JPG/960px-Jard%C3%AD_de_Monfort%2C_Val%C3%A8ncia.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Jard%C3%AD_de_Monfort,_Val%C3%A8ncia.JPG",
    "by": "Joanbanjo",
    "lic": "CC BY-SA 3.0",
    "c": "Аллея с плющом"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Est%C3%A0tues_del_jard%C3%AD_de_Montfort%2C_Val%C3%A8ncia.JPG/960px-Est%C3%A0tues_del_jard%C3%AD_de_Montfort%2C_Val%C3%A8ncia.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Est%C3%A0tues_del_jard%C3%AD_de_Montfort,_Val%C3%A8ncia.JPG",
    "by": "Joanbanjo",
    "lic": "CC BY-SA 3.0",
    "c": "Статуи"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Font_de_Posid%C3%B3_o_Nept%C3%BA%2C_jardins_de_Monfort_de_Val%C3%A8ncia.jpg/960px-Font_de_Posid%C3%B3_o_Nept%C3%BA%2C_jardins_de_Monfort_de_Val%C3%A8ncia.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Font_de_Posid%C3%B3_o_Nept%C3%BA,_jardins_de_Monfort_de_Val%C3%A8ncia.jpg",
    "by": "Joanbanjo",
    "lic": "CC BY-SA 4.0",
    "c": "Фонтан"
   }
  ]
 },
 "pilarfaus": {
  "wc": "За внутренней стеной здания, рядом с лестницей, с ходу не видно. Перед закрытием их моют, иди раньше",
  "ok": 1,
  "plan": [
   "Здание в форме креста: колонны, в центре купол",
   "Два этажа, лестница тоже за внутренней стеной",
   "С едой и напитками нельзя"
  ],
  "img": [
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Biblioteca_P%C3%BAblica_Pilar_Faus%2C_Valencia_08.jpg/960px-Biblioteca_P%C3%BAblica_Pilar_Faus%2C_Valencia_08.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Biblioteca_P%C3%BAblica_Pilar_Faus,_Valencia_08.jpg",
    "by": "Simon Burchell",
    "lic": "CC BY-SA 4.0",
    "c": "Главный зал"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Biblioteca_P%C3%BAblica_de_Val%C3%A8ncia%2C_interior._Antic_Hospital_General_de_la_ciutat.JPG/960px-Biblioteca_P%C3%BAblica_de_Val%C3%A8ncia%2C_interior._Antic_Hospital_General_de_la_ciutat.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Biblioteca_P%C3%BAblica_de_Val%C3%A8ncia,_interior._Antic_Hospital_General_de_la_ciutat.JPG",
    "by": "Joanbanjo",
    "lic": "CC BY-SA 3.0",
    "c": "Полки и окна"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Biblioteca_P%C3%BAblica_Pilar_Faus%2C_Valencia_07.jpg/960px-Biblioteca_P%C3%BAblica_Pilar_Faus%2C_Valencia_07.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Biblioteca_P%C3%BAblica_Pilar_Faus,_Valencia_07.jpg",
    "by": "Simon Burchell",
    "lic": "CC BY-SA 4.0",
    "c": "Купол"
   }
  ]
 },
 "cervello": {
  "wc": "По данным 2017 года два на нижнем этаже, сейчас не подтверждено",
  "ok": 0,
  "plan": [
   "Внизу выставки об истории дворца и городском архиве",
   "Парадные комнаты: бальный зал, салоны, старинная библиотека"
  ],
  "img": [
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Palau_de_Cervell%C3%B3%2C_Val%C3%A8ncia.JPG/960px-Palau_de_Cervell%C3%B3%2C_Val%C3%A8ncia.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Palau_de_Cervell%C3%B3,_Val%C3%A8ncia.JPG",
    "by": "Joanbanjo",
    "lic": "CC BY-SA 3.0",
    "c": "Фасад"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Sal%C3%B3n_de_baile_del_palacio_de_Cervell%C3%B3_01.jpg/960px-Sal%C3%B3n_de_baile_del_palacio_de_Cervell%C3%B3_01.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Sal%C3%B3n_de_baile_del_palacio_de_Cervell%C3%B3_01.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Бальный зал"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Biblioteca_Serrano_Morales_del_Palacio_de_Cervell%C3%B3%2C_Valencia_01.jpg/960px-Biblioteca_Serrano_Morales_del_Palacio_de_Cervell%C3%B3%2C_Valencia_01.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Biblioteca_Serrano_Morales_del_Palacio_de_Cervell%C3%B3,_Valencia_01.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Библиотека"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Sal%C3%B3n_alfonsino_del_Palacio_de_Cervell%C3%B3%2C_Valencia_01.jpg/960px-Sal%C3%B3n_alfonsino_del_Palacio_de_Cervell%C3%B3%2C_Valencia_01.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Sal%C3%B3n_alfonsino_del_Palacio_de_Cervell%C3%B3,_Valencia_01.jpg",
    "by": "Dorieo",
    "lic": "CC BY-SA 4.0",
    "c": "Салон"
   }
  ]
 },
 "octubre": {
  "wc": "В подвале, для посетителей открыты",
  "ok": 1,
  "plan": [
   "У входа книжный, дальше двор с галереями под стеклянной крышей",
   "Кафе и выставочный зал",
   "Старинный лифт"
  ],
  "img": [
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Planta_baixa_de_l%27Octubre_Centre_de_Cultura_Contempor%C3%A0nia%2C_Val%C3%A8ncia.JPG/960px-Planta_baixa_de_l%27Octubre_Centre_de_Cultura_Contempor%C3%A0nia%2C_Val%C3%A8ncia.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Planta_baixa_de_l%27Octubre_Centre_de_Cultura_Contempor%C3%A0nia,_Val%C3%A8ncia.JPG",
    "by": "Joanbanjo",
    "lic": "CC BY-SA 4.0",
    "c": "Первый этаж"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Galeries_del_pati_de_l%27Octubre_Centre_de_Cultura_Contempor%C3%A0nia%2C_Val%C3%A8ncia.JPG/960px-Galeries_del_pati_de_l%27Octubre_Centre_de_Cultura_Contempor%C3%A0nia%2C_Val%C3%A8ncia.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Galeries_del_pati_de_l%27Octubre_Centre_de_Cultura_Contempor%C3%A0nia,_Val%C3%A8ncia.JPG",
    "by": "Joanbanjo",
    "lic": "CC BY-SA 4.0",
    "c": "Галереи двора"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Sala_d%27exposicions_de_l%27Octubre_Centre_de_Cultura_Contempor%C3%A0nia_de_Val%C3%A8ncia.JPG/960px-Sala_d%27exposicions_de_l%27Octubre_Centre_de_Cultura_Contempor%C3%A0nia_de_Val%C3%A8ncia.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Sala_d%27exposicions_de_l%27Octubre_Centre_de_Cultura_Contempor%C3%A0nia_de_Val%C3%A8ncia.JPG",
    "by": "Joanbanjo",
    "lic": "CC BY-SA 4.0",
    "c": "Выставочный зал"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Octubre_Llibreria.jpg/960px-Octubre_Llibreria.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Octubre_Llibreria.jpg",
    "by": "Felivet",
    "lic": "Public domain",
    "c": "Книжный"
   }
  ]
 },
 "historia": {
  "wc": "Этаж 0, есть адаптированный. По отзывам чистые",
  "ok": 2,
  "plan": [
   "Весь музей на одном этаже, в бывшем водохранилище с кирпичными арками",
   "Зал с видео, библиотека и кафе"
  ],
  "img": [
   {
    "u": "https://upload.wikimedia.org/wikipedia/commons/6/60/Hall_entrada.jpg",
    "p": "https://commons.wikimedia.org/wiki/File:Hall_entrada.jpg",
    "by": "Josep-Manel Vert",
    "lic": "Public domain",
    "c": "Кирпичные арки"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Interior_del_Museo_de_Historia_de_Valencia_02.JPG/960px-Interior_del_Museo_de_Historia_de_Valencia_02.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Interior_del_Museo_de_Historia_de_Valencia_02.JPG",
    "by": "19Tarrestnom65",
    "lic": "CC BY-SA 4.0",
    "c": "Залы"
   },
   {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Interior_del_Museo_de_Historia_de_Valencia_05.JPG/960px-Interior_del_Museo_de_Historia_de_Valencia_05.JPG",
    "p": "https://commons.wikimedia.org/wiki/File:Interior_del_Museo_de_Historia_de_Valencia_05.JPG",
    "by": "19Tarrestnom65",
    "lic": "CC BY-SA 4.0",
    "c": "Свод"
   }
  ]
 }
};
const SCHEME = { bellas: "<svg viewBox=\"10 20 475 500\" role=\"img\" aria-label=\"Схема этажа 0 музея Bellas Artes\" font-family=\"inherit\"><rect x=\"262\" y=\"40\" width=\"66\" height=\"308\" rx=\"4\" fill=\"#2b303b\" stroke=\"#6b7488\" stroke-width=\"2\"/><rect x=\"334\" y=\"40\" width=\"78\" height=\"206\" rx=\"4\" fill=\"#2b303b\" stroke=\"#6b7488\" stroke-width=\"2\"/><text x=\"300\" y=\"200\" font-size=\"16\" fill=\"#e8ecf3\" text-anchor=\"middle\" transform=\"rotate(-90 300 200)\">Живопись XV-XVI</text><text x=\"373\" y=\"150\" font-size=\"15\" fill=\"#e8ecf3\" text-anchor=\"middle\" >Залы 4-8</text><rect x=\"180\" y=\"160\" width=\"56\" height=\"192\" rx=\"4\" fill=\"#2b303b\" stroke=\"#6b7488\" stroke-width=\"2\"/><text x=\"213\" y=\"256\" font-size=\"15\" fill=\"#e8ecf3\" text-anchor=\"middle\" transform=\"rotate(-90 213 256)\">Зал Joanes</text><rect x=\"98\" y=\"250\" width=\"50\" height=\"102\" rx=\"4\" fill=\"#2b303b\" stroke=\"#6b7488\" stroke-width=\"2\"/><text x=\"128\" y=\"301\" font-size=\"15\" fill=\"#e8ecf3\" text-anchor=\"middle\" transform=\"rotate(-90 128 301)\">Ribalta</text><rect x=\"22\" y=\"285\" width=\"70\" height=\"92\" rx=\"4\" fill=\"#2b303b\" stroke=\"#6b7488\" stroke-width=\"2\"/><text x=\"57\" y=\"336\" font-size=\"12\" fill=\"#e8ecf3\" text-anchor=\"middle\" >Аудитория</text><rect x=\"98\" y=\"356\" width=\"138\" height=\"30\" rx=\"4\" fill=\"#2b303b\" stroke=\"#6b7488\" stroke-width=\"2\"/><text x=\"167\" y=\"376\" font-size=\"12\" fill=\"#e8ecf3\" text-anchor=\"middle\" >Временные выставки</text><rect x=\"344\" y=\"250\" width=\"86\" height=\"66\" rx=\"4\" fill=\"#22452f\" stroke=\"#6b7488\" stroke-width=\"2\"/><text x=\"387\" y=\"280\" font-size=\"14\" fill=\"#e8ecf3\" text-anchor=\"middle\" >Дворик</text><text x=\"387\" y=\"298\" font-size=\"14\" fill=\"#e8ecf3\" text-anchor=\"middle\" >Вич</text><rect x=\"434\" y=\"250\" width=\"40\" height=\"66\" rx=\"4\" fill=\"#2b303b\" stroke=\"#6b7488\" stroke-width=\"2\"/><text x=\"454\" y=\"280\" font-size=\"12\" fill=\"#e8ecf3\" text-anchor=\"middle\" >Лифт</text><text x=\"454\" y=\"297\" font-size=\"15\" fill=\"#e8ecf3\" text-anchor=\"middle\" >↕</text><rect x=\"344\" y=\"320\" width=\"130\" height=\"30\" rx=\"4\" fill=\"#2b303b\" stroke=\"#6b7488\" stroke-width=\"2\"/><rect x=\"344\" y=\"354\" width=\"130\" height=\"120\" rx=\"4\" fill=\"#22452f\" stroke=\"#6b7488\" stroke-width=\"2\"/><text x=\"409\" y=\"410\" font-size=\"17\" fill=\"#e8ecf3\" text-anchor=\"middle\" >Клуатр</text><text x=\"409\" y=\"432\" font-size=\"12\" fill=\"#e8ecf3\" text-anchor=\"middle\" >двор с пальмами</text><path d=\"M264 352h52l28 28v56l-28 28h-52l-28-28v-56z\" fill=\"#3a404d\" stroke=\"#6b7488\" stroke-width=\"2\"/><text x=\"290\" y=\"398\" font-size=\"17\" fill=\"#e8ecf3\" text-anchor=\"middle\" >Холл</text><text x=\"290\" y=\"416\" font-size=\"12\" fill=\"#e8ecf3\" text-anchor=\"middle\" >инфо</text><text x=\"318\" y=\"374\" font-size=\"10\" fill=\"#e8ecf3\" text-anchor=\"middle\" >шкаф-</text><text x=\"320\" y=\"385\" font-size=\"10\" fill=\"#e8ecf3\" text-anchor=\"middle\" >чики</text><rect x=\"130\" y=\"398\" width=\"100\" height=\"46\" rx=\"4\" fill=\"#2b303b\" stroke=\"#6b7488\" stroke-width=\"2\"/><text x=\"180\" y=\"427\" font-size=\"15\" fill=\"#e8ecf3\" text-anchor=\"middle\" >Кафе</text><g><rect x=\"147\" y=\"306\" width=\"34\" height=\"24\" rx=\"6\" fill=\"#3b82f6\"/><text x=\"164\" y=\"324\" font-size=\"15\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">WC</text></g><g><rect x=\"351\" y=\"323\" width=\"34\" height=\"24\" rx=\"6\" fill=\"#3b82f6\"/><text x=\"368\" y=\"341\" font-size=\"15\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">WC</text></g><g><rect x=\"421\" y=\"323\" width=\"34\" height=\"24\" rx=\"6\" fill=\"#3b82f6\"/><text x=\"438\" y=\"341\" font-size=\"15\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">WC</text></g><text x=\"290\" y=\"490\" font-size=\"16\" fill=\"#4ade80\" text-anchor=\"middle\" >▲</text><text x=\"290\" y=\"508\" font-size=\"15\" fill=\"#4ade80\" text-anchor=\"middle\" >Вход</text><text x=\"80\" y=\"424\" font-size=\"14\" fill=\"#4ade80\" text-anchor=\"middle\" >▶</text><text x=\"66\" y=\"444\" font-size=\"12\" fill=\"#4ade80\" text-anchor=\"middle\" >Вход без</text><text x=\"66\" y=\"458\" font-size=\"12\" fill=\"#4ade80\" text-anchor=\"middle\" >ступеней</text></svg>" };
