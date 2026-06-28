const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const data = source === 'body' ? req.body : source === 'params' ? req.params : req.query;
    const { error } = schema.validate(data, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        status: 'failed',
        message: error.details.map((d) => d.message).join(', '),
      });
    }
    next();
  };
};

module.exports = { validate };
