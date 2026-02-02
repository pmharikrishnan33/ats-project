module.exports = (jdKeywords, resumeKeywords) => {
  const matches = resumeKeywords.filter(word =>
    jdKeywords.includes(word)
  );

  return Math.round((matches.length / jdKeywords.length) * 100);
};
