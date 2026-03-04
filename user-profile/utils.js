export function getUserInfo(user) {
  return `${user.name} is ${user.age} years old from ${user.city}`;
}

export function isAdult(user) {
  return user.age >= 18 ? "Adult" : "Minor";
}