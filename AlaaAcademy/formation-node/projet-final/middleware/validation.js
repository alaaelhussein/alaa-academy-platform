exports.validateArticle = (req, res, next) => {
  const { titre, contenu } = req.body;
  if (!titre || titre.trim().length < 3)
    return res.status(400).json({ success: false, error: 'titre requis (min 3 caractères)' });
  if (!contenu || contenu.trim().length < 10)
    return res.status(400).json({ success: false, error: 'contenu requis (min 10 caractères)' });
  next();
};

exports.validateComment = (req, res, next) => {
  const { texte } = req.body;
  if (!texte || texte.trim().length < 2)
    return res.status(400).json({ success: false, error: 'texte requis (min 2 caractères)' });
  next();
};
