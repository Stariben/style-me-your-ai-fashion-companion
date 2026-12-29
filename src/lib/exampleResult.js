// Fictional sample shown to visitors before sign-up. All images are AI-generated.
const BASE = 'https://media.base44.com/images/public/69c1a602ac220e242945c724/';

export const EXAMPLE_IMAGES = {
  person: `${BASE}22b2cb3be0fb662b42d827e276bf61db_generated_image.png`,
  outfit: `${BASE}73f16998a385e2824cfb8f3dd911d888_generated_image.png`,
  generated: `${BASE}88a48797b1ea286c288eda1e3d4892ef_generated_image.png`,
};

// [verdict, pro 1, pro 2, con, tip 1, tip 2, [name, reason] x 3]
const TEXTS = {
  fr: ['Très belle harmonie', 'Le vert émeraude réchauffe votre teint.', 'La coupe portefeuille souligne la taille.', 'Le satin marque facilement les plis.', 'Ajoutez des bijoux dorés discrets.', 'Des sandales nude allongent la silhouette.', ['Sandales à talons nude', 'Elles prolongent la jambe.'], ['Boucles d’oreilles dorées', 'Elles font écho à votre carnation chaude.'], ['Blazer ivoire', 'Il structure la tenue pour le travail.']],
  en: ['A lovely match', 'Emerald green warms your complexion.', 'The wrap cut highlights the waist.', 'Satin creases easily.', 'Add delicate gold jewellery.', 'Nude sandals lengthen the silhouette.', ['Nude heeled sandals', 'They lengthen the leg.'], ['Gold earrings', 'They echo your warm skin tone.'], ['Ivory blazer', 'It structures the look for work.']],
  es: ['Una gran armonía', 'El verde esmeralda da calidez a tu piel.', 'El corte cruzado marca la cintura.', 'El satén se arruga con facilidad.', 'Añade joyas doradas discretas.', 'Unas sandalias nude estilizan la figura.', ['Sandalias de tacón nude', 'Alargan la pierna.'], ['Pendientes dorados', 'Acompañan tu tono cálido.'], ['Blazer marfil', 'Estructura el look para el trabajo.']],
  ru: ['Отличное сочетание', 'Изумрудный цвет освежает тон кожи.', 'Крой с запахом подчёркивает талию.', 'Атлас легко мнётся.', 'Добавьте тонкие золотые украшения.', 'Бежевые босоножки вытягивают силуэт.', ['Бежевые босоножки на каблуке', 'Они визуально удлиняют ноги.'], ['Золотые серьги', 'Сочетаются с тёплым тоном кожи.'], ['Жакет цвета слоновой кости', 'Делает образ деловым.']],
  zh: ['非常和谐的搭配', '祖母绿让肤色更显温暖。', '裹身剪裁突出腰线。', '缎面容易起皱。', '搭配精致的金色首饰。', '裸色凉鞋拉长身形。', ['裸色高跟凉鞋', '视觉上拉长腿部。'], ['金色耳环', '呼应您的暖色肤调。'], ['象牙白西装外套', '让造型更适合职场。']],
  pt: ['Uma ótima harmonia', 'O verde esmeralda aquece o tom da pele.', 'O corte traçado realça a cintura.', 'O cetim vinca com facilidade.', 'Junte joias douradas discretas.', 'Sandálias nude alongam a silhueta.', ['Sandálias de salto nude', 'Alongam a perna.'], ['Brincos dourados', 'Combinam com o seu tom quente.'], ['Blazer marfim', 'Estrutura o look para o trabalho.']],
};

const QUERIES = ['nude heeled sandals', 'gold earrings women', 'ivory blazer women'];

export function exampleResult(lang) {
  const [verdict, pro1, pro2, con, tip1, tip2, ...items] = TEXTS[lang] || TEXTS.fr;
  return {
    match_score: 9,
    verdict,
    pros: [pro1, pro2],
    cons: [con],
    styling_tips: [tip1, tip2],
    suggestions: items.map(([name, reason], i) => ({ name, reason, search_query: QUERIES[i] })),
  };
}