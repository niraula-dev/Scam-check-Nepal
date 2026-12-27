export const only = role => (req, res, next) => req.role === role ? next() : res.status(403).json({ message: 'Managers only.' });
