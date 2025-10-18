const translations = {
  it: {
    subtitle: "Tradizione & Qualità",
    nav: {
      caffetteria: "Caffetteria",
      aperitivi: "Aperitivi",
      bibite: "Bibite",
      liquori: "Liquori",
      cocktails: "Cocktails",
      cibo: "Cibo",
      dolci: "Dolci",
    },
    backBtn: "Torna al menu principale",
    footer: {
      copyright: "© 2025 Bar Italiano. Tutti i diritti riservati.",
    },
    menu: {
      caffetteria: [
        { name: "Espresso", price: "€1.20", desc: "Classico espresso italiano" },
        { name: "Cappuccino", price: "€1.80", desc: "Espresso con schiuma di latte" },
        { name: "Caffè Latte", price: "€2.00", desc: "Espresso con latte caldo", allergens: "🥛 Latte" },
        { name: "Macchiato", price: "€1.40", desc: "Espresso con una goccia di latte" },
        { name: "Americano", price: "€1.60", desc: "Espresso con acqua calda" },
        { name: "Caffè Corretto", price: "€2.50", desc: "Espresso con grappa o sambuca" },
      ],
      aperitivi: [
        { name: "Aperol Spritz", price: "€6.00", desc: "Aperol, prosecco, acqua frizzante", featured: true },
        { name: "Negroni", price: "€7.50", desc: "Gin, Campari, vermouth dolce", featured: true },
        { name: "Campari Spritz", price: "€6.50", desc: "Campari, prosecco, acqua frizzante" },
        { name: "Hugo", price: "€6.00", desc: "Fiori di sambuco, prosecco, menta, lime" },
        { name: "Bellini", price: "€7.00", desc: "Purea di pesca, prosecco" },
        { name: "Americano", price: "€6.50", desc: "Campari, vermouth dolce, soda" },
      ],
      bibite: [
        { name: "Acqua Naturale", price: "€2.00", desc: "500ml" },
        { name: "Acqua Frizzante", price: "€2.00", desc: "500ml" },
        { name: "Coca Cola", price: "€3.00", desc: "330ml" },
        { name: "Aranciata", price: "€3.50", desc: "San Pellegrino" },
        { name: "Limonata", price: "€3.50", desc: "San Pellegrino" },
        { name: "Succo di Frutta", price: "€3.50", desc: "Arancia, mela, pesca" },
      ],
      liquori: [
        { name: "Grappa", price: "€4.00", desc: "Distillato tradizionale italiano" },
        { name: "Limoncello", price: "€4.50", desc: "Liquore al limone di Amalfi" },
        { name: "Amaro Montenegro", price: "€5.00", desc: "Digestivo alle erbe" },
        { name: "Sambuca", price: "€4.00", desc: "Liquore all'anice" },
        { name: "Fernet Branca", price: "€5.00", desc: "Liquore amaro alle erbe" },
        { name: "Amaretto", price: "€4.50", desc: "Liquore alla mandorla", allergens: "🌰 Frutta a guscio" },
      ],
      cocktails: [
        { name: "Martini", price: "€9.00", desc: "Gin o vodka, vermouth secco", featured: true },
        { name: "Old Fashioned", price: "€10.00", desc: "Bourbon, zucchero, bitter, arancia", featured: true },
        { name: "Mojito", price: "€8.00", desc: "Rum bianco, menta, lime, zucchero, soda" },
        { name: "Margarita", price: "€8.50", desc: "Tequila, triple sec, succo di lime" },
        { name: "Moscow Mule", price: "€8.00", desc: "Vodka, ginger beer, lime" },
        { name: "Gin Tonic", price: "€7.50", desc: "Gin premium, acqua tonica, botanici" },
      ],
      cibo: [
        {
          name: "Bruschetta",
          price: "€6.00",
          desc: "Pane tostato, pomodoro, basilico, olio d'oliva",
          allergens: "🌾 Glutine",
        },
        { name: "Tagliere di Salumi", price: "€12.00", desc: "Selezione di salumi italiani" },
        {
          name: "Tagliere di Formaggi",
          price: "€11.00",
          desc: "Selezione di formaggi italiani",
          allergens: "🥛 Latte",
        },
        {
          name: "Panino Prosciutto e Mozzarella",
          price: "€7.50",
          desc: "Prosciutto, mozzarella, rucola",
          allergens: "🌾 Glutine, 🥛 Latte",
        },
        { name: "Focaccia", price: "€5.00", desc: "Rosmarino e olio d'oliva", allergens: "🌾 Glutine" },
        { name: "Olive Miste", price: "€4.00", desc: "Olive italiane marinate" },
      ],
      dolci: [
        {
          name: "Tiramisù",
          price: "€6.00",
          desc: "Classico dolce italiano con caffè e mascarpone",
          allergens: "🥚 Uova, 🥛 Latte, 🌾 Glutine",
          featured: true,
        },
        {
          name: "Panna Cotta",
          price: "€5.50",
          desc: "Dolce alla panna con coulis di frutti di bosco",
          allergens: "🥛 Latte",
        },
        {
          name: "Cannoli Siciliani",
          price: "€5.00",
          desc: "Pasta croccante ripiena di ricotta dolce",
          allergens: "🥛 Latte, 🌾 Glutine",
        },
        {
          name: "Gelato Artigianale",
          price: "€4.50",
          desc: "2 palline - chiedi i gusti del giorno",
          allergens: "🥛 Latte",
        },
        { name: "Affogato", price: "€5.50", desc: "Gelato alla vaniglia con espresso", allergens: "🥛 Latte" },
        {
          name: "Biscotti",
          price: "€3.50",
          desc: "Biscotti tradizionali alle mandorle",
          allergens: "🌰 Frutta a guscio, 🌾 Glutine, 🥚 Uova",
        },
      ],
    },
  },
  en: {
    subtitle: "Tradition & Quality",
    nav: {
      caffetteria: "Coffee",
      aperitivi: "Aperitifs",
      bibite: "Drinks",
      liquori: "Liquors",
      cocktails: "Cocktails",
      cibo: "Food",
      dolci: "Desserts",
    },
    backBtn: "Back to main menu",
    footer: {
      copyright: "© 2025 Bar Italiano. All rights reserved.",
    },
    menu: {
      caffetteria: [
        { name: "Espresso", price: "€1.20", desc: "Classic Italian espresso" },
        { name: "Cappuccino", price: "€1.80", desc: "Espresso with steamed milk foam" },
        { name: "Caffè Latte", price: "€2.00", desc: "Espresso with steamed milk", allergens: "🥛 Milk" },
        { name: "Macchiato", price: "€1.40", desc: "Espresso with a dash of milk" },
        { name: "Americano", price: "€1.60", desc: "Espresso with hot water" },
        { name: "Caffè Corretto", price: "€2.50", desc: "Espresso with grappa or sambuca" },
      ],
      aperitivi: [
        { name: "Aperol Spritz", price: "€6.00", desc: "Aperol, prosecco, soda water", featured: true },
        { name: "Negroni", price: "€7.50", desc: "Gin, Campari, sweet vermouth", featured: true },
        { name: "Campari Spritz", price: "€6.50", desc: "Campari, prosecco, soda water" },
        { name: "Hugo", price: "€6.00", desc: "Elderflower, prosecco, mint, lime" },
        { name: "Bellini", price: "€7.00", desc: "Peach purée, prosecco" },
        { name: "Americano", price: "€6.50", desc: "Campari, sweet vermouth, soda" },
      ],
      bibite: [
        { name: "Still Water", price: "€2.00", desc: "500ml" },
        { name: "Sparkling Water", price: "€2.00", desc: "500ml" },
        { name: "Coca Cola", price: "€3.00", desc: "330ml" },
        { name: "Orange Soda", price: "€3.50", desc: "San Pellegrino" },
        { name: "Lemon Soda", price: "€3.50", desc: "San Pellegrino" },
        { name: "Fruit Juice", price: "€3.50", desc: "Orange, apple, peach" },
      ],
      liquori: [
        { name: "Grappa", price: "€4.00", desc: "Traditional Italian grape spirit" },
        { name: "Limoncello", price: "€4.50", desc: "Lemon liqueur from Amalfi" },
        { name: "Amaro Montenegro", price: "€5.00", desc: "Herbal digestif" },
        { name: "Sambuca", price: "€4.00", desc: "Anise-flavored liqueur" },
        { name: "Fernet Branca", price: "€5.00", desc: "Bitter herbal liqueur" },
        { name: "Amaretto", price: "€4.50", desc: "Almond liqueur", allergens: "🌰 Nuts" },
      ],
      cocktails: [
        { name: "Martini", price: "€9.00", desc: "Gin or vodka, dry vermouth", featured: true },
        { name: "Old Fashioned", price: "€10.00", desc: "Bourbon, sugar, bitters, orange", featured: true },
        { name: "Mojito", price: "€8.00", desc: "White rum, mint, lime, sugar, soda" },
        { name: "Margarita", price: "€8.50", desc: "Tequila, triple sec, lime juice" },
        { name: "Moscow Mule", price: "€8.00", desc: "Vodka, ginger beer, lime" },
        { name: "Gin Tonic", price: "€7.50", desc: "Premium gin, tonic water, botanicals" },
      ],
      cibo: [
        { name: "Bruschetta", price: "€6.00", desc: "Toasted bread, tomato, basil, olive oil", allergens: "🌾 Gluten" },
        { name: "Charcuterie Board", price: "€12.00", desc: "Selection of Italian cured meats" },
        { name: "Cheese Board", price: "€11.00", desc: "Selection of Italian cheeses", allergens: "🥛 Milk" },
        {
          name: "Prosciutto & Mozzarella Sandwich",
          price: "€7.50",
          desc: "Prosciutto, mozzarella, arugula",
          allergens: "🌾 Gluten, 🥛 Milk",
        },
        { name: "Focaccia", price: "€5.00", desc: "Rosemary and olive oil", allergens: "🌾 Gluten" },
        { name: "Mixed Olives", price: "€4.00", desc: "Marinated Italian olives" },
      ],
      dolci: [
        {
          name: "Tiramisù",
          price: "€6.00",
          desc: "Classic Italian dessert with coffee and mascarpone",
          allergens: "🥚 Eggs, 🥛 Milk, 🌾 Gluten",
          featured: true,
        },
        { name: "Panna Cotta", price: "€5.50", desc: "Cream dessert with berry coulis", allergens: "🥛 Milk" },
        {
          name: "Sicilian Cannoli",
          price: "€5.00",
          desc: "Crispy pastry filled with sweet ricotta",
          allergens: "🥛 Milk, 🌾 Gluten",
        },
        { name: "Artisan Gelato", price: "€4.50", desc: "2 scoops - ask for today's flavors", allergens: "🥛 Milk" },
        { name: "Affogato", price: "€5.50", desc: "Vanilla gelato with espresso", allergens: "🥛 Milk" },
        {
          name: "Biscotti",
          price: "€3.50",
          desc: "Traditional almond cookies",
          allergens: "🌰 Nuts, 🌾 Gluten, 🥚 Eggs",
        },
      ],
    },
  },
  fr: {
    subtitle: "Tradition & Qualité",
    nav: {
      caffetteria: "Café",
      aperitivi: "Apéritifs",
      bibite: "Boissons",
      liquori: "Liqueurs",
      cocktails: "Cocktails",
      cibo: "Nourriture",
      dolci: "Desserts",
    },
    backBtn: "Retour au menu principal",
    footer: {
      copyright: "© 2025 Bar Italiano. Tous droits réservés.",
    },
    menu: {
      caffetteria: [
        { name: "Espresso", price: "€1.20", desc: "Espresso italien classique" },
        { name: "Cappuccino", price: "€1.80", desc: "Espresso avec mousse de lait" },
        { name: "Caffè Latte", price: "€2.00", desc: "Espresso avec lait chaud", allergens: "🥛 Lait" },
        { name: "Macchiato", price: "€1.40", desc: "Espresso avec une goutte de lait" },
        { name: "Americano", price: "€1.60", desc: "Espresso avec eau chaude" },
        { name: "Caffè Corretto", price: "€2.50", desc: "Espresso avec grappa ou sambuca" },
      ],
      aperitivi: [
        { name: "Aperol Spritz", price: "€6.00", desc: "Aperol, prosecco, eau gazeuse", featured: true },
        { name: "Negroni", price: "€7.50", desc: "Gin, Campari, vermouth doux", featured: true },
        { name: "Campari Spritz", price: "€6.50", desc: "Campari, prosecco, eau gazeuse" },
        { name: "Hugo", price: "€6.00", desc: "Fleur de sureau, prosecco, menthe, citron vert" },
        { name: "Bellini", price: "€7.00", desc: "Purée de pêche, prosecco" },
        { name: "Americano", price: "€6.50", desc: "Campari, vermouth doux, soda" },
      ],
      bibite: [
        { name: "Eau Plate", price: "€2.00", desc: "500ml" },
        { name: "Eau Gazeuse", price: "€2.00", desc: "500ml" },
        { name: "Coca Cola", price: "€3.00", desc: "330ml" },
        { name: "Soda à l'Orange", price: "€3.50", desc: "San Pellegrino" },
        { name: "Soda au Citron", price: "€3.50", desc: "San Pellegrino" },
        { name: "Jus de Fruits", price: "€3.50", desc: "Orange, pomme, pêche" },
      ],
      liquori: [
        { name: "Grappa", price: "€4.00", desc: "Eau-de-vie de raisin traditionnelle italienne" },
        { name: "Limoncello", price: "€4.50", desc: "Liqueur de citron d'Amalfi" },
        { name: "Amaro Montenegro", price: "€5.00", desc: "Digestif aux herbes" },
        { name: "Sambuca", price: "€4.00", desc: "Liqueur à l'anis" },
        { name: "Fernet Branca", price: "€5.00", desc: "Liqueur amère aux herbes" },
        { name: "Amaretto", price: "€4.50", desc: "Liqueur d'amande", allergens: "🌰 Fruits à coque" },
      ],
      cocktails: [
        { name: "Martini", price: "€9.00", desc: "Gin ou vodka, vermouth sec", featured: true },
        { name: "Old Fashioned", price: "€10.00", desc: "Bourbon, sucre, bitter, orange", featured: true },
        { name: "Mojito", price: "€8.00", desc: "Rhum blanc, menthe, citron vert, sucre, soda" },
        { name: "Margarita", price: "€8.50", desc: "Tequila, triple sec, jus de citron vert" },
        { name: "Moscow Mule", price: "€8.00", desc: "Vodka, bière de gingembre, citron vert" },
        { name: "Gin Tonic", price: "€7.50", desc: "Gin premium, eau tonique, botaniques" },
      ],
      cibo: [
        {
          name: "Bruschetta",
          price: "€6.00",
          desc: "Pain grillé, tomate, basilic, huile d'olive",
          allergens: "🌾 Gluten",
        },
        { name: "Planche de Charcuterie", price: "€12.00", desc: "Sélection de charcuteries italiennes" },
        { name: "Planche de Fromages", price: "€11.00", desc: "Sélection de fromages italiens", allergens: "🥛 Lait" },
        {
          name: "Sandwich Prosciutto & Mozzarella",
          price: "€7.50",
          desc: "Prosciutto, mozzarella, roquette",
          allergens: "🌾 Gluten, 🥛 Lait",
        },
        { name: "Focaccia", price: "€5.00", desc: "Romarin et huile d'olive", allergens: "🌾 Gluten" },
        { name: "Olives Mélangées", price: "€4.00", desc: "Olives italiennes marinées" },
      ],
      dolci: [
        {
          name: "Tiramisù",
          price: "€6.00",
          desc: "Dessert italien classique au café et mascarpone",
          allergens: "🥚 Œufs, 🥛 Lait, 🌾 Gluten",
          featured: true,
        },
        {
          name: "Panna Cotta",
          price: "€5.50",
          desc: "Dessert à la crème avec coulis de fruits rouges",
          allergens: "🥛 Lait",
        },
        {
          name: "Cannoli Siciliens",
          price: "€5.00",
          desc: "Pâtisserie croustillante fourrée à la ricotta sucrée",
          allergens: "🥛 Lait, 🌾 Gluten",
        },
        {
          name: "Gelato Artisanal",
          price: "€4.50",
          desc: "2 boules - demandez les parfums du jour",
          allergens: "🥛 Lait",
        },
        { name: "Affogato", price: "€5.50", desc: "Gelato à la vanille avec espresso", allergens: "🥛 Lait" },
        {
          name: "Biscotti",
          price: "€3.50",
          desc: "Biscuits traditionnels aux amandes",
          allergens: "🌰 Fruits à coque, 🌾 Gluten, 🥚 Œufs",
        },
      ],
    },
  },
  de: {
    subtitle: "Tradition & Qualität",
    nav: {
      caffetteria: "Kaffee",
      aperitivi: "Aperitifs",
      bibite: "Getränke",
      liquori: "Liköre",
      cocktails: "Cocktails",
      cibo: "Essen",
      dolci: "Desserts",
    },
    backBtn: "Zurück zum Hauptmenü",
    footer: {
      copyright: "© 2025 Bar Italiano. Alle Rechte vorbehalten.",
    },
    menu: {
      caffetteria: [
        { name: "Espresso", price: "€1.20", desc: "Klassischer italienischer Espresso" },
        { name: "Cappuccino", price: "€1.80", desc: "Espresso mit Milchschaum" },
        { name: "Caffè Latte", price: "€2.00", desc: "Espresso mit heißer Milch", allergens: "🥛 Milch" },
        { name: "Macchiato", price: "€1.40", desc: "Espresso mit einem Schuss Milch" },
        { name: "Americano", price: "€1.60", desc: "Espresso mit heißem Wasser" },
        { name: "Caffè Corretto", price: "€2.50", desc: "Espresso mit Grappa oder Sambuca" },
      ],
      aperitivi: [
        { name: "Aperol Spritz", price: "€6.00", desc: "Aperol, Prosecco, Sodawasser", featured: true },
        { name: "Negroni", price: "€7.50", desc: "Gin, Campari, süßer Wermut", featured: true },
        { name: "Campari Spritz", price: "€6.50", desc: "Campari, Prosecco, Sodawasser" },
        { name: "Hugo", price: "€6.00", desc: "Holunderblüte, Prosecco, Minze, Limette" },
        { name: "Bellini", price: "€7.00", desc: "Pfirsichpüree, Prosecco" },
        { name: "Americano", price: "€6.50", desc: "Campari, süßer Wermut, Soda" },
      ],
      bibite: [
        { name: "Stilles Wasser", price: "€2.00", desc: "500ml" },
        { name: "Sprudelwasser", price: "€2.00", desc: "500ml" },
        { name: "Coca Cola", price: "€3.00", desc: "330ml" },
        { name: "Orangenlimonade", price: "€3.50", desc: "San Pellegrino" },
        { name: "Zitronenlimonade", price: "€3.50", desc: "San Pellegrino" },
        { name: "Fruchtsaft", price: "€3.50", desc: "Orange, Apfel, Pfirsich" },
      ],
      liquori: [
        { name: "Grappa", price: "€4.00", desc: "Traditioneller italienischer Tresterbrand" },
        { name: "Limoncello", price: "€4.50", desc: "Zitronenlikör aus Amalfi" },
        { name: "Amaro Montenegro", price: "€5.00", desc: "Kräuterdigestif" },
        { name: "Sambuca", price: "€4.00", desc: "Anislikör" },
        { name: "Fernet Branca", price: "€5.00", desc: "Bitterer Kräuterlikör" },
        { name: "Amaretto", price: "€4.50", desc: "Mandellikör", allergens: "🌰 Nüsse" },
      ],
      cocktails: [
        { name: "Martini", price: "€9.00", desc: "Gin oder Wodka, trockener Wermut", featured: true },
        { name: "Old Fashioned", price: "€10.00", desc: "Bourbon, Zucker, Bitter, Orange", featured: true },
        { name: "Mojito", price: "€8.00", desc: "Weißer Rum, Minze, Limette, Zucker, Soda" },
        { name: "Margarita", price: "€8.50", desc: "Tequila, Triple Sec, Limettensaft" },
        { name: "Moscow Mule", price: "€8.00", desc: "Wodka, Ginger Beer, Limette" },
        { name: "Gin Tonic", price: "€7.50", desc: "Premium Gin, Tonic Water, Botanicals" },
      ],
      cibo: [
        {
          name: "Bruschetta",
          price: "€6.00",
          desc: "Geröstetes Brot, Tomate, Basilikum, Olivenöl",
          allergens: "🌾 Gluten",
        },
        { name: "Wurstplatte", price: "€12.00", desc: "Auswahl italienischer Wurstwaren" },
        { name: "Käseplatte", price: "€11.00", desc: "Auswahl italienischer Käsesorten", allergens: "🥛 Milch" },
        {
          name: "Prosciutto & Mozzarella Sandwich",
          price: "€7.50",
          desc: "Prosciutto, Mozzarella, Rucola",
          allergens: "🌾 Gluten, 🥛 Milch",
        },
        { name: "Focaccia", price: "€5.00", desc: "Rosmarin und Olivenöl", allergens: "🌾 Gluten" },
        { name: "Gemischte Oliven", price: "€4.00", desc: "Marinierte italienische Oliven" },
      ],
      dolci: [
        {
          name: "Tiramisù",
          price: "€6.00",
          desc: "Klassisches italienisches Dessert mit Kaffee und Mascarpone",
          allergens: "🥚 Eier, 🥛 Milch, 🌾 Gluten",
          featured: true,
        },
        { name: "Panna Cotta", price: "€5.50", desc: "Sahne-Dessert mit Beerencoulis", allergens: "🥛 Milch" },
        {
          name: "Sizilianische Cannoli",
          price: "€5.00",
          desc: "Knuspriges Gebäck gefüllt mit süßem Ricotta",
          allergens: "🥛 Milch, 🌾 Gluten",
        },
        {
          name: "Handwerkliches Gelato",
          price: "€4.50",
          desc: "2 Kugeln - fragen Sie nach den heutigen Sorten",
          allergens: "🥛 Milch",
        },
        { name: "Affogato", price: "€5.50", desc: "Vanillegelato mit Espresso", allergens: "🥛 Milch" },
        {
          name: "Biscotti",
          price: "€3.50",
          desc: "Traditionelle Mandelkekse",
          allergens: "🌰 Nüsse, 🌾 Gluten, 🥚 Eier",
        },
      ],
    },
  },
}

let currentLanguage = localStorage.getItem("language") || "it"

// State management
let currentCategory = null

// DOM elements
const backBtn = document.getElementById("backBtn")
const header = document.getElementById("header")
const nav = document.getElementById("nav")
const categoryTitle = document.getElementById("categoryTitle")
const main = document.getElementById("main")
const footer = document.getElementById("footer")
const navButtons = document.querySelectorAll(".nav-btn")

const languageBtn = document.getElementById("languageBtn")
const languageDropdown = document.getElementById("languageDropdown")
const currentLangSpan = document.getElementById("currentLang")
const languageOptions = document.querySelectorAll(".language-option")

function updateLanguage(lang) {
  currentLanguage = lang
  localStorage.setItem("language", lang)

  const t = translations[lang]

  // Update current language display
  currentLangSpan.textContent = lang.toUpperCase()

  // Update subtitle
  document.querySelector('[data-i18n="subtitle"]').textContent = t.subtitle

  // Update navigation buttons
  document.querySelectorAll('[data-i18n^="nav."]').forEach((el) => {
    const key = el.getAttribute("data-i18n").split(".")[1]
    el.textContent = t.nav[key]
  })

  // Update back button aria-label
  backBtn.setAttribute("aria-label", t.backBtn)

  // Update footer
  document.querySelector('[data-i18n="footer.copyright"]').textContent = t.footer.copyright

  // Update category title if a category is active
  if (currentCategory) {
    categoryTitle.textContent = t.nav[currentCategory]
  }

  // Update active language option styling
  languageOptions.forEach((option) => {
    if (option.dataset.lang === lang) {
      option.classList.add("active")
    } else {
      option.classList.remove("active")
    }
  })

  // Render menu sections with new language
  renderMenuSections()
}

function renderMenuSections() {
  const t = translations[currentLanguage]
  main.innerHTML = ""

  Object.keys(t.menu).forEach((category) => {
    const section = document.createElement("section")
    section.className = "menu-section"
    section.id = category
    section.dataset.category = category

    const grid = document.createElement("div")
    grid.className = "menu-grid"

    t.menu[category].forEach((item) => {
      const menuItem = document.createElement("div")
      menuItem.className = `menu-item${item.featured ? " featured" : ""}`

      const itemHeader = document.createElement("div")
      itemHeader.className = "item-header"

      const itemName = document.createElement("h3")
      itemName.className = "item-name"
      itemName.textContent = item.name

      const itemPrice = document.createElement("span")
      itemPrice.className = "item-price"
      itemPrice.textContent = item.price

      itemHeader.appendChild(itemName)
      itemHeader.appendChild(itemPrice)

      const itemDesc = document.createElement("p")
      itemDesc.className = "item-description"
      itemDesc.textContent = item.desc

      menuItem.appendChild(itemHeader)
      menuItem.appendChild(itemDesc)

      if (item.allergens) {
        const itemAllergens = document.createElement("p")
        itemAllergens.className = "item-allergens"
        itemAllergens.textContent = item.allergens
        menuItem.appendChild(itemAllergens)
      }

      grid.appendChild(menuItem)
    })

    section.appendChild(grid)
    main.appendChild(section)
  })

  // Reapply active category if one is selected
  if (currentCategory) {
    const activeSection = document.querySelector(`[data-category="${currentCategory}"]`)
    if (activeSection) {
      activeSection.classList.add("active")
    }
  }
}

// Initialize
function init() {
  updateLanguage(currentLanguage)

  languageBtn.addEventListener("click", (e) => {
    e.stopPropagation()
    languageDropdown.classList.toggle("visible")
  })

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!languageBtn.contains(e.target) && !languageDropdown.contains(e.target)) {
      languageDropdown.classList.remove("visible")
    }
  })

  languageOptions.forEach((option) => {
    option.addEventListener("click", () => {
      const lang = option.dataset.lang
      updateLanguage(lang)
      languageDropdown.classList.remove("visible")
    })
  })

  // Add click listeners to navigation buttons
  const navBtns = document.querySelectorAll(".nav-btn")
  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category
      showCategory(category)
    })
  })

  // Add click listener to back button
  backBtn.addEventListener("click", showMainMenu)

  // Add smooth scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    })
  })
}

// Show a specific category
function showCategory(category) {
  if (currentCategory === category) return

  currentCategory = category

  const t = translations[currentLanguage]
  categoryTitle.textContent = t.nav[category] || category

  // Animate transitions
  setTimeout(() => {
    // Show back button
    backBtn.classList.add("visible")

    // Compact header
    header.classList.add("compact")

    // Hide navigation
    nav.classList.add("hidden")

    // Show category title
    categoryTitle.classList.add("visible")

    // Hide footer
    footer.classList.add("hidden")

    // Show selected menu section
    const menuSections = document.querySelectorAll(".menu-section")
    menuSections.forEach((section) => {
      if (section.dataset.category === category) {
        section.classList.add("active")
      } else {
        section.classList.remove("active")
      }
    })

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, 50)
}

// Show main menu
function showMainMenu() {
  currentCategory = null

  // Animate transitions
  setTimeout(() => {
    // Hide back button
    backBtn.classList.remove("visible")

    // Expand header
    header.classList.remove("compact")

    // Show navigation
    nav.classList.remove("hidden")

    // Hide category title
    categoryTitle.classList.remove("visible")

    // Show footer
    footer.classList.remove("hidden")

    // Hide all menu sections
    const menuSections = document.querySelectorAll(".menu-section")
    menuSections.forEach((section) => {
      section.classList.remove("active")
    })

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, 50)
}

// Add keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (languageDropdown.classList.contains("visible")) {
      languageDropdown.classList.remove("visible")
    } else if (currentCategory) {
      showMainMenu()
    }
  }
})

// Add touch swipe support for mobile
let touchStartX = 0
let touchEndX = 0

document.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX
})

document.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX
  handleSwipe()
})

function handleSwipe() {
  const swipeThreshold = 100
  const swipeDistance = touchEndX - touchStartX

  // Swipe right to go back
  if (swipeDistance > swipeThreshold && currentCategory) {
    showMainMenu()
  }
}

// Lazy load images (if any are added)
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        if (img.dataset.src) {
          img.src = img.dataset.src
          img.removeAttribute("data-src")
          observer.unobserve(img)
        }
      }
    })
  })

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img)
  })
}

// Add scroll-to-top button for long sections
function createScrollToTopButton() {
  const scrollBtn = document.createElement("button")
  scrollBtn.innerHTML = "↑"
  scrollBtn.className = "scroll-to-top"
  scrollBtn.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: var(--color-wood);
        color: var(--color-cream);
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        pointer-events: none;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 999;
    `

  document.body.appendChild(scrollBtn)

  // Show/hide based on scroll position
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500 && currentCategory) {
      scrollBtn.style.opacity = "1"
      scrollBtn.style.pointerEvents = "all"
    } else {
      scrollBtn.style.opacity = "0"
      scrollBtn.style.pointerEvents = "none"
    }
  })

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  })
}

// Initialize everything when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    init()
    createScrollToTopButton()
  })
} else {
  init()
  createScrollToTopButton()
}

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Add parallax effect to header (subtle)
const handleScroll = debounce(() => {
  if (!currentCategory) {
    const scrolled = window.scrollY
    const parallaxSpeed = 0.5
    header.style.transform = `translateY(${scrolled * parallaxSpeed}px)`
    header.style.opacity = Math.max(0.3, 1 - scrolled / 500)
  }
}, 10)

window.addEventListener("scroll", handleScroll)
