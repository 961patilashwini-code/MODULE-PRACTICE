import { user } from "./user.js";
import { getUserInfo, isAdult } from "./utils.js";

console.log(getUserInfo(user));
console.log("Status:", isAdult(user));