import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
const generateContacts = async (number) => {
  const contacts = [...JSON.parse(await readContacts())];
  for (let i = 0; i < number; i += 1) {
    contacts.push(createFakeContact());
  }

  writeContacts(JSON.stringify(contacts));
};

generateContacts(5);
