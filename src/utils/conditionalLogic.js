function shouldShowQuestion(rules, answersSoFar) {
  if (!rules) return true;

  const { logic, conditions } = rules;

  const evaluateCondition = (cond) => {
    const answer = answersSoFar[cond.questionKey];
    switch (cond.operator) {
      case "equals":
        return answer === cond.value;
      case "notEquals":
        return answer !== cond.value;
      case "contains":
        return Array.isArray(answer) ? answer.includes(cond.value) : false;
      default:
        return true;
    }
  };

  if (logic === "AND") {
    return conditions.every(evaluateCondition);
  } else if (logic === "OR") {
    return conditions.some(evaluateCondition);
  }

  return true;
}

module.exports = shouldShowQuestion;
