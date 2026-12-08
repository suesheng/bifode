export type ProjectCardStatus = 'active' | 'soon';

export type ProjectCard = {
  id: string;
  titleDe: string;
  titleEn: string;
  descriptionDe: string;
  descriptionEn: string;
  href: string;
  status: ProjectCardStatus;
};

/** Cards on /projekte and /en/projects (order = display order). */
export const PROJECT_CARDS: ProjectCard[] = [
  {
    id: 'dialog-frauen',
    titleDe: 'Dialog zwischen muslimischen und jüdischen Frauen',
    titleEn: 'Dialogue between Muslim and Jewish women',
    descriptionDe:
      'Zweijähriges Begegnungsprojekt „Mütter als Brückenbauerinnen“ gegen Antisemitismus und antimuslimische Ressentiments — in Düsseldorf, Neuss und Wuppertal.',
    descriptionEn:
      'Two-year encounter project “Mothers as Bridge Builders” countering antisemitism and anti-Muslim prejudice — in Düsseldorf, Neuss and Wuppertal.',
    href: '/projekte/dialog-muslimische-juedische-frauen',
    status: 'active',
  },
  {
    id: 'ulpan-next',
    titleDe: 'Ulpan Ivrit',
    titleEn: 'Ulpan Ivrit',
    descriptionDe:
      'Bildungsprojekt für modernes Hebräisch — Kurse, Community und Moodle-Lernplattform für Mitglieder.',
    descriptionEn:
      'Educational project for modern Hebrew — courses, community, and Moodle learning platform for members.',
    href: '/projekte/ulpan-next',
    status: 'active',
  },
  {
    id: 'hebrew-level-0',
    titleDe: 'Hebrew Level 0',
    titleEn: 'Hebrew Level 0',
    descriptionDe:
      'Zweisprachiger Vorbereitungskurs (Deutsch/Russisch) für Erwachsene ohne Hebräischkenntnisse: Buchstaben, Lesen, Schreiben und erste Dialoge — in Vorbereitung.',
    descriptionEn:
      'Bilingual (German/Russian) preparatory course for adults with no Hebrew: letters, reading, writing and first dialogues — in preparation.',
    href: '#',
    status: 'soon',
  },
  {
    id: 'antisemitismus-online',
    titleDe: 'antisemitismus.online',
    titleEn: 'antisemitismus.online',
    descriptionDe:
      'Plattform zur Dokumentation und Analyse antisemitischer Vorfälle in Deutschland, zunächst für Nordrhein-Westfalen — im Aufbau.',
    descriptionEn:
      'Platform for documenting and analysing antisemitic incidents in Germany, starting with North Rhine-Westphalia — under development.',
    href: '#',
    status: 'soon',
  },
  {
    id: 'digitale-module',
    titleDe: 'Digitale Bildungsmodule',
    titleEn: 'Digital education modules',
    descriptionDe: 'Interaktive Online-Inhalte für Schulen — in Vorbereitung.',
    descriptionEn: 'Interactive online content for schools — in preparation.',
    href: '#',
    status: 'soon',
  },
  {
    id: 'lernstationen',
    titleDe: 'Interaktive Lernstationen',
    titleEn: 'Interactive learning stations',
    descriptionDe: 'Informations- und Lernstationen für Schulen und öffentliche Räume — Konzeptphase.',
    descriptionEn: 'Information and learning stations for schools and public spaces — concept phase.',
    href: '#',
    status: 'soon',
  },
];
