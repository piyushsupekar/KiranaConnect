export function validate(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const error = new Error(result.error.errors[0]?.message || "Validation failed");
      error.status = 400;
      next(error);
      return;
    }
    req.body = result.data;
    next();
  };
}
