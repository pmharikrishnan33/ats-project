module.exports = (text) => {
  const stopWords = ["and", "or", "the", "with", "to", "of", "in", "for"];

  return [...new Set(
    text
      .toLowerCase()
      .replace(/[^a-zA-Z ]/g, "")
      .split(" ")
      .filter(word => word.length > 2 && !stopWords.includes(word))
  )];
};
