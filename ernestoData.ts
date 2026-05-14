export interface ErnestoChallenge {
  id: string;
  situation: string;
  context: string;
  question: string;
  options: { text: string; correct: boolean; value: string }[];
  explanation: string;
  type: 'saber' | 'conocer';
}

export const ERNESTO_DATA: ErnestoChallenge[] = [
  {
    id: "e1",
    situation: "Գրադարանում",
    context: "Էռնեստոն գտել է մի գիրք Իսպանիայի պատմության մասին:",
    question: "Էռնեստոն գիտի Իսպանիայի բոլոր թագավորների անունները (փաստեր):",
    options: [
      { text: "Ernesto sabe los nombres", value: "sabe", correct: true },
      { text: "Ernesto conoce los nombres", value: "conoce", correct: false }
    ],
    explanation: "Saber-ը օգտագործվում է փաստերի և տեղեկատվության համար:",
    type: 'saber'
  },
  {
    id: "e2",
    situation: "Օդանավակայանում",
    context: "Էռնեստոն հանդիպում է իր հին ընկերոջը:",
    question: "Էռնեստոն ճանաչում է այդ մարդուն (ծանոթություն):",
    options: [
      { text: "Ernesto sabe a ese hombre", value: "sabe", correct: false },
      { text: "Ernesto conoce a ese hombre", value: "conoce", correct: true }
    ],
    explanation: "Conocer-ը օգտագործվում է մարդկանց ճանաչելու համար:",
    type: 'conocer'
  },
  {
    id: "e3",
    situation: "Սրճարանում",
    context: "Էռնեստոն պատվիրում է սուրճ և ուզում է վճարել:",
    question: "Նա գիտի, թե որքան արժե սուրճը (տեղեկություն):",
    options: [
      { text: "Él sabe cuánto cuesta", value: "sabe", correct: true },
      { text: "Él conoce cuánto cuesta", value: "conoce", correct: false }
    ],
    explanation: "Գիտենալ գինը կամ քանակը՝ Saber:",
    type: 'saber'
  },
  {
    id: "e4",
    situation: "Մադրիդի փողոցներում",
    context: "Էռնեստոն քայլում է քաղաքով:",
    question: "Նա լավ ճանաչում է Մադրիդը (ծանոթ է վայրին):",
    options: [
      { text: "Él sabe Madrid", value: "sabe", correct: false },
      { text: "Él conoce Madrid", value: "conoce", correct: true }
    ],
    explanation: "Վայրերին ծանոթ լինելու համար օգտագործում ենք Conocer:",
    type: 'conocer'
  },
  {
    id: "e5",
    situation: "Դաշնամուրի մոտ",
    context: "Էռնեստոն նստում է նվագելու:",
    question: "Էռնեստոն գիտի դաշնամուր նվագել (հմտություն):",
    options: [
      { text: "Ernesto sabe tocar el piano", value: "sabe", correct: true },
      { text: "Ernesto conoce tocar el piano", value: "conoce", correct: false }
    ],
    explanation: "Ինչ-որ բան անել իմանալը (հմտություն)՝ Saber + Infinitive:",
    type: 'saber'
  },
  {
    id: "e6",
    situation: "Ցուցահանդեսում",
    context: "Էռնեստոն նայում է Պիկասոյի նկարներին:",
    question: "Նա ճանաչում է Պիկասոյի արվեստը (ծանոթ է):",
    options: [
      { text: "Él sabe el arte de Picasso", value: "sabe", correct: false },
      { text: "Él conoce el arte de Picasso", value: "conoce", correct: true }
    ],
    explanation: "Արվեստին կամ աշխատանքին ծանոթ լինելը՝ Conocer:",
    type: 'conocer'
  },
  {
    id: "e7",
    situation: "Համակարգչի դիմաց",
    context: "Էռնեստոն ծրագրավորում է:",
    question: "Նա գիտի Python լեզուն (փաստացի գիտելիք):",
    options: [
      { text: "Él sabe Python", value: "sabe", correct: true },
      { text: "Él conoce Python", value: "conoce", correct: false }
    ],
    explanation: "Լեզուներ կամ տեխնիկական գիտելիքներ՝ Saber (երբեմն Conocer, բայց Saber-ը շեշտում է գիտելիքը):",
    type: 'saber'
  },
  {
    id: "e8",
    situation: "Ռեստորանում",
    context: "Էռնեստոն փորձում է նոր ուտեստ:",
    question: "Նա ճանաչում է այս համը (ծանոթ է):",
    options: [
      { text: "Él sabe este sabor", value: "sabe", correct: false },
      { text: "Él conoce este sabor", value: "conoce", correct: true }
    ],
    explanation: "Համերին կամ զգացողություններին ծանոթ լինելը՝ Conocer:",
    type: 'conocer'
  },
  {
    id: "e9",
    situation: "Դասարանում",
    context: "Ուսուցիչը հարց է տալիս:",
    question: "Էռնեստոն գիտի պատասխանը (ինֆորմացիա):",
    options: [
      { text: "Ernesto sabe la respuesta", value: "sabe", correct: true },
      { text: "Ernesto conoce la respuesta", value: "conoce", correct: false }
    ],
    explanation: "Պատասխանն իմանալը մաքուր ինֆորմացիա է՝ Saber:",
    type: 'saber'
  },
  {
    id: "e10",
    situation: "Երեկույթին",
    context: "Էռնեստոն տեսնում է մի աղջկա:",
    question: "Նա ցանկանում է ճանաչել նրան (ծանոթանալ):",
    options: [
      { text: "Quiere saberla", value: "saber", correct: false },
      { text: "Quiere conocerla", value: "conocer", correct: true }
    ],
    explanation: "Մարդկանց հետ ծանոթանալը՝ Conocer:",
    type: 'conocer'
  },
  {
    id: "e11",
    situation: "Լողավազանում",
    context: "Էռնեստոն պատրաստվում է թռչել ջուրը:",
    question: "Նա գիտի լողալ (հմտություն):",
    options: [
      { text: "Él sabe nadar", value: "sabe", correct: true },
      { text: "Él conoce nadar", value: "conoce", correct: false }
    ],
    explanation: "Լողալ իմանալը հմտություն է՝ Saber:",
    type: 'saber'
  },
  {
    id: "e12",
    situation: "Կինոթատրոնում",
    context: "Էռնեստոն դիտում է մի նոր ֆիլմ:",
    question: "Նա չճանաչեց դերասանին (չծանոթացավ):",
    options: [
      { text: "No sabe al actor", value: "sabe", correct: false },
      { text: "No conoce al actor", value: "conoce", correct: true }
    ],
    explanation: "Դերասանին կամ հանրահայտ մարդուն ճանաչելը՝ Conocer:",
    type: 'conocer'
  },
  {
    id: "e13",
    situation: "Գաղտնի սենյակում",
    context: "Էռնեստոն գտավ գաղտնի կոդը:",
    question: "Հիմա նա գիտի գաղտնաբառը (ինֆորմացիա):",
    options: [
      { text: "Él sabe la contraseña", value: "sabe", correct: true },
      { text: "Él conoce la contraseña", value: "conoce", correct: false }
    ],
    explanation: "Գաղտնաբառը կամ կոդը տեղեկատվություն է՝ Saber:",
    type: 'saber'
  },
  {
    id: "e14",
    situation: "Գինու մառանում",
    context: "Էռնեստոն վինոյի մասնագետ է:",
    question: "Նա լավ ճանաչում է իսպանական գինիները (ծանոթ է):",
    options: [
      { text: "Él sabe los vinos", value: "sabe", correct: false },
      { text: "Él conoce los vinos", value: "conoce", correct: true }
    ],
    explanation: "Ապրանքներին կամ տեսակներին ծանոթ լինելը՝ Conocer:",
    type: 'conocer'
  },
  {
    id: "e15",
    situation: "Ժամացույցի մոտ",
    context: "Էռնեստոն նայում է ժամին:",
    question: "Նա գիտի ժամը (տեղեկություն):",
    options: [
      { text: "Él sabe qué hora es", value: "sabe", correct: true },
      { text: "Él conoce qué hora es", value: "conoce", correct: false }
    ],
    explanation: "Ժամը կամ ամսաթիվն իմանալը՝ Saber:",
    type: 'saber'
  }
];
