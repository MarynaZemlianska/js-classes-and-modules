
import isValid from './isValidName.js';
import { GREETING } from './constants/GREETING.js';

function sayHelloToUser(name) {
  if (!isValid(name)) {
    return 'Invalid name';
  }

  return `${GREETING}, ${name}!`;
}

export default sayHelloToUser;
