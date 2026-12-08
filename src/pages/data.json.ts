import { COUNTRIES } from '../data/countries';
import { CATEGORIES } from '../data/categories';
import { SCHEMES } from '../data/schemes';
import { LANGS } from '../data/languages';

export const GET = () =>
  new Response(JSON.stringify({ countries: COUNTRIES, categories: CATEGORIES, schemes: SCHEMES, langs: LANGS }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
