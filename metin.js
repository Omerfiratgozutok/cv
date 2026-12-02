// Kişisel sitenin kendi metinleri (TR/EN). Deneyim maddeleri, rakamlar ve yetkinlikler ../pdf/icerik.js'ten gelir.
window.METIN = {
  tr: {
    nav: { kisaca: "Kısaca", isler: "İşler", nasil: "Nasıl çalışırım" },
    dilDugme: "EN", dilEtiket: "Switch to English",
    heroKelime: ["VERİ", "KARAR", "OTOMASYON"],
    rolUst: "Ürün & Veri Analisti", rolAlt: "veriyi karara, kararı otomasyona çeviriyorum",
    ipucu: "Fareyi gezdirin, noktalar kaçar. Basılı tutup bırakın, dağılır.",
    cvIndir: "CV'yi indir (PDF)", yaz: "Yazın",
    kisacaH: "Kısaca",
    kisaca: [
      ["Kimim", "Ege Üniversitesi İstatistik mezunuyum. 2022'den beri Türkiye'nin kredi bürosu KKB'de ürün ve veri analistiyim; 2024'ten beri Uzman unvanıyla, Ankara'dan uzaktan çalışıyorum. Türkçe ana dilim, İngilizcem ileri düzeyde."],
      ["Ne yapıyorum", "Findeks dışındaki tüm ürünlerimiz B2B: kurumlara 7/24 sorgu hizmeti veriyor. Kurumların aylık ve yıllık kullanım adetlerini izliyorum: kim çok kullanıyor, kim az, neden. Ürünler TCKN bazlı olduğu için aynı kişilerin farklı ürünlerdeki izini karşılaştırıyorum. Bulguları rapor ve dashboard'a çevirip product manager'lara ve üst yönetime sunuyorum. Tek B2C ürünümüz Findeks'te kampanyaları ölçüyor, gelen üyeleri tutmak ve gelire yöneltmek için growth analizleri yapıyorum. Bunu yıllarca Qlik, Oracle BI ve Excel ile yaptım; bugün odağım AI."],
      ["Neyi farklı yapıyorum", "Hipotezle başlarım, veriyle sınarım. Bir kampanyaya \"işe yaradı mı\" diye değil; kimi getirdi, kim kaldı, kim ödedi ve neden diye bakarım. Hipotezimi yıkmaya çalışan görüşü bilerek ararım. Tekrar eden ölçümü AI ile otomatiğe bağlarım ki zamanım yeni sorulara kalsın."],
      ["Ne arıyorum", "Bir uygulamanın büyümesini uçtan uca sahiplenebileceğim bir rol: kullanıcı kazanımı, kreatif hipotezleri test etmek, retention ve gelir. Ölçüm tarafından geliyorum; kampanyayı kurmaktan sonucunu ölçmeye kadar işin tamamında olmak istiyorum."]
    ],
    harita: ["İzmir · 2014–2021", "İstanbul · 2021–2024", "Ankara · 2024–"],
    haritaNot: "İzmir'de istatistik, İstanbul'da staj ve KKB, Şubat 2024'ten beri Ankara'dan uzaktan.",
    islerH: "Ne iş yaptım",
    islerAlt: "KKB'de, Ağu 2022'den bugüne. Tema tema.",
    rakamlar: [
      ["40 hafta", "her salı ücretsiz kullanım kampanyası, ölçümden gelire"],
      ["Milyonlarca TL", "bulduğum gelir kaçağıyla geri kazanılan gelir"],
      ["100+", "otomatik Oracle BI agent'ı"],
      ["Her sabah", "LLM yorumlu, kendini güncelleyen dashboard"]
    ],
    isler: [
      { grup: "Growth & kampanya · Findeks (B2C)" },
      "**Her salı bir kerelik ücretsiz kullanım sunan 40 haftalık kampanyayı ölçtüm**: yeni/mevcut üye ayrımı, cohort takibi ve öncesi/sonrası satış atfıyla ölçüm çerçevesini kurdum; kampanyanın getirdiği üyeleri elde tutma ve ücretliye geçiş boyunca izledim.",
      "**Yeni üyeleri tutmak ve gelire yöneltmek için growth analizleri yaptım**: 4 inaktiflik grubu, 14 metrik ve 4 seviyeli segment ağacıyla inaktif üye analizi geri kazanım stratejisini besledi; CRM push bildirimlerinin satışa etkisini ölçüyorum.",
      "**Kullanıcı akışındaki sürtünmeyi azalttım**: nadiren doldurulan form alanlarını kaldırma önerim uygulandı. Üye taleplerini kategorize edip otomatik çözülebilecek tipleri AI ekibine taşıdım.",
      { grup: "Kullanım & gelir analitiği · B2B" },
      "**Kurumların 7/24 sorgu kullanımını izliyorum**: aylık ve yıllık adetler, kim çok kim az kullanıyor ve neden; rapor ve dashboard'larla product manager'lara ve üst yönetime sunuyorum.",
      "**TCKN bazlı çapraz ürün analizi kurdum**: aynı kişileri ürünler arasında karşılaştırdım; yüksek frekanslı logları günlük/saatlik seviyeye indirerek bir ürünün kullanmayan kurumlara katacağı ek bilgiyi gösterdim.",
      "**Kullanım ile fatura arasındaki bir gelir kaçağını buldum**: faturalamayı besleyen veri akışını kendi inisiyatifimle doğrularken, bir kurumun kullanımının faturaya yansımadığını tespit ettim. Yazılım ekibiyle kök nedeni çözdük, geçmişe dönük düzeltme yapıldı; milyonlarca TL gelir geri kazanıldı. Sonrasında önerdiğim başka süreç iyileştirmeleri de uygulandı.",
      { grup: "Dashboard, otomasyon & AI" },
      "**Bir product manager için her sabah kendini güncelleyen dashboard platformu kurdum**: n8n akışı veriyi Python ile analiz ediyor, şirket içi LLM (GLM Flash) yorum yazıyor, her sayı analizle doğrulanmadan yayına çıkmıyor. Docker Compose ile paketleyip DevOps'a devrettim.",
      "**100+ otomatik Oracle BI agent'ı ve Qlik Sense KPI dashboard'ları kurdum**: düzenli raporlar kendiliğinden gidiyor; dış müşterilere güvenli rapor dağıtımını UiPath RPA ile otomatikleştirdim.",
      "**Ekipte AI kullanımını yaygınlaştırıyorum**: veri şirket dışına çıkmadan şirket içi LLM'lerle analiz yapıyorum; ortak Yapay Zeka alanını kurup 14 iş tipini AI araçlarıyla eşleyen bir harita hazırladım; TCMB EVDS verisini MCP ile yönetim raporlarına bağladım."
    ],
    yetkinlik: [
      ["AI", "Claude Code, OpenCode, LLM entegrasyonu (GLM), MCP sunucuları, n8n ile AI otomasyonu", 4],
      ["BI", "Oracle BI, Qlik Sense, KPI dashboard'ları", 1],
      ["Growth", "AARRR hunisi, kampanya ölçümü ve atıf, cohort ve retention, segmentasyon, churn ve geri kazanım, hipotez testi", 2],
      ["Veri", "SQL (Oracle, PostgreSQL), Python, Excel", 0],
      ["Otomasyon", "n8n, Docker Compose, UiPath RPA, GitHub Actions", 3]
    ],
    yazdimH: "Yazdığım yol haritası",
    yazdim: "Growth'u nasıl yürütmek gerektiğini bir dokümana döktüm: AARRR, Digital Marketing Measurement Model, cohort analizi ve SaaS metrikleri. Sayfadaki her istatistik birincil kaynağına bağlı.",
    yazdimLink: "Growth Hacking yol haritası",
    caps: [
      "Ölçüm çerçevesi: kampanya öncesi ve sonrası, yeni ve mevcut üye ayrımı, <b>ücretsizden ücretliye geçiş</b>. Haftalar kaydırdıkça açılıyor.",
      "Kurumların yüksek frekanslı sorgu logları gün × saat ızgarasına iniyor; böylece join satırları çoğaltmıyor.",
      "Her halka bir Oracle BI agent'ı, kendi takviminde dönüyor. Bugün aynı mantığı n8n ve LLM ile kuruyorum."
    ],
    nasilH: "Bir işi nasıl kurarım",
    nasilAlt: "Örnek: bir B2B ürününün product manager'ı için kurduğum, her sabah kendini güncelleyen dashboard.",
    semaEtiket: "Dashboard platformunun günlük akışı, 9 adım",
    semaKaydir: "tamamı için yana kaydırın",
    nasilAdimlarH: "Nasıl çalışıyor",
    nasilAdimlar: [
      ["1–4", "Veri ve analiz", "Her sabah 07:00'de n8n akışı başlatır; Oracle'dan veri çekilir, Python analiz eder."],
      ["5–7", "AI yorumu ve kontrol", "Şirket içi LLM (GLM Flash) yorumu yazar. Yorumdaki her sayı analizde aranır; tutmazsa yorum yayına çıkmaz."],
      ["8–9", "Yayın ve bildirim", "Dashboard tek hamlede güncellenir, kimse yarım veri görmez. Sorun olursa mail gider."]
    ],
    nasilTest: "10 senaryo, 23 kontrol ve 17 tarayıcı testiyle doğrulandı.",
    ilkelerKisa: ["Önce araştır, sonra seç", "Sayıyı analiz üretir, AI yorumlar", "Veri içeride kalır", "Çalıştığını görmeden bitti deme"],
    ilkelerH: "İlkelerim",
    ilkeler: [
      ["Önce araştırırım, sonra seçerim", "Aracı adı için değil, işe uyduğu için seçerim. Dashboard için Evidence'ı değerlendirdim; yeni sürümünde statik çıktı kalkıp telemetri gelince eledim, test edilmiş kendi şablonumla devam ettim."],
      ["Sayıyı analiz üretir, AI yorumlar", "LLM'in yazdığı her sayı analiz çıktısında birebir aranır. Bulunmazsa yorum yayına çıkmaz; dünkü yorum \"güncel değil\" etiketiyle kalır."],
      ["Veri içeride kalır", "Şirket verisiyle yalnız şirket içi LLM'lerle çalışırım. Dış bir kaynağı (TCMB EVDS) AI asistanına bağlamadan önce kişisel veri taraması yaptım."],
      ["Analizi ben yaparım, kararı ekip verir", "İşim stratejiye ölçülmüş bulgu taşımak. Sunumlarım talimat değil, kararı besleyen kanıttır."],
      ["Çalıştığını görmeden bitti demem", "Dashboard platformunu 10 senaryo ve 23 kontrolle, ayrıca 17 tarayıcı testiyle doğruladım: GLM hataları, kesintisiz yayın ve geri alma dahil."],
      ["Yazılı bırakırım", "Her önemli kararı gerekçesiyle karar günlüğüne yazarım; devralan kişi \"bu neden böyle\" diye sormasın."]
    ],
    cantaH: "Alet çantası",
    cantaAlt: "İşte kullandıklarım. Hangi aracın ne zaman doğru olduğunu araştırarak seçerim.",
    merakH: "Son dönemde araştırdıklarım",
    merak: ["Sentetik veri (MOSTLY AI)", "Çok ajanlı yerel asistan (LangGraph + Ollama)", "MCP sunucuları", "n8n ile veri akışları", "HTML'den PDF ve ölçümle düzen testi (Playwright)", "Kod bilgi grafiği (Graphify)", "Kodla diyagram (archify)", "Yerel konuşma tanıma (whisper.cpp)"],
    merakNot: "Bunları AI ile hızlı prototipleyerek denerim; işe yarayanı işe taşırım.",
    egitimH: "Eğitim ve diller",
    iletisimH: "Merhaba",
    iletisimMetin: "Bir analiz ya da bir rol için yazın.",
    pdfTr: "CV · Türkçe PDF", pdfEn: "CV · English PDF",
    alt: "Harita: Natural Earth (kamu malı). Şema: archify. Yazılar: Big Shoulders, Familjen Grotesk, Pixelify Sans (SIL OFL)."
  },
  en: {
    nav: { kisaca: "In short", isler: "Work", nasil: "How I work" },
    dilDugme: "TR", dilEtiket: "Türkçeye geç",
    heroKelime: ["DATA", "DECISION", "AUTOMATION"],
    rolUst: "Product & Data Analyst", rolAlt: "turning data into decisions, and decisions into automation",
    ipucu: "Move the pointer and the dots scatter. Press, hold and release to burst them.",
    cvIndir: "Download CV (PDF)", yaz: "Write to me",
    kisacaH: "In short",
    kisaca: [
      ["Who I am", "A statistics graduate from Ege University. Since 2022 I've been a product and data analyst at KKB, Turkey's credit bureau; Specialist since 2024, working remotely from Ankara. Native Turkish, advanced English."],
      ["What I do", "Apart from Findeks, all our products are B2B: they serve institutions with 24/7 query services. I track monthly and yearly usage per institution: who uses a lot, who uses little, and why. Since the products are keyed by national ID, I compare the same individuals across products. I turn the findings into reports and dashboards for product managers and senior management. On Findeks, our only B2C product, I measure campaigns and run growth analyses to keep new members and turn them into revenue. I did this for years with Qlik, Oracle BI and Excel; today my focus is AI."],
      ["What I do differently", "I start with a hypothesis and test it with data. I don't ask whether a campaign worked; I ask who it brought in, who stayed, who paid, and why. I deliberately look for the view that would break my hypothesis, and I automate the repeating measurement with AI so my time goes to new questions."],
      ["What I'm looking for", "A role where I can own an app's growth end to end: user acquisition, testing creative hypotheses, retention and revenue. I come from the measurement side; I want to be in the whole loop, from launching a campaign to measuring its result."]
    ],
    harita: ["İzmir · 2014–2021", "Istanbul · 2021–2024", "Ankara · 2024–"],
    haritaNot: "Statistics in İzmir, internship and KKB in Istanbul, remote from Ankara since February 2024.",
    islerH: "What I've done",
    islerAlt: "At KKB, from Aug 2022 to today. Theme by theme.",
    rakamlar: [
      ["40 weeks", "free-use-every-Tuesday campaign, from measurement to revenue"],
      ["7-figure TL", "recovered after I found a revenue leak"],
      ["100+", "automated Oracle BI agents"],
      ["Every morning", "self-refreshing, LLM-annotated dashboard"]
    ],
    isler: [
      { grup: "Growth & campaigns · Findeks (B2C)" },
      "**Measured a 40-week campaign that gave users one free use every Tuesday**: built the measurement framework with new vs. existing members, cohort tracking and before/after sales attribution, and followed the members it brought in through retention and paid conversion.",
      "**Ran growth analyses to keep new members and turn them into revenue**: an inactive-member analysis with 4 inactivity groups, 14 metrics and a 4-level segment tree fed the win-back strategy; I'm now measuring how CRM push notifications move sales.",
      "**Reduced friction in the user flow**: my recommendation to remove rarely completed form fields was adopted. Categorized member tickets and took the auto-resolvable types to the AI team.",
      { grup: "Usage & revenue analytics · B2B" },
      "**Track institutions' 24/7 query usage**: monthly and yearly volumes, who uses a lot, who uses little and why, presented to product managers and senior management through reports and dashboards.",
      "**Built a cross-product analysis keyed on national ID**: compared the same individuals across products and folded high-frequency logs to daily/hourly grain to show the extra signal a product would give non-using institutions.",
      "**Found a revenue leak between usage and billing**: while validating the data flow that feeds billing on my own initiative, I found that one institution's usage wasn't reaching its invoices. We fixed the root cause with engineering and corrected it retroactively, recovering seven-figure (TL) revenue. Further process improvements I proposed afterwards were adopted too.",
      { grup: "Dashboards, automation & AI" },
      "**Built a dashboard platform that refreshes itself every morning for a product manager**: an n8n pipeline analyzes the data in Python, an in-house LLM (GLM Flash) writes the commentary, and nothing publishes until every number checks out. Packaged with Docker Compose and handed to DevOps.",
      "**Built 100+ automated Oracle BI agents and Qlik Sense KPI dashboards**: recurring reports send themselves; automated secure external report delivery with UiPath RPA.",
      "**Driving AI adoption across the team**: analysis with in-house LLMs so data stays inside, a shared AI workspace with a map matching 14 job types to AI tools, and Central Bank (EVDS) data connected to management reports via MCP."
    ],
    yetkinlik: [
      ["AI", "Claude Code, OpenCode, LLM integration (GLM), MCP servers, AI automation with n8n", 4],
      ["BI", "Oracle BI, Qlik Sense, KPI dashboards", 1],
      ["Growth", "AARRR funnel, campaign measurement and attribution, cohort and retention, segmentation, churn and win-back, hypothesis testing", 2],
      ["Data", "SQL (Oracle, PostgreSQL), Python, Excel", 0],
      ["Automation", "n8n, Docker Compose, UiPath RPA, GitHub Actions", 3]
    ],
    yazdimH: "The roadmap I wrote",
    yazdim: "I put how growth should be run into one document: AARRR, the Digital Marketing Measurement Model, cohort analysis and SaaS metrics. Every statistic on the page links to its primary source.",
    yazdimLink: "Growth Hacking roadmap",
    caps: [
      "The measurement frame: before and after the campaign, new vs. existing members, <b>free to paid</b>. The weeks open as you scroll.",
      "High-frequency query logs fold into a day × hour grid, so joins don't multiply rows.",
      "Each ring is an Oracle BI agent on its own schedule. Today I build the same idea with n8n and an LLM."
    ],
    nasilH: "How I build a job",
    nasilAlt: "Example: a dashboard that refreshes itself every morning, built for a B2B product's product manager.",
    semaEtiket: "Daily flow of the dashboard platform, 9 steps",
    semaKaydir: "swipe sideways to see it all",
    nasilAdimlarH: "How it works",
    nasilAdimlar: [
      ["1–4", "Data and analysis", "At 07:00 every morning n8n starts the flow; data comes from Oracle and Python analyzes it."],
      ["5–7", "AI commentary and checks", "An in-house LLM (GLM Flash) writes the commentary. Every number in it is matched against the analysis; if one doesn't match, it doesn't ship."],
      ["8–9", "Publish and alert", "The dashboard updates in one step, so nobody sees half-updated data. If something fails, an email goes out."]
    ],
    nasilTest: "Verified with 10 scenarios, 23 checks and 17 browser tests.",
    ilkelerKisa: ["Research first, then choose", "Analysis makes the numbers, AI comments", "Data stays inside", "Not done until I've seen it work"],
    ilkelerH: "Principles",
    ilkeler: [
      ["Research first, then choose", "I pick a tool because it fits the job, not for its name. I evaluated Evidence for the dashboard; when its new release dropped static output and added telemetry, I ruled it out and went on with my own tested template."],
      ["The analysis makes the numbers, the AI comments", "Every number the LLM writes is matched exactly against the analysis output. If one is missing, the commentary doesn't ship; yesterday's stays, marked \"not current\"."],
      ["Data stays inside", "Company data only goes to in-house LLMs. Before connecting an outside source (Central Bank EVDS) to an AI assistant, I ran a personal-data scan on it."],
      ["I do the analysis, the team makes the call", "My job is to bring measured findings to strategy. My decks are evidence for a decision, not instructions."],
      ["Not done until I've seen it work", "I verified the dashboard platform with 10 scenarios and 23 checks plus 17 browser tests, including LLM failures, zero-downtime publishing and rollback."],
      ["I leave it in writing", "Every important decision goes into a decision log with its reason, so whoever takes over never has to ask why."]
    ],
    cantaH: "Toolkit",
    cantaAlt: "What I use at work. I choose by researching which tool is right for which moment.",
    merakH: "What I've been exploring",
    merak: ["Synthetic data (MOSTLY AI)", "Local multi-agent assistant (LangGraph + Ollama)", "MCP servers", "Data pipelines with n8n", "HTML-to-PDF and measured layout tests (Playwright)", "Code knowledge graphs (Graphify)", "Diagrams as code (archify)", "Local speech-to-text (whisper.cpp)"],
    merakNot: "I try these by prototyping quickly with AI, and carry what works into my job.",
    egitimH: "Education and languages",
    iletisimH: "Hello",
    iletisimMetin: "For an analysis or a role, write to me.",
    pdfTr: "CV · Turkish PDF", pdfEn: "CV · English PDF",
    alt: "Map: Natural Earth (public domain). Diagram: archify. Type: Big Shoulders, Familjen Grotesk, Pixelify Sans (SIL OFL)."
  }
};
