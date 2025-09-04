import { readContacts } from '../utils/readContacts.js';

export const getAllContacts = async () => {
  const contacts = JSON.parse(await readContacts());
  return contacts;
};

console.log(await getAllContacts());
