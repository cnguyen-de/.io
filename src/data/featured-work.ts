import type { Locale } from "../i18n";

export interface Project {
  /** Used for the id of the popup. */
  id: string;
  name: string;
  url: string;
  /** Which line drawing the card shows (FeaturedWork.astro). */
  figure: "store" | "time" | "list" | "quiz" | "photo";
  /** Left out for our own products. */
  customer?: string;
  copy: Record<
    Locale,
    {
      kind: string;
      body: string;
      /** Key facts, listed after `kind` under the text. */
      facts: string[];
      /** Longer text for the popup, which folds it after three lines. */
      description: string;
      /** Slides of the popup: files in src/assets/projects, 1664 x 1040. Those of our own products show made-up data. */
      shots: { file: string; caption: string }[];
    }
  >;
}

/** Projects in the order they are shown; the first one gets the wide card. */
export const PROJECTS: Project[] = [
  {
    id: "mercedes-benz-store",
    name: "Mercedes-Benz Store",
    customer: "Mercedes-Benz.io",
    url: "https://shop.mercedes-benz.com/de-de/connect/",
    figure: "store",
    copy: {
      en: {
        kind: "Client project",
        body: "The store for digital extras for Mercedes-Benz vehicles. We led its development.",
        facts: ["E-commerce", "Development lead", "2.5 years"],
        description:
          "The Mercedes-Benz Store sells digital extras for Mercedes-Benz vehicles. Private and business customers log in with one account, buy a digital extra and activate it, and the store then sets it up in the car. They also manage orders and subscriptions there. We led the development for 2.5 years.",
        shots: [
          { file: "store-2023-home-en", caption: "Shop home page in 2023" },
          { file: "store-2023-packages-en", caption: "Packages with prices, 2023" },
          { file: "store-2023-extras-en", caption: "Single digital extras, 2023" },
          { file: "store-home-en", caption: "Home page today" }
        ]
      },
      de: {
        kind: "Kundenprojekt",
        body: "Der Store für digitale Extras rund um Mercedes-Benz Fahrzeuge. Wir haben die Entwicklung geleitet.",
        facts: ["E-Commerce", "Entwicklungsleitung", "2,5 Jahre"],
        description:
          "Der Mercedes-Benz Store verkauft digitale Extras für Mercedes-Benz Fahrzeuge. Privat- und Geschäftskunden melden sich mit einem Konto an, kaufen ein digitales Extra und aktivieren es, danach wird es im Fahrzeug bereitgestellt. Auch Bestellungen und Abonnements verwalten sie dort. Wir haben die Entwicklung 2,5 Jahre lang geleitet.",
        shots: [
          { file: "store-2023-home-de", caption: "Startseite des Shops 2023" },
          { file: "store-2023-packages-de", caption: "Pakete mit Preisen, 2023" },
          { file: "store-2023-extras-de", caption: "Einzelne digitale Extras, 2023" },
          { file: "store-home-de", caption: "Startseite heute" }
        ]
      }
    }
  },
  {
    id: "time-management",
    name: "Time Management",
    url: "https://time.may-solutions.io/",
    figure: "time",
    copy: {
      en: {
        kind: "Own product",
        body: "Time tracking for contracts and planned hours. Your data stays on your device unless you turn on sync.",
        facts: ["PWA", "Local-first", "End-to-end encrypted sync"],
        description:
          "Time Management is for people who work on several contracts at once. You record or enter your hours, see them by week and month, and check whether each contract is on pace for its planned hours. It knows public holidays, vacations and legal breaks, and exports your entries as CSV. Everything works offline and is stored on your device. If you turn on sync, your entries are encrypted before they leave it.",
        shots: [
          { file: "time-home", caption: "This week, the month and the pace of each contract" },
          { file: "time-week", caption: "Week view" },
          { file: "time-month", caption: "Month view with hours and earnings" },
          { file: "time-contracts", caption: "Contracts and planned hours" }
        ]
      },
      de: {
        kind: "Eigenes Produkt",
        body: "Zeiterfassung für Verträge und geplante Stunden. Ihre Daten bleiben auf Ihrem Gerät, außer Sie schalten den Sync ein.",
        facts: ["PWA", "Local-first", "Ende-zu-Ende-verschlüsselter Sync"],
        description:
          "Time Management ist für alle, die an mehreren Verträgen gleichzeitig arbeiten. Sie erfassen Ihre Stunden, sehen sie nach Woche und Monat und prüfen, ob jeder Vertrag bei den geplanten Stunden im Soll liegt. Feiertage, Urlaub und gesetzliche Pausen sind berücksichtigt, und Ihre Einträge lassen sich als CSV exportieren. Alles funktioniert offline und liegt auf Ihrem Gerät. Wenn Sie die Synchronisierung einschalten, werden Ihre Einträge vorher verschlüsselt.",
        shots: [
          { file: "time-home", caption: "Aktuelle Woche, Monat und Stand der Verträge" },
          { file: "time-week", caption: "Wochenansicht" },
          { file: "time-month", caption: "Monatsansicht mit Stunden und Umsatz" },
          { file: "time-contracts", caption: "Verträge und geplante Stunden" }
        ]
      }
    }
  },
  {
    id: "fooderino",
    name: "Fooderino",
    url: "https://fooderino.app/",
    figure: "list",
    copy: {
      en: {
        kind: "Own product",
        body: "A shopping list that suggests what to buy, based on what you bought before.",
        facts: ["Mobile-first PWA", "Local-first", "Shared in real time"],
        description:
          "Fooderino keeps track of what a household has at home, what it needs to buy and what it can cook. Everyone shares one list, sorted by store, and sees changes live. The app suggests what to buy from what you bought before, and shows what to use up soon. Recipes are linked to your stock, so cooking a dish deducts its ingredients. It works offline and syncs when you are back online.",
        shots: [
          { file: "fooderino-home", caption: "What is at home and what to use soon" },
          { file: "fooderino-shopping", caption: "Shared shopping list, sorted by store" },
          { file: "fooderino-features", caption: "Features" }
        ]
      },
      de: {
        kind: "Eigenes Produkt",
        body: "Eine Einkaufsliste, die vorschlägt, was Sie brauchen, auf Basis Ihrer bisherigen Einkäufe.",
        facts: ["Mobile-first PWA", "Local-first", "In Echtzeit geteilt"],
        description:
          "Fooderino zeigt einem Haushalt, was zu Hause ist, was fehlt und was sich daraus kochen lässt. Alle teilen eine Liste, sortiert nach Geschäft, und sehen Änderungen sofort. Die App schlägt anhand früherer Einkäufe vor, was Sie brauchen, und zeigt, was bald verbraucht werden sollte. Rezepte sind mit dem Vorrat verknüpft: Beim Kochen werden die Zutaten abgezogen. Alles funktioniert offline und wird synchronisiert, sobald Sie wieder online sind.",
        shots: [
          { file: "fooderino-home", caption: "Was zu Hause ist und was bald weg muss" },
          { file: "fooderino-shopping", caption: "Gemeinsame Einkaufsliste, sortiert nach Geschäft" },
          { file: "fooderino-features", caption: "Funktionen" }
        ]
      }
    }
  },
  {
    id: "parley",
    name: "Parley",
    url: "https://quiz.may-solutions.io/",
    figure: "quiz",
    copy: {
      en: {
        kind: "Own product",
        body: "A live quiz for groups that speak different languages. Everyone plays in their own.",
        facts: ["Live multiplayer", "No app needed", "Runs on Cloudflare"],
        description:
          "Parley is a live quiz for rooms that speak more than one language. You write each question once per language, and the editor shows which texts are still missing. The quiz runs on a big screen. Players join with their phones by QR code, without an app or an account, and pick a language. Everyone gets the same question at the same moment, in their own language, and the podium shows who won.",
        shots: [
          { file: "parley-home", caption: "Home page, where players join with a PIN" },
          { file: "parley-question", caption: "A question on the big screen" },
          { file: "parley-phones", caption: "The same question in three languages" },
          { file: "parley-podium", caption: "The podium at the end" }
        ]
      },
      de: {
        kind: "Eigenes Produkt",
        body: "Ein Live-Quiz für Gruppen mit verschiedenen Sprachen. Alle spielen in ihrer eigenen.",
        facts: ["Live-Multiplayer", "Ohne App", "Läuft auf Cloudflare"],
        description:
          "Parley ist ein Live-Quiz für Räume, in denen mehr als eine Sprache gesprochen wird. Sie schreiben jede Frage einmal pro Sprache, und der Editor zeigt, welche Texte noch fehlen. Das Quiz läuft auf einem großen Bildschirm. Mitspielende treten per QR-Code mit dem Handy bei, ohne App und ohne Konto, und wählen eine Sprache. Alle sehen dieselbe Frage im selben Moment in ihrer Sprache, und das Podium zeigt, wer gewonnen hat.",
        shots: [
          { file: "parley-home", caption: "Startseite mit Beitritt per PIN" },
          { file: "parley-question", caption: "Eine Frage auf dem großen Bildschirm" },
          { file: "parley-phones", caption: "Dieselbe Frage in drei Sprachen" },
          { file: "parley-podium", caption: "Das Podium am Ende" }
        ]
      }
    }
  },
  {
    id: "bich-bui-photos",
    name: "Bich Bui Photos",
    customer: "Bich Bui",
    url: "https://bichbui.com/",
    figure: "photo",
    copy: {
      en: {
        kind: "Portfolio website",
        body: "A photo portfolio with albums and a gallery, in three languages.",
        facts: ["Architecture and design", "Own photo management", "Self-hosted"],
        description:
          "The portfolio of photographer Bich Bui, with landscapes, cities and festivals from Vietnam and Germany. Visitors browse a gallery and albums, open photos one by one, like them and share albums. The site is available in English, German and Vietnamese, with a light and a dark theme. Bich signs in on the same site to upload photos and arrange the albums.",
        shots: [
          { file: "photos-home", caption: "Home page" },
          { file: "photos-gallery", caption: "Gallery" },
          { file: "photos-albums", caption: "Albums" },
          { file: "photos-album", caption: "An album" }
        ]
      },
      de: {
        kind: "Portfolio-Website",
        body: "Ein Fotoportfolio mit Alben und Galerie, in drei Sprachen.",
        facts: ["Architektur und Design", "Eigene Fotoverwaltung", "Selbst gehostet"],
        description:
          "Das Portfolio von Bich Bui, mit Landschaften, Städten und Festen aus Vietnam und Deutschland. Besucher sehen sich Galerie und Alben an, öffnen Fotos einzeln, markieren Favoriten und teilen Alben. Die Website gibt es auf Englisch, Deutsch und Vietnamesisch, mit hellem und dunklem Design. Bich meldet sich auf derselben Website an, um Fotos hochzuladen und Alben zu ordnen.",
        shots: [
          { file: "photos-home", caption: "Startseite" },
          { file: "photos-gallery", caption: "Galerie" },
          { file: "photos-albums", caption: "Alben" },
          { file: "photos-album", caption: "Ein Album" }
        ]
      }
    }
  }
];
