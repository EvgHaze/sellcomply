export interface LangPhrases {
  code: string;
  name: string;
  native: string;
  manufacturer: string;
  responsible: string;
  product: string;
  batch: string;
  safety: string;
  warnings?: Record<string, string>;
}

/**
 * Label field names in the 24 official EU languages, plus a reference set of
 * hazard statements for the languages used by the largest EU marketplaces.
 * Wording is a reference translation, not a certified translation service.
 */
export const LANGS: LangPhrases[] = [
  { code: 'bg', name: 'Bulgarian', native: 'Български', manufacturer: 'Производител', responsible: 'Отговорно лице в ЕС', product: 'Продукт', batch: 'Партида', safety: 'Информация за безопасност' },
  { code: 'hr', name: 'Croatian', native: 'Hrvatski', manufacturer: 'Proizvođač', responsible: 'Odgovorna osoba u EU', product: 'Proizvod', batch: 'Šarža', safety: 'Sigurnosne informacije' },
  { code: 'cs', name: 'Czech', native: 'Čeština', manufacturer: 'Výrobce', responsible: 'Odpovědná osoba v EU', product: 'Výrobek', batch: 'Šarže', safety: 'Bezpečnostní informace',
    warnings: {
      age3: 'Nevhodné pro děti do 3 let',
      choking: 'Upozornění: Nebezpečí udušení – malé části',
      battery: 'Upozornění: Obsahuje knoflíkovou baterii. Uchovávejte mimo dosah dětí.',
      suffocation: 'Upozornění: Nebezpečí udušení – udržujte plastový sáček mimo dosah dětí.',
      water: 'Nepoužívejte v blízkosti vody.',
      heat: 'Uchovávejte mimo dosah tepla a otevřeného ohně.',
    } },
  { code: 'da', name: 'Danish', native: 'Dansk', manufacturer: 'Producent', responsible: 'Ansvarlig person i EU', product: 'Produkt', batch: 'Batch', safety: 'Sikkerhedsoplysninger',
    warnings: {
      age3: 'Ikke egnet til børn under 3 år',
      choking: 'Advarsel: Kvælningsfare – små dele',
      battery: 'Advarsel: Indeholder et knapcellebatteri. Opbevares utilgængeligt for børn.',
      suffocation: 'Advarsel: Kvælningsfare – hold plastposen væk fra børn.',
      water: 'Må ikke bruges i nærheden af vand.',
      heat: 'Hold væk fra varme og åben ild.',
    } },
  { code: 'nl', name: 'Dutch', native: 'Nederlands', manufacturer: 'Fabrikant', responsible: 'Verantwoordelijke persoon in de EU', product: 'Product', batch: 'Batch', safety: 'Veiligheidsinformatie',
    warnings: {
      age3: 'Niet geschikt voor kinderen onder de 3 jaar',
      choking: 'Waarschuwing: verstikkingsgevaar – kleine onderdelen',
      battery: 'Waarschuwing: bevat een knoopcel. Buiten bereik van kinderen houden.',
      suffocation: 'Waarschuwing: verstikkingsgevaar – houd de plastic zak buiten bereik van kinderen.',
      water: 'Niet gebruiken in de buurt van water.',
      heat: 'Uit de buurt van hitte en open vuur houden.',
    } },
  { code: 'en', name: 'English', native: 'English', manufacturer: 'Manufacturer', responsible: 'EU responsible person', product: 'Product', batch: 'Batch', safety: 'Safety information',
    warnings: {
      age3: 'Not suitable for children under 3 years',
      choking: 'Warning: Choking hazard – small parts',
      battery: 'Warning: Contains a coin/button battery. Keep out of reach of children.',
      suffocation: 'Warning: Suffocation hazard – keep plastic bag away from children.',
      water: 'Do not use near water.',
      heat: 'Keep away from heat and open flame.',
    } },
  { code: 'et', name: 'Estonian', native: 'Eesti', manufacturer: 'Tootja', responsible: 'ELis vastutav isik', product: 'Toode', batch: 'Partii', safety: 'Ohutusteave' },
  { code: 'fi', name: 'Finnish', native: 'Suomi', manufacturer: 'Valmistaja', responsible: 'EU:n vastuuhenkilö', product: 'Tuote', batch: 'Erä', safety: 'Turvallisuustiedot' },
  { code: 'fr', name: 'French', native: 'Français', manufacturer: 'Fabricant', responsible: "Personne responsable dans l'UE", product: 'Produit', batch: 'Lot', safety: 'Informations de sécurité',
    warnings: {
      age3: 'Ne convient pas aux enfants de moins de 3 ans',
      choking: "Attention : risque d'étouffement – petites pièces",
      battery: 'Attention : contient une pile bouton. Tenir hors de portée des enfants.',
      suffocation: 'Attention : risque de suffocation – tenir le sac plastique hors de portée des enfants.',
      water: "Ne pas utiliser à proximité de l'eau.",
      heat: 'Tenir à l’écart de la chaleur et des flammes.',
    } },
  { code: 'de', name: 'German', native: 'Deutsch', manufacturer: 'Hersteller', responsible: 'Verantwortliche Person in der EU', product: 'Produkt', batch: 'Charge', safety: 'Sicherheitsinformationen',
    warnings: {
      age3: 'Nicht für Kinder unter 3 Jahren geeignet',
      choking: 'Achtung: Erstickungsgefahr durch Kleinteile',
      battery: 'Achtung: Enthält eine Knopfzelle. Außerhalb der Reichweite von Kindern aufbewahren.',
      suffocation: 'Achtung: Erstickungsgefahr – Plastikbeutel von Kindern fernhalten.',
      water: 'Nicht in der Nähe von Wasser verwenden.',
      heat: 'Von Hitze und offener Flamme fernhalten.',
    } },
  { code: 'el', name: 'Greek', native: 'Ελληνικά', manufacturer: 'Κατασκευαστής', responsible: 'Υπεύθυνο πρόσωπο στην ΕΕ', product: 'Προϊόν', batch: 'Παρτίδα', safety: 'Πληροφορίες ασφαλείας' },
  { code: 'hu', name: 'Hungarian', native: 'Magyar', manufacturer: 'Gyártó', responsible: 'EU-s felelős személy', product: 'Termék', batch: 'Tétel', safety: 'Biztonsági információk' },
  { code: 'ga', name: 'Irish', native: 'Gaeilge', manufacturer: 'Monaróir', responsible: 'Duine freagrach san AE', product: 'Táirge', batch: 'Baisc', safety: 'Eolas sábháilteachta' },
  { code: 'it', name: 'Italian', native: 'Italiano', manufacturer: 'Fabbricante', responsible: "Persona responsabile nell'UE", product: 'Prodotto', batch: 'Lotto', safety: 'Informazioni di sicurezza',
    warnings: {
      age3: "Non adatto a bambini di età inferiore a 3 anni",
      choking: 'Attenzione: rischio di soffocamento – parti piccole',
      battery: 'Attenzione: contiene una pila a bottone. Tenere fuori dalla portata dei bambini.',
      suffocation: 'Attenzione: rischio di soffocamento – tenere il sacchetto di plastica lontano dai bambini.',
      water: "Non utilizzare in prossimità dell'acqua.",
      heat: 'Tenere lontano da calore e fiamme libere.',
    } },
  { code: 'lv', name: 'Latvian', native: 'Latviešu', manufacturer: 'Ražotājs', responsible: 'Atbildīgā persona ES', product: 'Produkts', batch: 'Partija', safety: 'Drošības informācija' },
  { code: 'lt', name: 'Lithuanian', native: 'Lietuvių', manufacturer: 'Gamintojas', responsible: 'Už ES atsakingas asmuo', product: 'Produktas', batch: 'Partija', safety: 'Saugos informacija' },
  { code: 'mt', name: 'Maltese', native: 'Malti', manufacturer: 'Manifattur', responsible: 'Persuna responsabbli fl-UE', product: 'Prodott', batch: 'Lott', safety: 'Informazzjoni dwar is-sigurtà' },
  { code: 'pl', name: 'Polish', native: 'Polski', manufacturer: 'Producent', responsible: 'Osoba odpowiedzialna w UE', product: 'Produkt', batch: 'Partia', safety: 'Informacje dotyczące bezpieczeństwa',
    warnings: {
      age3: 'Nieodpowiednie dla dzieci w wieku poniżej 3 lat',
      choking: 'Ostrzeżenie: ryzyko zadławienia – małe części',
      battery: 'Ostrzeżenie: zawiera baterię guzikową. Przechowywać poza zasięgiem dzieci.',
      suffocation: 'Ostrzeżenie: ryzyko uduszenia – trzymać worek foliowy poza zasięgiem dzieci.',
      water: 'Nie używać w pobliżu wody.',
      heat: 'Trzymać z dala od ciepła i otwartego ognia.',
    } },
  { code: 'pt', name: 'Portuguese', native: 'Português', manufacturer: 'Fabricante', responsible: 'Pessoa responsável na UE', product: 'Produto', batch: 'Lote', safety: 'Informações de segurança',
    warnings: {
      age3: 'Não adequado para crianças com menos de 3 anos',
      choking: 'Aviso: perigo de asfixia – peças pequenas',
      battery: 'Aviso: contém uma pilha de botão. Manter fora do alcance das crianças.',
      suffocation: 'Aviso: perigo de asfixia – manter o saco de plástico fora do alcance das crianças.',
      water: 'Não utilizar perto de água.',
      heat: 'Manter afastado do calor e de chamas.',
    } },
  { code: 'ro', name: 'Romanian', native: 'Română', manufacturer: 'Producător', responsible: 'Persoana responsabilă în UE', product: 'Produs', batch: 'Lot', safety: 'Informații de siguranță' },
  { code: 'sk', name: 'Slovak', native: 'Slovenčina', manufacturer: 'Výrobca', responsible: 'Zodpovedná osoba v EÚ', product: 'Výrobok', batch: 'Šarža', safety: 'Bezpečnostné informácie' },
  { code: 'sl', name: 'Slovenian', native: 'Slovenščina', manufacturer: 'Proizvajalec', responsible: 'Odgovorna oseba v EU', product: 'Izdelek', batch: 'Serija', safety: 'Varnostne informacije' },
  { code: 'es', name: 'Spanish', native: 'Español', manufacturer: 'Fabricante', responsible: 'Persona responsable en la UE', product: 'Producto', batch: 'Lote', safety: 'Información de seguridad',
    warnings: {
      age3: 'No apto para niños menores de 3 años',
      choking: 'Advertencia: peligro de asfixia – piezas pequeñas',
      battery: 'Advertencia: contiene una pila de botón. Mantener fuera del alcance de los niños.',
      suffocation: 'Advertencia: peligro de asfixia – mantener la bolsa de plástico fuera del alcance de los niños.',
      water: 'No utilizar cerca del agua.',
      heat: 'Mantener alejado del calor y de llamas abiertas.',
    } },
  { code: 'sv', name: 'Swedish', native: 'Svenska', manufacturer: 'Tillverkare', responsible: 'Ansvarig person i EU', product: 'Produkt', batch: 'Batch', safety: 'Säkerhetsinformation',
    warnings: {
      age3: 'Ej lämplig för barn under 3 år',
      choking: 'Varning: Kvävningsrisk – små delar',
      battery: 'Varning: Innehåller ett knappcellsbatteri. Förvaras utom räckhåll för barn.',
      suffocation: 'Varning: Kvävningsrisk – håll plastpåsen borta från barn.',
      water: 'Använd inte nära vatten.',
      heat: 'Håll borta från värme och öppen låga.',
    } },
];

export const WARNING_KEYS = [
  { key: 'age3', label: 'Age warning (under 3)' },
  { key: 'choking', label: 'Choking hazard (small parts)' },
  { key: 'battery', label: 'Button/coin battery' },
  { key: 'suffocation', label: 'Suffocation hazard (plastic bag)' },
  { key: 'water', label: 'Water proximity' },
  { key: 'heat', label: 'Heat / open flame' },
] as const;

export const langByCode = (code: string) => LANGS.find((l) => l.code === code);
