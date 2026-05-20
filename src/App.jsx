import React, { useState, useEffect } from 'react';
import { Search, FileText, CheckCircle2, FileDown, Bot, Send, MapPin, AlertCircle, Globe } from 'lucide-react';

const i18n = {
  fr: {
    headerTitle: "Paperwork",
    forLawyers: "Pour Avocats & Comptables",
    heroTitle1: "Évitez les files d'attente.",
    heroTitle2: "Nous connaissons les papiers.",
    heroSub: "La bureaucratie tunisienne, simplifiée. Trouvez exactement quels documents vous avez besoin, où aller et quoi remplir—en quelques secondes.",
    searchPlaceholder: "Ex: Je veux ouvrir une société",
    backToSearch: "← Retour à la recherche",
    stepsGuide: "Guide étape par étape",
    requiredPapers: "Documents requis",
    premiumTitle: "Service Premium Complet",
    premiumDesc: "Vous ne voulez pas le faire vous-même ? Nous gérons tout le processus avec nos experts-comptables partenaires.",
    getQuote: "Obtenir un devis gratuit",
    downloadTemplates: "Télécharger les modèles",
    aiAssistant: "Assistant IA (Derja/Français)",
    aiInput: "Posez votre question...",
    aiGreeting: "Aslema! Je peux vous aider avec vos démarches. Que cherchez-vous ?",
    suggestions: ["Ouvrir une société", "Inscription CNSS", "Renouveler le passeport"]
  },
  ar: {
    headerTitle: "بايبروورك",
    forLawyers: "للمحامين والمحاسبين",
    heroTitle1: "تجاوز الصفوف.",
    heroTitle2: "نحن نعرف الأوراق المطلوبة.",
    heroSub: "التبسيط في الإدارة التونسية. اعرف بالضبط الأوراق المطلوبة، وين تمشي، وشنوة تعمر—في ثواني.",
    searchPlaceholder: "مثال: نحب نحل شركة",
    backToSearch: "العودة للبحث →",
    stepsGuide: "خطوة بخطوة",
    requiredPapers: "الأوراق المطلوبة",
    premiumTitle: "خدمة شاملة",
    premiumDesc: "ما تحبش تكسر راسك؟ أحنا نتكفلو بكل شيء مع شركائنا من المحاسبين.",
    getQuote: "أطلب تسعيرة مجانية",
    downloadTemplates: "تحميل النماذج",
    aiAssistant: "المساعد الذكي (الدارجة/عربي)",
    aiInput: "اسأل سؤالك...",
    aiGreeting: "عسلامة! نجم نعاونك في الأوراق. شنوة تلوّج؟",
    suggestions: ["نحل شركة", "التسجيل في الكنام / CNSS", "تجديد الباسبور"]
  }
};

const realData = {
  "company": {
    fr: {
      title: "Créer une SARL en Tunisie",
      steps: [
        { title: "Déclaration d'Ouverture (APII)", desc: "Obtenir l'attestation de dépôt de déclaration auprès de l'Agence de Promotion de l'Industrie et de l'Innovation.", wait: "1-2 jours" },
        { title: "Certificat de Non-Similitude (INPI)", desc: "Réserver le nom de la société à l'Institut National de la Propriété Industrielle.", wait: "1 jour" },
        { title: "Statuts & Domiciliation", desc: "Rédiger et enregistrer les statuts, et obtenir un contrat de location ou de domiciliation.", wait: "2-3 jours" },
        { title: "Matricule Fiscal (Recette)", desc: "S'inscrire à la Recette des Finances pour obtenir l'identifiant fiscal.", wait: "1 jour" },
        { title: "Registre National des Entreprises (RNE)", desc: "Immatriculation finale au RNE et publication au JORT.", wait: "3-5 jours" }
      ],
      papers: [
        "Copies CIN des gérants (légalisées)",
        "Contrat de location (légalisé) ou attestation de domiciliation",
        "10 exemplaires des statuts originaux (enregistrés à la recette des finances)",
        "Attestation de dépôt APII",
        "Certificat de non-similitude INPI"
      ],
      downloads: [
        { name: "Modèle Statuts SARL", size: "45 KB" },
        { name: "Formulaire APII", size: "120 KB" }
      ],
      aiResponse: "Pour une société, vous avez le choix entre SARL et SUARL. Si vous êtes seul, la SUARL est idéale. Je peux vous fournir le formulaire ?"
    },
    ar: {
      title: "تأسيس شركة (SARL) في تونس",
      steps: [
        { title: "التصريح بالاستثمار (APII)", desc: "الحصول على شهادة إيداع التصريح من وكالة النهوض بالصناعة والتجديد.", wait: "1-2 أيام" },
        { title: "شهادة عدم تشابه الاسم (INPI)", desc: "حجز اسم الشركة في المعهد الوطني للمواصفات والملكية الصناعية.", wait: "يوم واحد" },
        { title: "القانون الأساسي وتوطين الشركة", desc: "كتابة القانون الأساسي وتسجيله، وعقد كراء أو توطين.", wait: "2-3 أيام" },
        { title: "المعرف الجبائي (القباضة)", desc: "التسجيل في القباضة المالية للحصول على المعرف الجبائي (باتيندا).", wait: "يوم واحد" },
        { title: "السجل الوطني للمؤسسات (RNE)", desc: "التسجيل النهائي في السجل الوطني للمؤسسات والنشر في الرائد الرسمي.", wait: "3-5 أيام" }
      ],
      papers: [
        "نسخ مطابقة للأصل من بطاقة التعريف للشركاء",
        "عقد كراء مسجل أو شهادة توطين",
        "10 نسخ من القانون الأساسي (مسجلة بالقباضة)",
        "شهادة إيداع التصريح APII",
        "شهادة حجز التسمية INPI"
      ],
      downloads: [
        { name: "نموذج القانون الأساسي SARL", size: "45 KB" },
        { name: "مطبوعة وكالة النهوض بالصناعة", size: "120 KB" }
      ],
      aiResponse: "تنجم تحل SUARL كانك وحدك، وإلا SARL كان معاك شركاء. تحب نعطيك المطبوعة؟"
    }
  },
  "cnss": {
    fr: {
      title: "Immatriculation Travailleur Indépendant (CNSS)",
      steps: [
        { title: "Préparer le dossier", desc: "Rassembler la CIN, la patente et remplir le formulaire d'immatriculation.", wait: "Immédiat" },
        { title: "Dépôt au bureau CNSS", desc: "Déposer le dossier au bureau régional ou local de la CNSS dont dépend votre activité.", wait: "1 jour" },
        { title: "Obtention du numéro", desc: "Réception du numéro d'affiliation et du livret CNSS.", wait: "1-2 semaines" }
      ],
      papers: [
        "Copie de la Carte d'Identité Nationale (CIN)",
        "Copie de la carte d'identification fiscale (Patente)",
        "Extrait de naissance récent (moins de 3 mois)",
        "Formulaire d'affiliation dûment rempli et signé"
      ],
      downloads: [
        { name: "Demande d'immatriculation (Formulaire)", size: "85 KB" }
      ],
      aiResponse: "L'immatriculation CNSS nécessite d'abord une patente. Vous l'avez déjà ?"
    },
    ar: {
      title: "التسجيل كعامل مستقل في الضمان الاجتماعي (CNSS)",
      steps: [
        { title: "تحضير الملف", desc: "تحضير بطاقة التعريف، الباتيندا، وتعمير مطبوعة التسجيل.", wait: "حيني" },
        { title: "الإيداع في مكتب الـ CNSS", desc: "إيداع الملف في المكتب الجهوي أو المحلي الأقرب لمقر نشاطك.", wait: "يوم واحد" },
        { title: "الحصول على الرقم", desc: "استلام رقم الانخراط ودفتر الضمان الاجتماعي.", wait: "1-2 أسابيع" }
      ],
      papers: [
        "نسخة من بطاقة التعريف الوطنية",
        "نسخة من المعرف الجبائي (الباتيندا)",
        "مضمون ولادة حديث (أقل من 3 أشهر)",
        "مطبوعة الانخراط معمرة وممضاة"
      ],
      downloads: [
        { name: "مطلب تسجيل (مطبوعة)", size: "85 KB" }
      ],
      aiResponse: "باش تقيّد في الـ CNSS لازمك باتيندا قبل. عندك باتيندا؟"
    }
  },
  "passport": {
    fr: {
      title: "Renouvellement du Passeport Tunisien",
      steps: [
        { title: "Achat du Timbre Fiscal", desc: "Acheter un timbre de 110 DT (ou 33 DT pour les étudiants) à la recette des finances.", wait: "Immédiat" },
        { title: "Préparation des Photos", desc: "Prendre 4 photos d'identité récentes, format passeport.", wait: "Immédiat" },
        { title: "Dépôt au Poste de Police", desc: "Déposer le dossier complet au poste de police ou garde nationale de votre lieu de résidence.", wait: "1 jour" },
        { title: "Récupération", desc: "Récupérer le nouveau passeport après la période de traitement.", wait: "1-2 semaines" }
      ],
      papers: [
        "L'ancien passeport à renouveler",
        "Copie de la Carte d'Identité Nationale",
        "4 photos d'identité",
        "Timbre fiscal (110 DT ou 33 DT)",
        "Attestation de travail / certificat de présence scolaire (si la profession a changé)"
      ],
      downloads: [
        { name: "Formulaire de demande de passeport", size: "60 KB" }
      ],
      aiResponse: "Pour le passeport, n'oubliez pas que le timbre étudiant est à 33 DT au lieu de 110 DT ! Vous êtes étudiant ?"
    },
    ar: {
      title: "تجديد جواز السفر التونسي",
      steps: [
        { title: "شراء الطابع الجبائي", desc: "شراء طابع بـ 110 دينار (أو 33 دينار للطلبة والتلاميذ) من القباضة.", wait: "حيني" },
        { title: "تحضير الصور", desc: "تحضير 4 تصاور شمسية جديدة.", wait: "حيني" },
        { title: "الإيداع في مركز الأمن", desc: "تقديم الملف لمركز الشرطة أو الحرس الوطني مرجع النظر لسُكناك.", wait: "يوم واحد" },
        { title: "استلام الجواز", desc: "استلام الباسبور الجديد بعد مدة الانتظار.", wait: "1-2 أسابيع" }
      ],
      papers: [
        "جواز السفر القديم",
        "نسخة من بطاقة التعريف الوطنية",
        "4 صور شمسية",
        "طابع جبائي (110 د أو 33 د)",
        "شهادة عمل أو شهادة حضور مدرسية (في حال تغيير المهنة)"
      ],
      downloads: [
        { name: "مطبوعة طلب جواز سفر", size: "60 KB" }
      ],
      aiResponse: "بالنسبة للباسبور، كانك طالب الطابع بـ 33 دينار برك. إنت تقرى؟"
    }
  }
};

function App() {
  const [lang, setLang] = useState('fr');
  const [query, setQuery] = useState("");
  const [activeResultKey, setActiveResultKey] = useState(null);
  const [chat, setChat] = useState([]);
  const [chatInput, setChatInput] = useState("");

  const t = i18n[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Reset chat when lang changes
  useEffect(() => {
    setChat([{ role: "ai", text: t.aiGreeting }]);
  }, [lang, t.aiGreeting]);

  const detectScenario = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes("société") || lower.includes("company") || lower.includes("شركة")) return "company";
    if (lower.includes("cnss") || lower.includes("cnam") || lower.includes("كنام") || lower.includes("ضمان")) return "cnss";
    if (lower.includes("passport") || lower.includes("passeport") || lower.includes("باسبور") || lower.includes("جواز")) return "passport";
    return "company"; // Default
  };

  const handleSearch = (e) => {
    e?.preventDefault();
    if (!query.trim()) return;
    const scenario = detectScenario(query);
    setActiveResultKey(scenario);
    
    setChat([
      { role: "ai", text: t.aiGreeting },
      { role: "user", text: query },
      { role: "ai", text: realData[scenario][lang].aiResponse }
    ]);
  };

  const handleSuggestion = (sug) => {
    setQuery(sug);
    const scenario = detectScenario(sug);
    setActiveResultKey(scenario);
    
    setChat([
      { role: "ai", text: t.aiGreeting },
      { role: "user", text: sug },
      { role: "ai", text: realData[scenario][lang].aiResponse }
    ]);
  };

  const sendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const newChat = [...chat, { role: "user", text: chatInput }];
    setChat(newChat);
    setChatInput("");
    
    setTimeout(() => {
      setChat([...newChat, { role: "ai", text: lang === 'fr' ? "Je comprends. N'hésitez pas à vérifier les documents requis sur la gauche." : "فهمتك. تنجم تثبت من الأوراق المطلوبة على اليمين." }]);
    }, 1000);
  };

  const toggleLang = () => {
    setLang(lang === 'fr' ? 'ar' : 'fr');
    // If there's an active result, we keep it, just language translates automatically.
  };

  const activeResult = activeResultKey ? realData[activeResultKey][lang] : null;

  return (
    <>
      <header>
        <div className="container header-content">
          <a href="/" className="logo" onClick={(e) => { e.preventDefault(); setActiveResultKey(null); setQuery(""); }}>
            <FileText className="icon" />
            {t.headerTitle} <span className="text-gradient">AI</span>
          </a>
          <div className="header-actions">
            <button className="btn btn-outline" style={{ display: 'none' }}>{t.forLawyers}</button>
            <button onClick={toggleLang} className="lang-switch flex items-center gap-2">
              <Globe size={18} />
              {lang === 'fr' ? 'العربية' : 'Français'}
            </button>
          </div>
        </div>
      </header>

      <main>
        {!activeResult ? (
          <section className="hero container animate-fade-in">
            <h1>{t.heroTitle1} <br /><span className="text-gradient">{t.heroTitle2}</span></h1>
            <p>{t.heroSub}</p>
            
            <div className="search-container">
              <form onSubmit={handleSearch}>
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder={t.searchPlaceholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button type="submit" className="search-button">
                  <Search size={20} />
                </button>
              </form>
            </div>

            <div className="suggestions delay-1 animate-fade-in">
              {t.suggestions.map((sug, i) => (
                <div key={i} className="suggestion-chip" onClick={() => handleSuggestion(sug)}>
                  {sug}
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="container results-section animate-fade-in">
            {/* Left Column: Steps & Documents */}
            <div>
              <button 
                onClick={() => setActiveResultKey(null)} 
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}
              >
                {t.backToSearch}
              </button>
              
              <h2 style={{ fontSize: '2.2rem', marginBottom: '2rem' }}>{activeResult.title}</h2>

              <div className="card">
                <h3><MapPin className="icon" /> {t.stepsGuide}</h3>
                <div className="timeline mt-4">
                  {activeResult.steps.map((step, i) => (
                    <div className="timeline-item" key={i}>
                      <div className="timeline-dot"></div>
                      <div className="timeline-content">
                        <div className="flex justify-between items-center mb-2">
                          <h4>{step.title}</h4>
                          <span className="badge badge-info">{step.wait}</span>
                        </div>
                        <p>{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3><CheckCircle2 className="icon" /> {t.requiredPapers}</h3>
                <ul className="checklist mt-4">
                  {activeResult.papers.map((paper, i) => (
                    <li key={i}>
                      <CheckCircle2 size={20} className="check-icon" />
                      <span>{paper}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="card" style={{ background: 'var(--primary-light)', borderColor: 'var(--primary)' }}>
                 <h3><AlertCircle className="icon" /> {t.premiumTitle}</h3>
                 <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{t.premiumDesc}</p>
                 <button className="btn btn-primary">{t.getQuote}</button>
              </div>
            </div>

            {/* Right Column: AI Assistant & Downloads */}
            <div>
              <div className="card">
                <h3><FileDown className="icon" /> {t.downloadTemplates}</h3>
                <div className="mt-4">
                  {activeResult.downloads.map((dl, i) => (
                    <div className="download-item" key={i}>
                      <div className="download-info">
                        <FileText size={20} className="download-icon" />
                        <div>
                          <div style={{ fontSize: '0.95rem', fontWeight: 500 }}>{dl.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{dl.size}</div>
                        </div>
                      </div>
                      <button className="btn-icon">
                        <FileDown size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ai-assistant">
                <div className="ai-header">
                  <Bot className="icon" /> {t.aiAssistant}
                </div>
                <div className="ai-messages">
                  {chat.map((msg, i) => (
                    <div key={i} className={`message ${msg.role}`}>
                      {msg.text}
                    </div>
                  ))}
                </div>
                <form className="ai-input-area" onSubmit={sendChat}>
                  <input 
                    type="text" 
                    className="ai-input" 
                    placeholder={t.aiInput}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                  />
                  <button type="submit" className="btn-icon" style={{ background: 'var(--primary)', color: 'white' }}>
                    <Send size={18} />
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}

export default App;
