/**
 * MakerToolHub – Branchendaten
 */
window.MTH_DATA = window.MTH_DATA || {};

window.MTH_DATA.industries = [
  {
    id: 'garden',
    name: 'Garten- und Landschaftsbau',
    icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    description: 'Planung und Pflege von Grünflächen, Terrassen und Pflasterarbeiten.',
    features: ['Fläche in m²', 'Art der Arbeiten', 'Pflaster & Bepflanzung', 'Wunschtermin']
  },
  {
    id: 'roofing',
    name: 'Dachdecker',
    icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    description: 'Reparatur, Neueindeckung und Wartung von Dächern.',
    features: ['Dachfläche', 'Dachform', 'Art der Arbeiten', 'Materialwünsche']
  },
  {
    id: 'cleaning',
    name: 'Gebäudereinigung',
    icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M9 8h6M9 12h6M9 16h6"/><rect x="5" y="3" width="14" height="18" rx="2"/></svg>',
    description: 'Unterhaltsreinigung und Sonderreinigungen für Gewerbe und Privat.',
    features: ['Gebäudeart', 'Quadratmeter', 'Räume', 'Reinigungsintervall']
  },
  {
    id: 'painting',
    name: 'Malerbetriebe',
    icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>',
    description: 'Innen- und Außenanstriche, Tapezierarbeiten und Trockenbau.',
    features: ['Raumanzahl', 'Wandfläche', 'Decken', 'Renovierungsumfang']
  },
  {
    id: 'moving',
    name: 'Umzugsunternehmen',
    icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    description: 'Privat- und Firmenumzüge inklusive Verpackungsservice.',
    features: ['Wohnungsgröße', 'Etagen', 'Start- & Zielort', 'Zusatzleistungen']
  },
  {
    id: 'plumbing',
    name: 'Sanitär- und Heizung',
    icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    description: 'Installation, Wartung und Reparatur von Sanitäranlagen und Heizungen.',
    features: ['Art des Problems', 'Gebäudetyp', 'Baujahr', 'Wunschtermin']
  },
  {
    id: 'paving',
    name: 'Pflasterbetriebe',
    icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    description: 'Verlegung von Pflastersteinen für Einfahrten, Wege und Terrassen.',
    features: ['Fläche in m²', 'Untergrund', 'Steinart', 'Entwässerung']
  },
  {
    id: 'windows',
    name: 'Fensterbauer',
    icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M12 3v18"/></svg>',
    description: 'Austausch und Montage von Fenstern und Türen.',
    features: ['Fensteranzahl', 'Material', 'Verglasung', 'Einbauart']
  }
];
