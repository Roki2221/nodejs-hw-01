import { writeContacts } from '../utils/writeContacts.js';
export const removeAllContacts = async () => {
  writeContacts(JSON.stringify([]));

  return console.log('All contacts removed');
};

removeAllContacts();
