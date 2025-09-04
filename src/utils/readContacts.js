import { PATH_DB } from '../constants/contacts.js';
import fs from 'node:fs/promises';

export const readContacts = async () => {
  try {
    const ContactsData = await fs.readFile(PATH_DB, 'utf8');
    console.log(' read data success');
    return ContactsData;
  } catch (err) {
    console.error('error:', err);
  }
};
