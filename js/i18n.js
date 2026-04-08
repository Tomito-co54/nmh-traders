/* ==========================================
   BILINGUAL SYSTEM (ES / EN)
   ========================================== */

const translations = {
  es: {
    // Brand
    "brand.name": "NMH Traders",

    // Nav
    "nav.products": "Productos",
    "nav.features": "Características",
    "nav.howItWorks": "Cómo Funciona",
    "nav.faq": "Preguntas Frecuentes",

    // Hero
    "hero.title": "Expert Advisors para\nResultados Reales",
    "hero.subtitle": "Expert Advisors profesionales para MetaTrader. Ejecución automatizada para tu operativa.",
    "hero.cta": "Ver Productos",
    "hero.badge1": "Compatible MT4 & MT5",
    "hero.badge2": "Operación 24/5",
    "hero.badge3": "Estrategias Backtested",

    // Products
    "products.title": "Nuestros Expert Advisors",
    "products.subtitle": "Algoritmos diseñados para operar con disciplina y consistencia.",
    "products.buyBtn": "Comprar Ahora",

    "products.ea1.name": "EA GESTIÓN",
    "products.ea1.desc": "Calculadora de compañía para tu operativa en MT5. Presentá tu operación previamente en el gráfico, recibiendo información automática de la posición (Riesgo, PNL, Ratio y Lotaje), y ejecutando automáticamente bajo los parámetros asignados, con Break Even automático y Ratio dinámico.",
    "products.ea1.stat1": "Riesgo automático",
    "products.ea1.stat2": "Break Even dinámico",
    "products.ea1.stat3": "MT5",

    "products.ea2.name": "EA NEUTRALIZACIÓN",
    "products.ea2.desc": "Si tu operativa incluye la neutralización de liquidez de Máximos y Mínimos y el patrón de reversión (Pin Bar + Engulfing Pattern), este bot es tu mejor aliado. Asigná los niveles a neutralizar y el EA identifica la neutralización, espera la confirmación de precio y ejecuta automáticamente con riesgo seleccionado y Break Even dinámico.",
    "products.ea2.stat1": "Neutralización automática",
    "products.ea2.stat2": "Pin Bar + Engulfing",
    "products.ea2.stat3": "Break Even dinámico",
    "products.moreBtn": "Más Información",
    "products.mediaPlaceholder": "Contenido multimedia próximamente",
    "products.cryptoBtn": "Pagar con USDT",

    // Crypto Modal
    "crypto.title": "Pagar con USDT",
    "crypto.step1": "Enviá el monto exacto en USDT (red TRC-20) a la siguiente dirección:",
    "crypto.copy": "Copiar",
    "crypto.step2": "Enviá el comprobante (hash de transacción o screenshot) a:",
    "crypto.step3": "Recibirás el EA en tu email dentro de las próximas 24 horas.",
    "crypto.note": "Usá red TRC-20 para comisiones más bajas. Si tenés dudas, escribinos antes de enviar.",

    // Features
    "features.title": "¿Por Qué Elegirnos?",
    "features.subtitle": "Herramientas profesionales diseñadas para traders serios.",
    "features.f1.title": "Gestión Operativa Automatizada",
    "features.f1.desc": "Reducí tu operativa a solo uno o dos pasos para mejorar tu gestión y consistencia.",
    "features.f2.title": "Accesibilidad",
    "features.f2.desc": "Nuestros EAs son herramientas para Traders Profesionales al alcance de Traders particulares minoristas.",
    "features.f3.title": "Gestión de Riesgo",
    "features.f3.desc": "Stop loss, take profit y control de lotaje integrados. Protegé tu capital en todo momento.",
    "features.f4.title": "MT4 & MT5 Compatible",
    "features.f4.desc": "Funciona con las plataformas de trading más populares del mundo.",
    "features.f5.title": "Actualizaciones de por Vida",
    "features.f5.desc": "Mediante un Fee mensual, contarás con todas las mejoras y actualizaciones futuras.",
    "features.f6.title": "Soporte por Email",
    "features.f6.desc": "¿Tenés dudas? Nuestro equipo te ayuda con la instalación y configuración.",

    // How It Works
    "howItWorks.title": "Cómo Funciona",
    "howItWorks.subtitle": "Empezá a operar en 3 simples pasos.",
    "howItWorks.step1.title": "Comprá y Descargá",
    "howItWorks.step1.desc": "Elegí tu Expert Advisor, completá la compra y recibí el archivo del Expert Advisor.",
    "howItWorks.step2.title": "Instalá en MetaTrader",
    "howItWorks.step2.desc": "Copiá el archivo en la carpeta de Experts de tu MetaTrader. Incluimos guía paso a paso.",
    "howItWorks.step3.title": "Activá y Operá",
    "howItWorks.step3.desc": "Arrastrá el EA al gráfico, ajustá los parámetros y dejá que opere automáticamente.",

    // FAQ
    "faq.title": "Preguntas Frecuentes",
    "faq.q1.q": "¿Qué es un Expert Advisor?",
    "faq.q1.a": "Un Expert Advisor (EA) es un programa que se ejecuta en MetaTrader y opera automáticamente según los parámetros programados; abre, gestiona y cierra posiciones por vos.",
    "faq.q2.q": "¿Qué broker puedo usar?",
    "faq.q2.a": "Cualquier broker que soporte MetaTrader 4 o MetaTrader 5. Recomendamos brokers con spreads bajos y buena ejecución.",
    "faq.q3.q": "¿Necesito un VPS?",
    "faq.q3.a": "No es obligatorio, pero sí recomendable. Un VPS (Servidor Virtual Privado) mantiene tu MetaTrader corriendo 24/5 sin depender de tu computadora personal. Hay opciones desde $5/mes.",
    "faq.q4.q": "¿Qué tipos de EAs comercializan?",
    "faq.q4.a": "Contamos tanto con EAs de gestión como de análisis. El bot de gestión es la compañía ideal para simplificar absolutamente cualquier tipo de operativa al calcular, ejecutar y gestionar el trade mediante parámetros asignados. El bot de análisis te permite marcar precios de activación para que el EA monitoree y ejecute mediante cumplimiento de parámetros.",
    "faq.q5.q": "¿Tienen política de reembolso?",
    "faq.q5.a": "Dado que los Expert Advisors son productos digitales descargables, no ofrecemos reembolsos una vez entregado el archivo. Te recomendamos revisar toda la información del producto antes de comprar.",
    "faq.q6.q": "¿Cómo instalo el EA?",
    "faq.q6.a": "Con tu compra recibirás una guía de instalación detallada. El proceso es simple: copiá el archivo .ex4 o .ex5 en la carpeta \"Experts\" de MetaTrader, compilalo, actualiza y arrastrá el EA al gráfico.",

    // Footer
    "footer.tagline": "Expert Advisors profesionales para MetaTrader.",
    "footer.linksTitle": "Enlaces",
    "footer.contactTitle": "Contacto",
    "footer.disclaimer": "<strong>Aviso de Riesgo:</strong> El trading en mercados financieros implica un riesgo significativo de pérdida. El rendimiento pasado no garantiza resultados futuros. Los Expert Advisors son herramientas que ejecutan estrategias programadas, pero no eliminan el riesgo inherente del trading. Operá únicamente con capital que puedas permitirte perder. Este sitio no constituye asesoramiento financiero.",
    "footer.rights": "Todos los derechos reservados."
  },

  en: {
    // Brand
    "brand.name": "NMH Traders",

    // Nav
    "nav.products": "Products",
    "nav.features": "Features",
    "nav.howItWorks": "How It Works",
    "nav.faq": "FAQ",

    // Hero
    "hero.title": "Expert Advisors for\nReal Results",
    "hero.subtitle": "Professional Expert Advisors for MetaTrader. Automated execution for your trading.",
    "hero.cta": "View Products",
    "hero.badge1": "MT4 & MT5 Compatible",
    "hero.badge2": "24/5 Operation",
    "hero.badge3": "Backtested Strategies",

    // Products
    "products.title": "Our Expert Advisors",
    "products.subtitle": "Algorithms designed to trade with discipline and consistency.",
    "products.buyBtn": "Buy Now",

    "products.ea1.name": "EA GESTIÓN",
    "products.ea1.desc": "Your trading companion calculator for MT5. Preview your trade on the chart and receive automatic position data (Risk, PNL, Ratio, and Lot Size), then execute automatically with your assigned parameters, featuring automatic Break Even with dynamic Ratio.",
    "products.ea1.stat1": "Auto Risk",
    "products.ea1.stat2": "Dynamic Break Even",
    "products.ea1.stat3": "MT5",

    "products.ea2.name": "EA NEUTRALIZACIÓN",
    "products.ea2.desc": "If your strategy includes liquidity neutralization of Highs and Lows and the reversal pattern (Pin Bar + Engulfing Pattern), this bot is your best ally. Assign the levels to neutralize and the EA identifies the neutralization, waits for price confirmation, and executes automatically with selected risk and dynamic Break Even.",
    "products.ea2.stat1": "Auto Neutralization",
    "products.ea2.stat2": "Pin Bar + Engulfing",
    "products.ea2.stat3": "Dynamic Break Even",
    "products.moreBtn": "More Information",
    "products.mediaPlaceholder": "Multimedia content coming soon",
    "products.cryptoBtn": "Pay with USDT",

    // Crypto Modal
    "crypto.title": "Pay with USDT",
    "crypto.step1": "Send the exact amount in USDT (TRC-20 network) to the following address:",
    "crypto.copy": "Copy",
    "crypto.step2": "Send the receipt (transaction hash or screenshot) to:",
    "crypto.step3": "You'll receive the EA in your email within 24 hours.",
    "crypto.note": "Use TRC-20 network for lower fees. If you have questions, contact us before sending.",

    // Features
    "features.title": "Why Choose Us?",
    "features.subtitle": "Professional tools designed for serious traders.",
    "features.f1.title": "Automated Trade Management",
    "features.f1.desc": "Reduce your trading to just one or two steps to improve your management and consistency.",
    "features.f2.title": "Accessibility",
    "features.f2.desc": "Our EAs are Professional Trader tools within reach of retail individual Traders.",
    "features.f3.title": "Risk Management",
    "features.f3.desc": "Built-in stop loss, take profit, and lot size control. Protect your capital at all times.",
    "features.f4.title": "MT4 & MT5 Compatible",
    "features.f4.desc": "Works with the world's most popular trading platforms.",
    "features.f5.title": "Lifetime Updates",
    "features.f5.desc": "With a monthly Fee, you'll have access to all future improvements and updates.",
    "features.f6.title": "Email Support",
    "features.f6.desc": "Got questions? Our team will help you with installation and setup.",

    // How It Works
    "howItWorks.title": "How It Works",
    "howItWorks.subtitle": "Start trading in 3 simple steps.",
    "howItWorks.step1.title": "Purchase & Download",
    "howItWorks.step1.desc": "Choose your Expert Advisor, complete the purchase, and receive the Expert Advisor file.",
    "howItWorks.step2.title": "Install on MetaTrader",
    "howItWorks.step2.desc": "Copy the file into your MetaTrader Experts folder. Step-by-step guide included.",
    "howItWorks.step3.title": "Activate & Trade",
    "howItWorks.step3.desc": "Drag the EA onto a chart, adjust the parameters, and let it trade automatically.",

    // FAQ
    "faq.title": "Frequently Asked Questions",
    "faq.q1.q": "What is an Expert Advisor?",
    "faq.q1.a": "An Expert Advisor (EA) is a program that runs on MetaTrader and trades automatically based on programmed parameters; it opens, manages, and closes positions for you.",
    "faq.q2.q": "Which broker can I use?",
    "faq.q2.a": "Any broker that supports MetaTrader 4 or MetaTrader 5. We recommend brokers with low spreads and good execution.",
    "faq.q3.q": "Do I need a VPS?",
    "faq.q3.a": "It's not mandatory, but highly recommended. A VPS (Virtual Private Server) keeps your MetaTrader running 24/5 without depending on your personal computer. Options start from $5/month.",
    "faq.q4.q": "What types of EAs do you offer?",
    "faq.q4.a": "We offer both management and analysis EAs. The management bot is the ideal companion to simplify any type of trading by calculating, executing, and managing trades through assigned parameters. The analysis bot allows you to set activation prices for the EA to monitor and execute upon parameter fulfillment.",
    "faq.q5.q": "Do you have a refund policy?",
    "faq.q5.a": "Since Expert Advisors are downloadable digital products, we do not offer refunds once the file has been delivered. We recommend reviewing all product information before purchasing.",
    "faq.q6.q": "How do I install the EA?",
    "faq.q6.a": "With your purchase, you'll receive a detailed installation guide. The process is simple: copy the .ex4 or .ex5 file into MetaTrader's \"Experts\" folder, compile it, refresh, and drag the EA onto a chart.",

    // Footer
    "footer.tagline": "Professional Expert Advisors for MetaTrader.",
    "footer.linksTitle": "Links",
    "footer.contactTitle": "Contact",
    "footer.disclaimer": "<strong>Risk Disclaimer:</strong> Trading in financial markets involves significant risk of loss. Past performance does not guarantee future results. Expert Advisors are tools that execute programmed strategies but do not eliminate the inherent risk of trading. Only trade with capital you can afford to lose. This website does not constitute financial advice.",
    "footer.rights": "All rights reserved."
  }
};

function setLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = translations[lang]?.[key];
    if (text) {
      // Use innerHTML for keys that contain HTML (like disclaimer)
      if (text.includes('<')) {
        el.innerHTML = text;
      } else {
        // Preserve <br> in hero title
        if (key === 'hero.title') {
          el.innerHTML = text.replace(/\n/g, '<br>');
        } else {
          el.textContent = text;
        }
      }
    }
  });

  // Update html lang attribute
  document.documentElement.lang = lang;

  // Update toggle buttons
  document.querySelectorAll('.lang-toggle__btn').forEach(btn => {
    btn.classList.toggle('lang-toggle__btn--active', btn.dataset.lang === lang);
  });

  // Save preference
  localStorage.setItem('preferred-lang', lang);
}

// Initialize language
function initLanguage() {
  const saved = localStorage.getItem('preferred-lang');
  if (saved) {
    setLanguage(saved);
  } else {
    const browserLang = navigator.language || navigator.userLanguage || 'es';
    setLanguage(browserLang.startsWith('es') ? 'es' : 'en');
  }
}

// Bind toggle buttons
document.querySelectorAll('.lang-toggle__btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

initLanguage();
