// Texts for the analysis, result, wardrobe and example screens.
const KEYS = [
  'errorGeneric', 'errorPhotos', 'retry', 'missingPerson', 'missingOutfit',
  'download', 'share', 'downloadError', 'savePhoto', 'photoSaved', 'saveError',
  'tipsTitle', 'tipFull', 'tipLight', 'tipOutfit',
  'favorite', 'inFavorites', 'occasion', 'occ_none', 'occ_casual', 'occ_work', 'occ_evening', 'occ_sport', 'occ_special',
  'allOccasions', 'favoritesOnly', 'sortDate', 'sortScore', 'noMatch',
  'seeExample', 'exampleTitle', 'exampleNote', 'tryMine', 'errorDailyLimit',
];

const VALUES = {
  fr: [
    "L'analyse a échoué. Réessayez.", 'Photos non reconnues : ajoutez une photo de vous et une photo d’un vêtement. Votre crédit est remboursé.', 'Réessayer', 'Il manque votre photo.', 'Il manque la photo de la tenue.',
    'Télécharger la tenue', 'Partager', 'Le téléchargement a échoué.', 'Mémoriser ma photo', 'Photo mémorisée (retirer)', "L'enregistrement a échoué.",
    'Conseils pour de meilleures photos', 'En pied, de face, bras le long du corps.', 'Lumière naturelle et fond simple.', 'Un seul vêtement, bien visible et à plat ou porté.',
    'Ajouter aux favoris', 'Dans vos favoris', 'Occasion', 'Sans occasion', 'Décontracté', 'Travail', 'Soirée', 'Sport', 'Événement spécial',
    'Toutes les occasions', 'Favoris', 'Plus récents', 'Meilleurs scores', 'Aucune tenue ne correspond à ces filtres.',
    'Voir un exemple de résultat', 'Exemple de résultat', 'Exemple fictif : images générées par IA.', 'Essayer avec mes photos', "Le quota gratuit du jour est atteint. Revenez demain.",
  ],
  en: [
    'The analysis failed. Please try again.', 'Photos not recognised: add a photo of yourself and one of a garment. Your credit was refunded.', 'Try again', 'Your photo is missing.', 'The outfit photo is missing.',
    'Download outfit', 'Share', 'Download failed.', 'Remember my photo', 'Photo remembered (remove)', 'Saving failed.',
    'Tips for better photos', 'Full length, facing the camera, arms by your sides.', 'Natural light and a plain background.', 'One garment, clearly visible, laid flat or worn.',
    'Add to favourites', 'In your favourites', 'Occasion', 'No occasion', 'Casual', 'Work', 'Evening', 'Sport', 'Special event',
    'All occasions', 'Favourites', 'Most recent', 'Best scores', 'No outfit matches these filters.',
    'See an example result', 'Example result', 'Fictional example: AI-generated images.', 'Try with my photos', "Today's free quota has been reached. Please come back tomorrow.",
  ],
  es: [
    'El análisis ha fallado. Inténtalo de nuevo.', 'Fotos no reconocidas: añade una foto tuya y otra de una prenda. Se te ha devuelto el crédito.', 'Reintentar', 'Falta tu foto.', 'Falta la foto de la prenda.',
    'Descargar el look', 'Compartir', 'La descarga ha fallado.', 'Recordar mi foto', 'Foto recordada (quitar)', 'No se pudo guardar.',
    'Consejos para mejores fotos', 'Cuerpo entero, de frente, brazos a los lados.', 'Luz natural y fondo sencillo.', 'Una sola prenda, bien visible, extendida o puesta.',
    'Añadir a favoritos', 'En tus favoritos', 'Ocasión', 'Sin ocasión', 'Informal', 'Trabajo', 'Noche', 'Deporte', 'Evento especial',
    'Todas las ocasiones', 'Favoritos', 'Más recientes', 'Mejores puntuaciones', 'Ningún look coincide con estos filtros.',
    'Ver un ejemplo de resultado', 'Ejemplo de resultado', 'Ejemplo ficticio: imágenes generadas por IA.', 'Probar con mis fotos', 'Se ha alcanzado el cupo gratuito de hoy. Vuelve mañana.',
  ],
  ru: [
    'Анализ не удался. Попробуйте ещё раз.', 'Фото не распознаны: добавьте своё фото и фото одежды. Кредит возвращён.', 'Повторить', 'Не хватает вашего фото.', 'Не хватает фото одежды.',
    'Скачать образ', 'Поделиться', 'Не удалось скачать.', 'Запомнить моё фото', 'Фото запомнено (удалить)', 'Не удалось сохранить.',
    'Как сделать фото лучше', 'В полный рост, лицом к камере, руки вдоль тела.', 'Естественный свет и простой фон.', 'Одна вещь, хорошо видна, на плоскости или на человеке.',
    'В избранное', 'В избранном', 'Повод', 'Без повода', 'Повседневный', 'Работа', 'Вечер', 'Спорт', 'Особый случай',
    'Все поводы', 'Избранное', 'Сначала новые', 'Лучшие оценки', 'Нет образов по этим фильтрам.',
    'Посмотреть пример результата', 'Пример результата', 'Вымышленный пример: изображения созданы ИИ.', 'Попробовать с моими фото', 'Бесплатный лимит на сегодня исчерпан. Возвращайтесь завтра.',
  ],
  zh: [
    '分析失败，请重试。', '无法识别照片：请添加您本人的照片和一张服装照片。额度已退还。', '重试', '缺少您的照片。', '缺少服装照片。',
    '下载造型', '分享', '下载失败。', '记住我的照片', '照片已记住（移除）', '保存失败。',
    '拍出更好照片的建议', '全身、正面、双臂自然下垂。', '自然光线，简洁背景。', '单件服装，清晰可见，平铺或穿着。',
    '加入收藏', '已收藏', '场合', '未设场合', '休闲', '工作', '晚宴', '运动', '特殊活动',
    '所有场合', '收藏', '最新', '最高分', '没有符合筛选条件的造型。',
    '查看结果示例', '结果示例', '虚构示例：图片由 AI 生成。', '用我的照片试试', '今日免费额度已用完，请明天再来。',
  ],
  pt: [
    'A análise falhou. Tente novamente.', 'Fotos não reconhecidas: adicione uma foto sua e outra de uma peça. O crédito foi devolvido.', 'Tentar novamente', 'Falta a sua foto.', 'Falta a foto da peça.',
    'Transferir o look', 'Partilhar', 'A transferência falhou.', 'Memorizar a minha foto', 'Foto memorizada (remover)', 'Não foi possível guardar.',
    'Dicas para melhores fotos', 'Corpo inteiro, de frente, braços ao longo do corpo.', 'Luz natural e fundo simples.', 'Uma só peça, bem visível, estendida ou vestida.',
    'Adicionar aos favoritos', 'Nos seus favoritos', 'Ocasião', 'Sem ocasião', 'Casual', 'Trabalho', 'Noite', 'Desporto', 'Evento especial',
    'Todas as ocasiões', 'Favoritos', 'Mais recentes', 'Melhores pontuações', 'Nenhum look corresponde a estes filtros.',
    'Ver um exemplo de resultado', 'Exemplo de resultado', 'Exemplo fictício: imagens geradas por IA.', 'Experimentar com as minhas fotos', 'A quota gratuita de hoje foi atingida. Volte amanhã.',
  ],
};

export const OCCASIONS = ['none', 'casual', 'work', 'evening', 'sport', 'special'];

export const uxText = (lang, key) => (VALUES[lang] || VALUES.fr)[KEYS.indexOf(key)];