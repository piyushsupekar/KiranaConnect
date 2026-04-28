export function timeoutHandler(ms) {
  return (req, res, next) => {
    const timer = setTimeout(() => {
      if (!res.headersSent) {
        res.status(408).json({ message: "Request timed out" });
      }
    }, ms);

    res.on("finish", () => clearTimeout(timer));
    req.on("close", () => clearTimeout(timer));
    next();
  };
}
