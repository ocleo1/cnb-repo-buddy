import { Store } from '@tauri-apps/plugin-store';
import i18n from '../i18n';

const LANGUAGE_KEY = 'language';

export async function loadPersistedLanguage(): Promise<void> {
  const store = await Store.load('store.json');
  const lang = await store.get<string>(LANGUAGE_KEY);
  if (lang) {
    await i18n.changeLanguage(lang);
  }
}

export async function setLanguage(lang: string): Promise<void> {
  await i18n.changeLanguage(lang);
  const store = await Store.load('store.json');
  await store.set(LANGUAGE_KEY, lang);
  await store.save();
}
