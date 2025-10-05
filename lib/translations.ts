export type Language = "ro" | "en" | "de"

export const translations = {
  ro: {
    // Navigation
    nav: {
      about: "Despre mine",
      therapies: "Terapii",
      traumaChecklist: "Lista de verificare trauma",
      contact: "Contact",
    },
    // Hero Section
    hero: {
      title: "Un spațiu sigur pentru vindecarea ta",
      subtitle:
        "Bine ați venit în cabinetul meu de consiliere psihologică și terapie pentru traumă. Vă însoțesc pe drumul către mai multă înțelegere de sine și libertate interioară.",
      bookAppointment: "Programează o întâlnire",
      traumaChecklist: "Lista de verificare trauma",
    },
    // About Section
    about: {
      title: "Despre mine",
      subtitle: "Raluca Diana Tocoian - Însoțitoarea ta pe drumul către vindecare",
      description1:
        "Ca psihoterapeut calificat, m-am specializat în lucrul cu traumele. Abordarea mea se bazează pe descoperirile științifice ale Prof. Dr. Franz Ruppert și pe Psihoterapia Psihotraumatică Orientată pe Identitate (IoPT).",
      description2:
        "În cabinetul meu creez un spațiu sigur și lipsit de judecată, în care vă puteți spune și înțelege povestea. Împreună lucrăm la procesarea experiențelor traumatice și la întărirea identității tale sănătoase.",
    },
    // Therapies Section
    therapies: {
      title: "Domenii terapeutice",
      subtitle: "Sprijin specializat pentru diferite forme de traumă",
      learnMore: "Află mai multe",
      identityTrauma: {
        title: "Trauma identității",
        description: "Lucru cu anxietăți existențiale, atacuri de panică și găsirea identității",
      },
      loveTrauma: {
        title: "Trauma iubirii",
        description: "Vindecarea traumelor de atașament și a modelelor relaționale",
      },
      sexualityTrauma: {
        title: "Trauma sexualității",
        description: "Procesarea traumelor sexuale și lucrul cu corpul",
      },
      perpetrationTrauma: {
        title: "Trauma făptuitorului",
        description: "Lucru cu sentimente de vinovăție și rușine",
      },
      lossTrauma: {
        title: "Trauma pierderii",
        description: "Însoțire în doliu și experiențe de pierdere",
      },
      generationalTrauma: {
        title: "Traume transgeneraționale",
        description: "Procesarea traumelor familiale de-a lungul generațiilor",
      },
    },
    // Contact Section
    contact: {
      title: "Contactează-mă",
      subtitle: "Aștept cu nerăbdare mesajul tău și voi răspunde cu plăcere la întrebările tale",
      form: {
        name: "Nume",
        email: "Email",
        message: "Mesaj",
        send: "Trimite mesaj",
        sending: "Se trimite...",
        success: "Mesajul tău a fost trimis cu succes!",
        error: "A apărut o eroare. Te rog încearcă din nou.",
      },
    },
    // Footer
    footer: {
      tagline: "Cabinetul tău pentru consiliere psihologică și terapie pentru traumă",
      rights: "Toate drepturile rezervate.",
    },
    // Trauma Checklist
    traumaChecklist: {
      title: "Lista de verificare trauma",
      author: "După Prof. Dr. Franz Ruppert, 21.02.2022",
      intro1:
        "O psihotraumă poate fi recunoscută fie prin evenimentul traumatic pe care cineva l-a experimentat personal, fie prin strategiile de supraviețuire la traumă care rezultă în mod inevitabil din aceasta.",
      intro2:
        "Această listă de verificare nu este completă și este limitată la câteva evenimente centrale și strategii de supraviețuire care apar cel mai frecvent la persoanele care primesc însoțire terapeutică.",
      categories: {
        generational: "Traume ale generației anterioare",
        identity: "Trauma identității",
        love: "Trauma iubirii",
        sexuality: "Trauma sexualității",
        perpetration: "Trauma propriei făptuiri",
        loss: "Trauma pierderii",
      },
      submit: "Trimite evaluarea",
      submitting: "Se trimite...",
      success: "Evaluarea ta a fost trimisă cu succes!",
      error: "A apărut o eroare. Te rog încearcă din nou.",
    },
    // Cookie Banner
    cookies: {
      title: "Respectăm confidențialitatea ta",
      description:
        "Folosim cookie-uri esențiale pentru a asigura funcționarea corectă a site-ului. Nu folosim cookie-uri de urmărire sau publicitate.",
      accept: "Accept",
      decline: "Refuz",
      learnMore: "Află mai multe",
    },
    // Cookie Policy Page
    cookiePolicy: {
      title: "Politica de Cookie-uri",
      lastUpdated: "Ultima actualizare",
      intro:
        "Această politică de cookie-uri explică ce sunt cookie-urile și cum le folosim pe site-ul nostru. Vă recomandăm să citiți această politică pentru a înțelege ce tip de cookie-uri folosim, informațiile pe care le colectăm și cum sunt folosite aceste informații.",
      whatAreCookies: {
        title: "Ce sunt cookie-urile?",
        content:
          "Cookie-urile sunt fișiere text mici care sunt plasate pe computerul sau dispozitivul mobil atunci când vizitați un site web. Cookie-urile sunt utilizate pe scară largă pentru a face site-urile web să funcționeze sau să funcționeze mai eficient, precum și pentru a furniza informații proprietarilor site-ului.",
      },
      howWeUse: {
        title: "Cum folosim cookie-urile",
        content:
          "Folosim doar cookie-uri esențiale care sunt strict necesare pentru funcționarea site-ului nostru. Aceste cookie-uri vă permit să navigați pe site și să utilizați funcțiile sale, cum ar fi preferințele de limbă.",
      },
      essential: {
        title: "Cookie-uri esențiale",
        content:
          "Aceste cookie-uri sunt necesare pentru ca site-ul să funcționeze și nu pot fi dezactivate în sistemele noastre. Ele sunt de obicei setate doar ca răspuns la acțiunile dvs., cum ar fi setarea preferințelor de confidențialitate, conectarea sau completarea formularelor.",
        examples: "Exemple: preferințe de limbă, consimțământ pentru cookie-uri",
      },
      yourChoices: {
        title: "Alegerile tale",
        content:
          "Puteți controla și/sau șterge cookie-urile după cum doriți. Puteți șterge toate cookie-urile care sunt deja pe computerul dvs. și puteți seta majoritatea browserelor să le împiedice să fie plasate. Cu toate acestea, dacă faceți acest lucru, este posibil să fie necesar să ajustați manual unele preferințe de fiecare dată când vizitați un site.",
      },
      contact: {
        title: "Contactează-ne",
        content:
          "Dacă aveți întrebări despre politica noastră de cookie-uri, vă rugăm să ne contactați prin formularul de contact de pe site.",
      },
    },
  },
  en: {
    // Navigation
    nav: {
      about: "About me",
      therapies: "Therapies",
      traumaChecklist: "Trauma checklist",
      contact: "Contact",
    },
    // Hero Section
    hero: {
      title: "A safe space for your healing",
      subtitle:
        "Welcome to my practice for psychological counseling and trauma therapy. I accompany you on your path to greater self-understanding and inner freedom.",
      bookAppointment: "Book an appointment",
      traumaChecklist: "Trauma checklist",
    },
    // About Section
    about: {
      title: "About me",
      subtitle: "Raluca Diana Tocoian - Your companion on the path to healing",
      description1:
        "As a trained psychotherapist, I have specialized in working with trauma. My approach is based on the scientific findings of Prof. Dr. Franz Ruppert and Identity-Oriented Psychotrauma Therapy (IoPT).",
      description2:
        "In my practice, I create a safe, non-judgmental space where you can tell and understand your story. Together we work on processing traumatic experiences and strengthening your healthy identity.",
    },
    // Therapies Section
    therapies: {
      title: "Therapy areas",
      subtitle: "Specialized support for different forms of trauma",
      learnMore: "Learn more",
      identityTrauma: {
        title: "Identity trauma",
        description: "Working with existential anxieties, panic attacks, and identity formation",
      },
      loveTrauma: {
        title: "Love trauma",
        description: "Healing attachment trauma and relationship patterns",
      },
      sexualityTrauma: {
        title: "Sexuality trauma",
        description: "Processing sexual trauma and body work",
      },
      perpetrationTrauma: {
        title: "Perpetration trauma",
        description: "Working with guilt and shame",
      },
      lossTrauma: {
        title: "Loss trauma",
        description: "Support with grief and loss experiences",
      },
      generationalTrauma: {
        title: "Generational trauma",
        description: "Processing family trauma across generations",
      },
    },
    // Contact Section
    contact: {
      title: "Get in touch",
      subtitle: "I look forward to your message and will be happy to answer your questions",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send message",
        sending: "Sending...",
        success: "Your message has been sent successfully!",
        error: "An error occurred. Please try again.",
      },
    },
    // Footer
    footer: {
      tagline: "Your practice for psychological counseling and trauma therapy",
      rights: "All rights reserved.",
    },
    // Trauma Checklist
    traumaChecklist: {
      title: "Trauma checklist",
      author: "By Prof. Dr. Franz Ruppert, February 21, 2022",
      intro1:
        "A psychotrauma can be recognized either by the traumatic event that someone has experienced themselves, or by the trauma survival strategies that inevitably result from it.",
      intro2:
        "This checklist is not complete and is limited to some central events and survival strategies that most frequently appear in people who receive therapeutic support.",
      categories: {
        generational: "Previous generation trauma",
        identity: "Identity trauma",
        love: "Love trauma",
        sexuality: "Sexuality trauma",
        perpetration: "Own perpetration trauma",
        loss: "Loss trauma",
      },
      submit: "Submit assessment",
      submitting: "Submitting...",
      success: "Your assessment has been submitted successfully!",
      error: "An error occurred. Please try again.",
    },
    // Cookie Banner
    cookies: {
      title: "We respect your privacy",
      description:
        "We use essential cookies to ensure the proper functioning of the site. We do not use tracking or advertising cookies.",
      accept: "Accept",
      decline: "Decline",
      learnMore: "Learn more",
    },
    // Cookie Policy Page
    cookiePolicy: {
      title: "Cookie Policy",
      lastUpdated: "Last updated",
      intro:
        "This cookie policy explains what cookies are and how we use them on our website. We recommend reading this policy to understand what type of cookies we use, the information we collect, and how this information is used.",
      whatAreCookies: {
        title: "What are cookies?",
        content:
          "Cookies are small text files that are placed on your computer or mobile device when you visit a website. Cookies are widely used to make websites work or work more efficiently, as well as to provide information to the site owners.",
      },
      howWeUse: {
        title: "How we use cookies",
        content:
          "We only use essential cookies that are strictly necessary for the operation of our website. These cookies allow you to navigate the site and use its features, such as language preferences.",
      },
      essential: {
        title: "Essential cookies",
        content:
          "These cookies are necessary for the website to function and cannot be disabled in our systems. They are usually only set in response to your actions, such as setting privacy preferences, logging in, or filling out forms.",
        examples: "Examples: language preferences, cookie consent",
      },
      yourChoices: {
        title: "Your choices",
        content:
          "You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed. However, if you do this, you may have to manually adjust some preferences each time you visit a site.",
      },
      contact: {
        title: "Contact us",
        content:
          "If you have any questions about our cookie policy, please contact us through the contact form on the site.",
      },
    },
  },
  de: {
    // Navigation
    nav: {
      about: "Über mich",
      therapies: "Therapien",
      traumaChecklist: "Trauma-Checkliste",
      contact: "Kontakt",
    },
    // Hero Section
    hero: {
      title: "Ein sicherer Raum für Ihre Heilung",
      subtitle:
        "Willkommen in meiner Praxis für psychologische Beratung und Traumatherapie. Ich begleite Sie auf Ihrem Weg zu mehr Selbstverständnis und innerer Freiheit.",
      bookAppointment: "Termin vereinbaren",
      traumaChecklist: "Trauma-Checkliste",
    },
    // About Section
    about: {
      title: "Über mich",
      subtitle: "Raluca Diana Tocoian - Ihre Begleiterin auf dem Weg zur Heilung",
      description1:
        "Als ausgebildete Psychotherapeutin habe ich mich auf die Arbeit mit Traumata spezialisiert. Mein Ansatz basiert auf den wissenschaftlichen Erkenntnissen von Prof. Dr. Franz Ruppert und der Identitätsorientierten Psychotraumatherapie (IoPT).",
      description2:
        "In meiner Praxis schaffe ich einen sicheren, wertfreien Raum, in dem Sie Ihre Geschichte erzählen und verstehen können. Gemeinsam arbeiten wir daran, traumatische Erfahrungen zu verarbeiten und Ihre gesunde Identität zu stärken.",
    },
    // Therapies Section
    therapies: {
      title: "Therapiebereiche",
      subtitle: "Spezialisierte Unterstützung für verschiedene Formen von Trauma",
      learnMore: "Mehr erfahren",
      identityTrauma: {
        title: "Trauma der Identität",
        description: "Arbeit mit existenziellen Ängsten, Panikattacken und Identitätsfindung",
      },
      loveTrauma: {
        title: "Trauma der Liebe",
        description: "Heilung von Bindungstraumata und Beziehungsmustern",
      },
      sexualityTrauma: {
        title: "Trauma der Sexualität",
        description: "Verarbeitung sexueller Traumata und Körperarbeit",
      },
      perpetrationTrauma: {
        title: "Trauma der Täterschaft",
        description: "Arbeit mit Schuld- und Schamgefühlen",
      },
      lossTrauma: {
        title: "Verlusttrauma",
        description: "Begleitung bei Trauer und Verlusterfahrungen",
      },
      generationalTrauma: {
        title: "Generationsübergreifende Traumata",
        description: "Verarbeitung von Familientraumata über Generationen",
      },
    },
    // Contact Section
    contact: {
      title: "Kontakt aufnehmen",
      subtitle: "Ich freue mich auf Ihre Nachricht und beantworte gerne Ihre Fragen",
      form: {
        name: "Name",
        email: "E-Mail",
        message: "Nachricht",
        send: "Nachricht senden",
        sending: "Wird gesendet...",
        success: "Ihre Nachricht wurde erfolgreich gesendet!",
        error: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
      },
    },
    // Footer
    footer: {
      tagline: "Ihre Praxis für psychologische Beratung und Traumatherapie",
      rights: "Alle Rechte vorbehalten.",
    },
    // Trauma Checklist
    traumaChecklist: {
      title: "Trauma-Checkliste",
      author: "Nach Prof. Dr. Franz Ruppert, 21.02.2022",
      intro1:
        "Ein Psychotrauma ist entweder an dem traumatischen Ereignis erkennbar, das jemand selbst erlebt hat, oder an den Trauma-Überlebensstrategien, die sich daraus zwangläufig ergeben.",
      intro2:
        "Diese Checkliste ist nicht vollständig und auf einige zentrale Ereignisse und Überlebensstrategien begrenzt, die sich bei den Menschen, die therapeutisch begleitet werden, am häufigsten zeigen.",
      categories: {
        generational: "Traumata der Vorgeneration",
        identity: "Trauma der Identität",
        love: "Trauma der Liebe",
        sexuality: "Trauma der Sexualität",
        perpetration: "Trauma der eigenen Täterschaft",
        loss: "Verlusttrauma",
      },
      submit: "Bewertung absenden",
      submitting: "Wird gesendet...",
      success: "Ihre Bewertung wurde erfolgreich gesendet!",
      error: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
    },
    // Cookie Banner
    cookies: {
      title: "Wir respektieren Ihre Privatsphäre",
      description:
        "Wir verwenden nur essenzielle Cookies, um die ordnungsgemäße Funktion der Website zu gewährleisten. Wir verwenden keine Tracking- oder Werbe-Cookies.",
      accept: "Akzeptieren",
      decline: "Ablehnen",
      learnMore: "Mehr erfahren",
    },
    // Cookie Policy Page
    cookiePolicy: {
      title: "Cookie-Richtlinie",
      lastUpdated: "Zuletzt aktualisiert",
      intro:
        "Diese Cookie-Richtlinie erklärt, was Cookies sind und wie wir sie auf unserer Website verwenden. Wir empfehlen, diese Richtlinie zu lesen, um zu verstehen, welche Art von Cookies wir verwenden, welche Informationen wir sammeln und wie diese Informationen verwendet werden.",
      whatAreCookies: {
        title: "Was sind Cookies?",
        content:
          "Cookies sind kleine Textdateien, die auf Ihrem Computer oder Mobilgerät abgelegt werden, wenn Sie eine Website besuchen. Cookies werden häufig verwendet, um Websites funktionsfähig zu machen oder effizienter zu gestalten sowie um Informationen an die Website-Betreiber zu liefern.",
      },
      howWeUse: {
        title: "Wie wir Cookies verwenden",
        content:
          "Wir verwenden nur essenzielle Cookies, die für den Betrieb unserer Website unbedingt erforderlich sind. Diese Cookies ermöglichen es Ihnen, auf der Website zu navigieren und ihre Funktionen zu nutzen, wie z.B. Spracheinstellungen.",
      },
      essential: {
        title: "Essenzielle Cookies",
        content:
          "Diese Cookies sind für die Funktion der Website erforderlich und können in unseren Systemen nicht deaktiviert werden. Sie werden normalerweise nur als Reaktion auf Ihre Aktionen gesetzt, wie z.B. das Festlegen von Datenschutzeinstellungen, das Anmelden oder das Ausfüllen von Formularen.",
        examples: "Beispiele: Spracheinstellungen, Cookie-Zustimmung",
      },
      yourChoices: {
        title: "Ihre Wahlmöglichkeiten",
        content:
          "Sie können Cookies nach Belieben kontrollieren und/oder löschen. Sie können alle Cookies löschen, die bereits auf Ihrem Computer gespeichert sind, und Sie können die meisten Browser so einstellen, dass sie das Setzen von Cookies verhindern. Wenn Sie dies tun, müssen Sie jedoch möglicherweise bei jedem Besuch einer Website einige Einstellungen manuell anpassen.",
      },
      contact: {
        title: "Kontaktieren Sie uns",
        content:
          "Wenn Sie Fragen zu unserer Cookie-Richtlinie haben, kontaktieren Sie uns bitte über das Kontaktformular auf der Website.",
      },
    },
  },
} as const

export const traumaChecklistItems = {
  ro: {
    generational: [
      "Mama mamei mele este traumatizată",
      "Mama tatălui meu este traumatizată",
      "Tatăl mamei mele este traumatizat",
      "Tatăl tatălui meu este traumatizat",
      "Mama mea este traumatizată",
      "Tatăl meu este traumatizat",
    ],
    identity: [
      "Nu am fost dorit(ă) ca copil de mama mea",
      "Nu am fost dorit(ă) ca copil de tatăl meu",
      "Am supraviețuit unei tentative de avort",
      "Am experimentat violență în pântecele mamei mele",
      "Sufăr de atacuri de panică",
      "Sufăr de anxietăți cronice",
      "Am sexul greșit pentru părinții mei",
      "Voința mea a fost frântă prin violență de părinții mei, profesori, superiori",
      "Îmi caut identitatea în exterior (familie, muncă, țara de origine, religie, partid politic...)",
      "Vreau să fiu mai bun decât alții",
      "Nu mă pot apăra împotriva atribuirilor altora",
      "Am fost dat(ă) spre adopție devreme de părinții mei",
    ],
    love: [
      "Nu am primit de la părinții mei iubirea de care aveam nevoie ca copil",
      "A trebuit/trebuie întotdeauna să fiu acolo pentru părinții mei",
      "Am sentimentul că trebuie să-mi salvez părinții",
      "Încă sper că într-o zi voi fi iubit(ă) de părinții mei",
      "Cred că copiii trebuie să fie recunoscători părinților lor în mod fundamental",
      "Am sentimente de vinovăție față de părinții mei",
      "Sunt fixat(ă) în principal pe ceea ce gândesc alții despre mine",
      "Încă îmi caut locul în familia mea",
      "Îmi fac multe griji pentru alți oameni",
      "Uneori mă cuprind accese imense de furie",
    ],
    sexuality: [
      "Am fost nevoit(ă) să suport o circumcizie genitală",
      "Am experimentat abuzuri sexuale ca copil sau adolescent",
      "Am experimentat violență sexuală în relația mea de cuplu",
      "Am fost violat(ă) de un străin",
      "Am experimentat violență în timpul nașterii ca femeie",
      "Nu am aproape deloc amintiri din copilărie",
      "Am boli fizice cronice",
      "Îmi resping corpul",
      "Nu simt nimic",
      "Caut distragere de la grijile cotidiene prin sexualitate",
      "Consum droguri (țigări, alcool, medicamente, psihofarmace)",
      "Sunt fie depresiv(ă), fie agresiv(ă)",
    ],
    perpetration: [
      "Am avortat un copil",
      "Am făcut violență altor oameni",
      "Nu le-am dat copiilor mei iubirea de care aveau nevoie",
      "Mi-am traumatizat copilul sexual",
      "Mă aflu în conflicte continue care îmi amenință existența cu alți oameni",
      "Am sentimente puternice de vinovăție și rușine",
      "Nu îndrăznesc să spun adevărul",
    ],
    loss: ["Am pierdut devreme un părinte/ambii părinți", "Am pierdut devreme un frate/o soră", "Am pierdut un copil"],
  },
  en: {
    generational: [
      "My mother's mother is traumatized",
      "My father's mother is traumatized",
      "My mother's father is traumatized",
      "My father's father is traumatized",
      "My mother is traumatized",
      "My father is traumatized",
    ],
    identity: [
      "I was not wanted as a child by my mother",
      "I was not wanted as a child by my father",
      "I survived an abortion attempt",
      "I experienced violence in my mother's womb",
      "I suffer from panic attacks",
      "I suffer from chronic anxieties",
      "I have the wrong gender for my parents",
      "My will was broken by violence from my parents, teachers, superiors",
      "I seek my identity externally (family, work, country of origin, religion, political party...)",
      "I want to be better than others",
      "I cannot defend myself against attributions from others",
      "I was given up for adoption early by my parents",
    ],
    love: [
      "I did not receive the love from my parents that I needed as a child",
      "I always had to/still have to be there for my parents",
      "I feel I have to save my parents",
      "I still hope to be loved by my parents one day",
      "I believe children must fundamentally be grateful to their parents",
      "I have feelings of guilt towards my parents",
      "I am mainly fixated on what others think of me",
      "I am still looking for my place in my family",
      "I worry a lot about other people",
      "Sometimes I am overcome by immense fits of rage",
    ],
    sexuality: [
      "I had to endure genital mutilation",
      "I experienced sexual abuse as a child or adolescent",
      "I experienced sexual violence in my partnership",
      "I was raped by a stranger",
      "I experienced violence during childbirth as a woman",
      "I have almost no memories of my childhood",
      "I have chronic physical illnesses",
      "I reject my body",
      "I feel nothing",
      "I seek distraction from everyday worries through sexuality",
      "I consume drugs (cigarettes, alcohol, medication, psychopharmaceuticals)",
      "I am either depressive or aggressive",
    ],
    perpetration: [
      "I had an abortion",
      "I inflicted violence on other people",
      "I did not give my children the love they needed",
      "I sexually traumatized my child",
      "I am in ongoing existentially threatening conflicts with other people",
      "I have strong feelings of guilt and shame",
      "I dare not speak the truth",
    ],
    loss: ["I lost a parent/both parents early", "I lost a sibling early", "I lost a child"],
  },
  de: {
    generational: [
      "Die Mutter meiner Mutter ist traumatisiert",
      "Die Mutter meines Vaters ist traumatisiert",
      "Der Vater meiner Mutter ist traumatisiert",
      "Der Vater meines Vaters ist traumatisiert",
      "Meine Mutter ist traumatisiert",
      "Mein Vater ist traumatisiert",
    ],
    identity: [
      "Ich bin als Kind von meiner Mutter nicht gewollt",
      "Ich bin als Kind von meinem Vater nicht gewollt",
      "Ich habe einen Abtreibungsversuch überlebt",
      "Ich habe im Bauch meiner Mutter Gewalt erlebt",
      "Ich leide unter Panikattacken",
      "Ich leide unter chronischen Ängsten",
      "Ich habe für meine Eltern das falsche Geschlecht",
      "Mein Wille wurde durch meine Eltern, Lehrer, Vorgesetzten mit Gewalt gebrochen",
      "Ich suche meine Identität im Außen (Familie, Arbeit, Herkunftsland, Religion, politische Partei...)",
      "Ich will besser sein als andere",
      "Ich kann mich gegen Zuschreibungen von anderen nicht wehren",
      "Ich wurde von meinen Eltern früh zur Adoption weggegeben",
    ],
    love: [
      "Ich habe von meinen Eltern nicht die Liebe bekommen, die ich als Kind gebraucht hätte",
      "Ich musste immer/muss noch immer für meine Eltern da sein",
      "Ich habe das Gefühl, meine Eltern retten zu müssen",
      "Ich hoffe noch immer, von meinen Eltern eines Tages geliebt zu werden",
      "Ich meine, Kindern müssen ihren Eltern grundsätzlich dankbar sein",
      "Ich habe Schuldgefühle gegenüber meinen Eltern",
      "Ich bin vor allem darauf fixiert, was andere über mich denken",
      "Ich suche noch immer nach meinem Platz in meiner Familie",
      "Ich mache mir viele Sorgen um andere Menschen",
      "Manchmal überkommen mich immense Wutanfälle",
    ],
    sexuality: [
      "Ich habe eine Genitalbeschneidung erdulden müssen",
      "Ich habe als Kind oder Jugendlicher sexuelle Übergriffe erlebt",
      "Ich habe in meiner Partnerschaft sexuelle Gewalt erlebt",
      "Ich bin von einem Fremden vergewaltigt worden",
      "Ich habe als Frau Gewalt während der Geburt erlebt",
      "Ich habe an meine Kindheit so gut wie keine Erinnerungen",
      "Ich habe chronische körperliche Krankheiten",
      "Ich lehne meinen Körper ab",
      "Ich fühle nichts",
      "Ich suche durch Sexualität Ablenkung von meinen Alltagssorgen",
      "Ich konsumiere Drogen (Zigaretten, Alkohol, Medikamente, Psychopharmaka)",
      "Ich bin entweder depressiv oder aggressiv",
    ],
    perpetration: [
      "Ich habe ein Kind abgetrieben",
      "Ich habe anderen Menschen Gewalt angetan",
      "Ich habe meinen Kindern nicht die Liebe gegeben, die sie gebraucht hätten",
      "Ich habe mein Kind sexuell traumatisiert",
      "Ich befinde mich in andauernden existenzbedrohlichen Konflikten mit anderen Menschen",
      "Ich habe starke Schuld- und Schamgefühle",
      "Ich getraue mich nicht, die Wahrheit auszusprechen",
    ],
    loss: [
      "Ich habe einen Elternteil/beide Eltern früh verloren",
      "Ich habe ein Geschwister früh verloren",
      "Ich habe ein Kind verloren",
    ],
  },
} as const
