import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
export const removeLastContact = async () => {
  const contacts = JSON.parse(await readContacts());
  if (contacts.length > 0) {
    contacts.pop();
    writeContacts(JSON.stringify(contacts));
  }

  return console.log('Last contact removed');
};

removeLastContact();
