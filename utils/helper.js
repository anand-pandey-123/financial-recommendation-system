export const messageContext = {};

export function getCurrentContext({ userId, message, currentRole }) {
  if (!messageContext[userId]) {
    messageContext[userId] = [];
  }
  const messageList = messageContext[userId];

  return [...messageList, { role: currentRole, parts: [{ text: message }] }];
}

export function pushMessageToContext({ userId, message, currentRole }) {
  const messageList = getCurrentContext({ userId, message, currentRole });
  console.log(messageList);

  messageContext[userId] = messageList;
}

export function validateinput(input) {
  if (!input.income || input.income <= 0) {
    throw new Error("Income must be a positive number");
  }
  if (!input.expenses || typeof input.expenses !== "object") {
    throw new Error("Expenses must be provided");
  }
  if (!input.savings || input.savings <= 0) {
    return false;
  }
  return true;
}
