/* disfilm i18n + account preferences + civilization themes */
(function () {
  "use strict";
  const DICT = {
  "en": {
    "Film Keşif Motoru için JavaScript gereklidir.": "JavaScript is required to use disfilm.",
    "Ara": "Search",
    "Temel Filtreler": "Basic Filters",
    "IMDb puanı (en az)": "IMDb rating (min)",
    "IMDb puanı (en çok)": "IMDb rating (max)",
    "IMDb en az oy sayısı": "Minimum IMDb votes",
    "TMDB en az oy sayısı": "Minimum TMDB votes",
    "TMDB puanı (en az)": "TMDB rating (min)",
    "TMDB puanı (en çok)": "TMDB rating (max)",
    "Film yılı (en erken)": "Release year (from)",
    "Film yılı (en geç)": "Release year (to)",
    "Film süresi (en düşük dk)": "Runtime (min, min)",
    "Film süresi (en yüksek dk)": "Runtime (max, min)",
    "Metascore (en az)": "Metascore (min)",
    "Metascore (en çok)": "Metascore (max)",
    "Hasılat (USD, en az)": "Revenue (USD, min)",
    "Hasılat (USD, en çok)": "Revenue (USD, max)",
    "Bütçe (USD, en az)": "Budget (USD, min)",
    "Bütçe (USD, en çok)": "Budget (USD, max)",
    "Film türü": "Genre",
    "Tümünü seç": "Select all",
    "Çakışan filmleri dahil et": "Include conflicting films",
    "Alt türler": "Subgenres",
    "Klişeler / anlatı motifleri": "Tropes / narrative motifs",
    "Temalar": "Themes",
    "Film dili (özgün dil)": "Original language",
    "Yapım ülkeleri": "Production countries",
    "Kişiler": "People",
    "Yönetmen": "Director",
    "Senarist": "Writer",
    "Oyuncu": "Actor",
    "Yapım": "Production",
    "Yapım şirketi": "Production company",
    "Anahtar kelimeler": "Keywords",
    "Büyük ödüller (kazanılan)": "Major awards (won)",
    "Büyük ödüller (aday gösterilen)": "Major awards (nominated)",
    "Yaş sınırı": "Age rating",
    "İzleme kaynağı (sabit platformlar)": "Streaming service (catalog)",
    "İzleme kaynağı (serbest değer; virgül veya satırla ayırın)": "Streaming service (custom; separate with commas or new lines)",
    "Gelişmiş Filtreler": "Advanced Filters",
    "Hikâyenin geçtiği yerler": "Story locations",
    "Çakışan yerleri dahil et": "Include conflicting locations",
    "Filmin çekildiği yerler": "Filming locations",
    "Hikâyenin geçtiği dönem": "Story period",
    "Hikâyenin coğrafyası": "Story geography",
    "Hikâyenin geçtiği mevsim": "Story season",
    "Hikayedeki karakter niteliği": "Character traits",
    "Filmin en boy oranı": "Aspect ratio",
    "Hikâye anlatım tarzı (yapı)": "Narrative structure",
    "Anlatım temposu": "Narrative pace",
    "Yapım kategorisi": "Production category",
    "Sinemasal yaklaşım": "Cinematic approach",
    "Teknik stil (kamera kullanımı)": "Technical style (camera work)",
    "Filmde ses ve müzik kullanımı": "Sound and music",
    "Hikâyenin gerçekliği": "Story realism",
    "Filmin diğer filmlerle ilgisi": "Connections to other films",
    "Bilinmeyen verileri de dahil et": "Include unknown data",
    "Kapalıyken: filtre alanı bilinmiyorsa film listeden çıkarılır. Açıkken: bilinmeyen veri işaretlenir ama film listede kalır.": "When off: films with unknown filter data are excluded. When on: unknown data is flagged, but the film remains in the results.",
    "Filmin rengi ve görsel stili": "Color and visual style",
    "Renk filtresi": "Color style",
    "Oransal Seçimler": "Ratio Filters",
    "Işık Seçimi": "Lighting",
    "en az %50 gündüz, en çok %50 gece": "At least 50% day, at most 50% night",
    "Mekân Yeri Seçimi": "Location setting",
    "en az %50 dış mekân, en çok %50 iç mekân": "At least 50% exterior, at most 50% interior",
    "Konuşma Yoğunluğu": "Dialogue density",
    "en az %50 yoğun konuşma, en çok %50 sessiz": "At least 50% dialogue-heavy, at most 50% quiet",
    "Mekân sayısı": "Number of locations",
    "En az mekân sayısı": "Minimum locations",
    "En çok mekân sayısı": "Maximum locations",
    "Hikâyedeki karakter sayısı": "Number of characters",
    "Ana karakter (en az)": "Main characters (min)",
    "Ana karakter (en çok)": "Main characters (max)",
    "Yan karakter (en az)": "Supporting characters (min)",
    "Yan karakter (en çok)": "Supporting characters (max)",
    "Figüran (en az)": "Extras (min)",
    "Figüran (en çok)": "Extras (max)",
    "Aile Rehberi": "Family Guide",
    "Hariç tutulacak filmler": "Movies to exclude",
    "(İzlenmişler)": "(Watched)",
    "(İzlenecekler)": "(Want to watch)",
    "(İzlenmeyecekler)": "(Won't watch)",
    "✕ Tümünü iptal et": "✕ Clear all",
    "CSV yüklenmedi.": "No CSV files loaded.",
    "İzlenmişleri hariç tut": "Exclude watched",
    "İzlenecekleri hariç tut": "Exclude want-to-watch",
    "İzlenmeyecekleri hariç tut": "Exclude won't-watch",
    "Arama": "Search",
    "Yapay zekaya özel talimat": "Custom AI instruction",
    "Tüm filtreleri temizle": "Clear all filters",
    "Arama modu": "Search mode",
    "Yapay zekalar": "AI models",
    "Arama servisleri": "Search services",
    "Önce önbelleği tara": "Check cache first",
    "Sayfa": "Page",
    "boyutu": "size",
    "Mod seçimi yükleniyor...": "Loading mode settings...",
    "Dil": "Language",
    "Tasarım": "Theme",
    "Film adı girin": "Enter a movie title",
    "Ara veya değer gir...": "Search or enter a value...",
    "Alt tür ara veya yaz...": "Search or enter a subgenre...",
    "Klişe / motif ara veya yaz...": "Search for a trope / motif...",
    "Temayı": "Theme",
    "Modern": "Modern",
    "Antik Roma": "Ancient Rome",
    "Osmanlı": "Ottoman",
    "Selçuklu": "Seljuk",
    "Endülüs": "Andalusia",
    "Bizans": "Byzantine",
    "Antik Mısır": "Ancient Egypt",
    "Pers / Safevi": "Persian / Safavid",
    "Antik Yunan": "Ancient Greece",
    "Yükleniyor...": "Loading...",
    "Sonuç bulunamadı.": "No results found.",
    "Kapat": "Close",
    "Daha fazla": "More",
    "Daha az": "Less",
    "Aramayı sürdür": "Continue search",
    "İşleniyor...": "Processing...",
    "Kaydedilemedi": "Could not save",
    "Kaldır": "Remove",
    "Henüz yorum yok.": "No comments yet.",
    "Giriş gerekli": "Sign in required",
    "Geçersiz JSON": "Invalid JSON",
    "IMDb veya TMDB ID gerekli.": "IMDb or TMDB ID is required.",
    "Film adı, filtre veya yapay zekaya özel talimat girin.": "Enter a movie title, filters, or a custom AI instruction.",
    "Önce üst menüden bir medeniyet teması seçin.": "Choose a civilization theme from the menu first."
  },
  "ar": {
    "Film Keşif Motoru için JavaScript gereklidir.": "يلزم تفعيل JavaScript لاستخدام disfilm.",
    "Ara": "بحث",
    "Temel Filtreler": "الفلاتر الأساسية",
    "IMDb puanı (en az)": "تقييم IMDb (الحد الأدنى)",
    "IMDb puanı (en çok)": "تقييم IMDb (الحد الأقصى)",
    "IMDb en az oy sayısı": "الحد الأدنى لأصوات IMDb",
    "TMDB en az oy sayısı": "الحد الأدنى لأصوات TMDB",
    "TMDB puanı (en az)": "تقييم TMDB (الحد الأدنى)",
    "TMDB puanı (en çok)": "تقييم TMDB (الحد الأقصى)",
    "Film yılı (en erken)": "سنة الإصدار (من)",
    "Film yılı (en geç)": "سنة الإصدار (إلى)",
    "Film süresi (en düşük dk)": "مدة الفيلم (الحد الأدنى بالدقائق)",
    "Film süresi (en yüksek dk)": "مدة الفيلم (الحد الأقصى بالدقائق)",
    "Metascore (en az)": "Metascore (الحد الأدنى)",
    "Metascore (en çok)": "Metascore (الحد الأقصى)",
    "Hasılat (USD, en az)": "الإيرادات (دولار، الحد الأدنى)",
    "Hasılat (USD, en çok)": "الإيرادات (دولار، الحد الأقصى)",
    "Bütçe (USD, en az)": "الميزانية (دولار، الحد الأدنى)",
    "Bütçe (USD, en çok)": "الميزانية (دولار، الحد الأقصى)",
    "Film türü": "النوع",
    "Tümünü seç": "تحديد الكل",
    "Çakışan filmleri dahil et": "تضمين الأفلام المتعارضة",
    "Alt türler": "الأنواع الفرعية",
    "Klişeler / anlatı motifleri": "الأنماط السردية",
    "Temalar": "الموضوعات",
    "Film dili (özgün dil)": "اللغة الأصلية",
    "Yapım ülkeleri": "بلدان الإنتاج",
    "Kişiler": "الأشخاص",
    "Yönetmen": "المخرج",
    "Senarist": "كاتب السيناريو",
    "Oyuncu": "الممثل",
    "Yapım": "الإنتاج",
    "Yapım şirketi": "شركة الإنتاج",
    "Anahtar kelimeler": "الكلمات المفتاحية",
    "Büyük ödüller (kazanılan)": "الجوائز الكبرى (الفوز)",
    "Büyük ödüller (aday gösterilen)": "الجوائز الكبرى (الترشيحات)",
    "Yaş sınırı": "التصنيف العمري",
    "İzleme kaynağı (sabit platformlar)": "منصة المشاهدة (قائمة المنصات)",
    "İzleme kaynağı (serbest değer; virgül veya satırla ayırın)": "منصة المشاهدة (قيمة مخصصة؛ افصل بفواصل أو أسطر)",
    "Gelişmiş Filtreler": "الفلاتر المتقدمة",
    "Hikâyenin geçtiği yerler": "أماكن أحداث القصة",
    "Çakışan yerleri dahil et": "تضمين المواقع المتعارضة",
    "Filmin çekildiği yerler": "أماكن التصوير",
    "Hikâyenin geçtiği dönem": "الفترة الزمنية للقصة",
    "Hikâyenin coğrafyası": "جغرافيا القصة",
    "Hikâyenin geçtiği mevsim": "فصل أحداث القصة",
    "Hikayedeki karakter niteliği": "سمات الشخصيات",
    "Filmin en boy oranı": "نسبة أبعاد الفيلم",
    "Hikâye anlatım tarzı (yapı)": "بنية السرد",
    "Anlatım temposu": "إيقاع السرد",
    "Yapım kategorisi": "فئة الإنتاج",
    "Sinemasal yaklaşım": "النهج السينمائي",
    "Teknik stil (kamera kullanımı)": "الأسلوب التقني (حركة الكاميرا)",
    "Filmde ses ve müzik kullanımı": "الصوت والموسيقى في الفيلم",
    "Hikâyenin gerçekliği": "واقعية القصة",
    "Filmin diğer filmlerle ilgisi": "ارتباط الفيلم بأفلام أخرى",
    "Bilinmeyen verileri de dahil et": "تضمين البيانات غير المعروفة",
    "Kapalıyken: filtre alanı bilinmiyorsa film listeden çıkarılır. Açıkken: bilinmeyen veri işaretlenir ama film listede kalır.": "عند الإيقاف: تُستبعد الأفلام ذات بيانات الفلتر غير المعروفة. عند التفعيل: تُعلَّم البيانات غير المعروفة ويبقى الفيلم ضمن النتائج.",
    "Filmin rengi ve görsel stili": "الألوان والأسلوب البصري للفيلم",
    "Renk filtresi": "نمط الألوان",
    "Oransal Seçimler": "فلاتر النسب",
    "Işık Seçimi": "الإضاءة",
    "en az %50 gündüz, en çok %50 gece": "نهار بنسبة 50٪ على الأقل، وليل بنسبة 50٪ كحد أقصى",
    "Mekân Yeri Seçimi": "نوع المكان",
    "en az %50 dış mekân, en çok %50 iç mekân": "أماكن خارجية بنسبة 50٪ على الأقل، وداخلية بنسبة 50٪ كحد أقصى",
    "Konuşma Yoğunluğu": "كثافة الحوار",
    "en az %50 yoğun konuşma, en çok %50 sessiz": "حوار مكثف بنسبة 50٪ على الأقل، ومشاهد هادئة بنسبة 50٪ كحد أقصى",
    "Mekân sayısı": "عدد المواقع",
    "En az mekân sayısı": "الحد الأدنى للمواقع",
    "En çok mekân sayısı": "الحد الأقصى للمواقع",
    "Hikâyedeki karakter sayısı": "عدد الشخصيات",
    "Ana karakter (en az)": "الشخصيات الرئيسية (الحد الأدنى)",
    "Ana karakter (en çok)": "الشخصيات الرئيسية (الحد الأقصى)",
    "Yan karakter (en az)": "الشخصيات الثانوية (الحد الأدنى)",
    "Yan karakter (en çok)": "الشخصيات الثانوية (الحد الأقصى)",
    "Figüran (en az)": "الكومبارس (الحد الأدنى)",
    "Figüran (en çok)": "الكومبارس (الحد الأقصى)",
    "Aile Rehberi": "دليل العائلة",
    "Hariç tutulacak filmler": "الأفلام المستثناة",
    "(İzlenmişler)": "(تمت مشاهدتها)",
    "(İzlenecekler)": "(أرغب بمشاهدتها)",
    "(İzlenmeyecekler)": "(لن أشاهدها)",
    "✕ Tümünü iptal et": "✕ مسح الكل",
    "CSV yüklenmedi.": "لم يتم تحميل ملفات CSV.",
    "İzlenmişleri hariç tut": "استبعاد الأفلام التي تمت مشاهدتها",
    "İzlenecekleri hariç tut": "استبعاد قائمة أرغب بمشاهدتها",
    "İzlenmeyecekleri hariç tut": "استبعاد قائمة لن أشاهدها",
    "Arama": "بحث",
    "Yapay zekaya özel talimat": "تعليمات مخصصة للذكاء الاصطناعي",
    "Tüm filtreleri temizle": "مسح جميع الفلاتر",
    "Arama modu": "وضع البحث",
    "Yapay zekalar": "نماذج الذكاء الاصطناعي",
    "Arama servisleri": "خدمات البحث",
    "Önce önbelleği tara": "فحص الذاكرة المؤقتة أولاً",
    "Sayfa": "الصفحة",
    "boyutu": "الحجم",
    "Mod seçimi yükleniyor...": "جارٍ تحميل إعدادات الوضع...",
    "Dil": "اللغة",
    "Tasarım": "التصميم",
    "Film adı girin": "أدخل اسم الفيلم",
    "Ara veya değer gir...": "ابحث أو أدخل قيمة...",
    "Alt tür ara veya yaz...": "ابحث عن نوع فرعي أو اكتبه...",
    "Klişe / motif ara veya yaz...": "ابحث عن نمط سردي أو اكتبه...",
    "Modern": "عصري",
    "Antik Roma": "روما القديمة",
    "Osmanlı": "العثمانيون",
    "Selçuklu": "السلاجقة",
    "Endülüs": "الأندلس",
    "Bizans": "بيزنطة",
    "Antik Mısır": "مصر القديمة",
    "Pers / Safevi": "فارس / الصفويون",
    "Antik Yunan": "اليونان القديمة",
    "Yükleniyor...": "جارٍ التحميل...",
    "Sonuç bulunamadı.": "لم يتم العثور على نتائج.",
    "Kapat": "إغلاق",
    "Daha fazla": "المزيد",
    "Daha az": "أقل",
    "Aramayı sürdür": "متابعة البحث",
    "İşleniyor...": "جارٍ التنفيذ...",
    "Kaydedilemedi": "تعذر الحفظ",
    "Kaldır": "إزالة",
    "Henüz yorum yok.": "لا توجد تعليقات بعد.",
    "Giriş gerekli": "يلزم تسجيل الدخول",
    "Geçersiz JSON": "JSON غير صالح",
    "IMDb veya TMDB ID gerekli.": "يلزم إدخال معرّف IMDb أو TMDB.",
    "Film adı, filtre veya yapay zekaya özel talimat girin.": "أدخل اسم فيلم أو فلاتر أو تعليمات مخصصة للذكاء الاصطناعي.",
    "Önce üst menüden bir medeniyet teması seçin.": "اختر سمة حضارية من القائمة أولاً."
  }
};
  Object.assign(DICT.en, {"Film türü ara": "Search genres", "Seçenekleri aç/kapat": "Open/close options", "Alt tür ara": "Search subgenres", "Klişe ara": "Search tropes", "Tema ara": "Search themes", "Dil ara": "Search languages", "Ülke ara": "Search countries", "Yönetmen ara (en az 1 karakter)...": "Search directors (at least 1 character)...", "Yönetmen ara": "Search directors", "Senarist ara (en az 1 karakter)...": "Search writers (at least 1 character)...", "Senarist ara": "Search writers", "Oyuncu ara (en az 1 karakter)...": "Search actors (at least 1 character)...", "Oyuncu ara": "Search actors", "Şirket ara (en az 1 karakter)...": "Search companies (at least 1 character)...", "Yapım şirketi ara": "Search production companies", "Anahtar kelime ara (en az 1 karakter)...": "Search keywords (at least 1 character)...", "Anahtar kelime ara": "Search keywords", "Ödül ara (kazanılan)...": "Search won awards...", "Kazanılan ödül ara": "Search won awards", "Ödül ara (aday gösterilen)...": "Search nominated awards...", "Aday gösterilen ödül ara": "Search nominated awards", "Yaş sınırı ara veya yaz...": "Search or enter an age rating...", "Yaş sınırı ara": "Search age ratings", "Platform ara...": "Search platforms...", "İzleme platformu ara": "Search streaming platforms", "Örn. MUBI, BluTV, yerel platform adı (en az 2 karakter)": "E.g. MUBI, local platform name (at least 2 characters)", "Yer ara veya yaz...": "Search or enter a location...", "Hikâye yeri ara": "Search story locations", "Çekim yeri ara veya yaz...": "Search or enter a filming location...", "Çekim yeri ara": "Search filming locations", "Dönem ara veya yaz...": "Search or enter a period...", "Dönem ara": "Search periods", "Coğrafya ara veya yaz...": "Search or enter a geography...", "Coğrafya ara": "Search geographies", "Mevsim ara veya yaz...": "Search or enter a season...", "Mevsim ara": "Search seasons", "Niteliği ara veya yaz...": "Search or enter a trait...", "Karakter niteliği ara": "Search character traits", "Örn. 2.39:1 veya 1.85:1": "E.g. 2.39:1 or 1.85:1", "En boy oranı ara": "Search aspect ratios", "Tarz ara veya yaz...": "Search or enter a style...", "Anlatım tarzı ara": "Search narrative styles", "Tempo ara veya yaz...": "Search or enter a pace...", "Anlatım temposu ara": "Search narrative pace", "Kategori ara veya yaz...": "Search or enter a category...", "Yapım kategorisi ara": "Search production categories", "Akım ara veya yaz...": "Search or enter an approach...", "Sinemasal yaklaşım ara": "Search cinematic approaches", "Kamera tekniği ara veya yaz...": "Search or enter a camera technique...", "Teknik stil ara": "Search technical styles", "Ses/müzik ara veya yaz...": "Search or enter sound/music...", "Ses özelliği ara": "Search sound features", "Gerçeklik ara veya yaz...": "Search or enter realism...", "Gerçeklik ara": "Search realism", "Boyut ara veya yaz...": "Search or enter a dimension...", "Hikâye boyutu ara": "Search story dimensions", "Renk stili ara veya yaz...": "Search or enter a color style...", "Renk stili ara": "Search color styles", "Gündüz oranı": "Daytime ratio", "Dış mekân oranı": "Exterior ratio", "Diyalog yoğunluğu": "Dialogue density", "Yapay zekanın film değerlendirmesinde dikkate almasını istediğiniz özel talimatı yazın (en fazla 300 karakter).": "Enter any special instructions for the AI film assessment (max. 300 characters).", "Sayfa boyutu": "Page size", "Renk filtresi ara": "Search color filters"});
  Object.assign(DICT.ar, {"Film türü ara": "ابحث عن الأنواع", "Seçenekleri aç/kapat": "فتح/إغلاق الخيارات", "Alt tür ara": "ابحث عن الأنواع الفرعية", "Klişe ara": "ابحث عن الأنماط السردية", "Tema ara": "ابحث عن الموضوعات", "Dil ara": "ابحث عن اللغات", "Ülke ara": "ابحث عن البلدان", "Yönetmen ara (en az 1 karakter)...": "ابحث عن المخرجين (حرف واحد على الأقل)...", "Yönetmen ara": "ابحث عن المخرجين", "Senarist ara (en az 1 karakter)...": "ابحث عن كتّاب السيناريو (حرف واحد على الأقل)...", "Senarist ara": "ابحث عن كتّاب السيناريو", "Oyuncu ara (en az 1 karakter)...": "ابحث عن الممثلين (حرف واحد على الأقل)...", "Oyuncu ara": "ابحث عن الممثلين", "Şirket ara (en az 1 karakter)...": "ابحث عن الشركات (حرف واحد على الأقل)...", "Yapım şirketi ara": "ابحث عن شركات الإنتاج", "Anahtar kelime ara (en az 1 karakter)...": "ابحث عن الكلمات المفتاحية (حرف واحد على الأقل)...", "Anahtar kelime ara": "ابحث عن الكلمات المفتاحية", "Ödül ara (kazanılan)...": "ابحث عن الجوائز التي تم الفوز بها...", "Kazanılan ödül ara": "ابحث عن الجوائز التي تم الفوز بها", "Ödül ara (aday gösterilen)...": "ابحث عن الجوائز المرشّح لها...", "Aday gösterilen ödül ara": "ابحث عن الجوائز المرشّح لها", "Yaş sınırı ara veya yaz...": "ابحث عن تصنيف عمري أو أدخله...", "Yaş sınırı ara": "ابحث عن التصنيفات العمرية", "Platform ara...": "ابحث عن المنصات...", "İzleme platformu ara": "ابحث عن منصات المشاهدة", "Örn. MUBI, BluTV, yerel platform adı (en az 2 karakter)": "مثال: MUBI أو اسم منصة محلية (حرفان على الأقل)", "Yer ara veya yaz...": "ابحث عن موقع أو أدخله...", "Hikâye yeri ara": "ابحث عن مواقع أحداث القصة", "Çekim yeri ara veya yaz...": "ابحث عن موقع تصوير أو أدخله...", "Çekim yeri ara": "ابحث عن مواقع التصوير", "Dönem ara veya yaz...": "ابحث عن فترة زمنية أو أدخلها...", "Dönem ara": "ابحث عن الفترات الزمنية", "Coğrafya ara veya yaz...": "ابحث عن منطقة جغرافية أو أدخلها...", "Coğrafya ara": "ابحث عن المناطق الجغرافية", "Mevsim ara veya yaz...": "ابحث عن فصل أو أدخله...", "Mevsim ara": "ابحث عن الفصول", "Niteliği ara veya yaz...": "ابحث عن سمة أو أدخلها...", "Karakter niteliği ara": "ابحث عن سمات الشخصيات", "Örn. 2.39:1 veya 1.85:1": "مثال: 2.39:1 أو 1.85:1", "En boy oranı ara": "ابحث عن نسب الأبعاد", "Tarz ara veya yaz...": "ابحث عن أسلوب أو أدخله...", "Anlatım tarzı ara": "ابحث عن الأساليب السردية", "Tempo ara veya yaz...": "ابحث عن إيقاع أو أدخله...", "Anlatım temposu ara": "ابحث عن إيقاع السرد", "Kategori ara veya yaz...": "ابحث عن فئة أو أدخلها...", "Yapım kategorisi ara": "ابحث عن فئات الإنتاج", "Akım ara veya yaz...": "ابحث عن نهج أو أدخله...", "Sinemasal yaklaşım ara": "ابحث عن المناهج السينمائية", "Kamera tekniği ara veya yaz...": "ابحث عن تقنية تصوير أو أدخلها...", "Teknik stil ara": "ابحث عن الأساليب التقنية", "Ses/müzik ara veya yaz...": "ابحث عن الصوت أو الموسيقى...", "Ses özelliği ara": "ابحث عن خصائص الصوت", "Gerçeklik ara veya yaz...": "ابحث عن مستوى الواقعية أو أدخله...", "Gerçeklik ara": "ابحث عن الواقعية", "Boyut ara veya yaz...": "ابحث عن بُعد أو أدخله...", "Hikâye boyutu ara": "ابحث عن أبعاد القصة", "Renk stili ara veya yaz...": "ابحث عن نمط ألوان أو أدخله...", "Renk stili ara": "ابحث عن أنماط الألوان", "Gündüz oranı": "نسبة النهار", "Dış mekân oranı": "نسبة المشاهد الخارجية", "Diyalog yoğunluğu": "كثافة الحوار", "Yapay zekanın film değerlendirmesinde dikkate almasını istediğiniz özel talimatı yazın (en fazla 300 karakter).": "أدخل تعليمات خاصة تريد من الذكاء الاصطناعي مراعاتها عند تقييم الفيلم (300 حرف كحد أقصى).", "Sayfa boyutu": "حجم الصفحة", "Renk filtresi ara": "ابحث عن فلاتر الألوان"});
  Object.assign(DICT.en, {"Arama yapmak için giriş yapmalısınız.": "You must sign in to search.", "Bu turda yeni film bulunamadı.": "No new movies were found in this round.", "Bütçe": "Budget", "CSV okunamadı.": "Could not read the CSV file.", "CSV yüklenmedi.": "No CSV loaded.", "CSV önbelleği kontrol ediliyor...": "Checking CSV cache...", "Coğrafya": "Geography", "Diğer filmlerle ilgi": "Connections to other films", "Dönem": "Period", "En-boy oranı": "Aspect ratio", "Film ilişkisi": "Film relationship", "Gerçeklik": "Realism", "Global katalog taranıyor...": "Scanning the global catalog...", "Hasılat": "Revenue", "IMDb puanı": "IMDb rating", "Klişe/motif": "Trope / motif", "Ses ve müzik": "Sound and music", "Ses/müzik": "Sound/music", "Sinemasal yaklaşım": "Cinematic approach", "Stüdyo": "Studio", "Süre (dk)": "Runtime (min)", "TMDB havuz istekleri başarısız oldu.": "TMDB pool requests failed.", "TMDB puanı": "TMDB rating", "Tüm sıralamalar ve genişletilmiş arama denendi. Bu filtrelerle eşleşen yeni film yok.": "All sort orders and expanded search were tried. No new films match these filters.", "Tür": "Genre", "Uyarlama kaynağı": "Adaptation source", "Yapay zekaya özel talimatın uygulanması için 'Yapay zekayı kullan' seçeneğini etkinleştirin.": "Enable 'Use AI' to apply the custom AI instruction.", "Yapım kategorisi": "Production category", "Yaş sınırı": "Age rating", "Yetişkin: var": "Adult: yes", "Yetişkin: yok": "Adult: no", "Yönetmen": "Director", "Yükleniyor...": "Loading...", "Yıl": "Year", "alt sınır yok": "No lower limit", "eşleşme bulunamadı": "No match found", "Çekim yeri": "Filming location", "Çekim yeri sayısı": "Number of filming locations", "Ödül": "Award", "Ödül adaylığı": "Award nomination", "Ülke": "Country", "üst sınır yok": "No upper limit", "İzleme platformu": "Streaming platform", "Şirket": "Company", "İlişkili filmler": "Related films", "Altyazı": "Subtitles", "Anlatım Tarzı (Yapı)": "Narrative structure", "Anlatım Temposu": "Narrative pace", "Arama servisi hata verdi; bağlantıları elle kontrol edin": "The search service returned an error; check the links manually.", "Arama sonuçlarında kayıt bulunamadı": "No records found in search results", "Araştırma kesin sonuca ulaşmadı; bağlantıları elle kontrol edin": "Research was inconclusive; check the links manually.", "Aynı hikâyenin farklı açıdan anlatımı": "The same story told from a different perspective", "Ayrıntı verilmedi": "No details provided", "Bazı alanlar bilinmiyor.": "Some fields are unknown.", "Benzer senaryoyla anlatılan aynı hikâye": "The same story told with a similar screenplay", "Bir dizideki hikâyenin devamı": "Continuation of a story from a TV series", "Bir dizideki hikâyenin öncesi": "Prequel to a story from a TV series", "Bir dizideki karakterlerin farklı hikâyesi": "A different story featuring characters from a TV series", "Devam filmi (önceki filmin doğrudan devamı)": "Sequel (direct continuation of the previous film)", "Diyalog Yoğunluğu": "Dialogue density", "Diğer": "Other", "Diğer izleme kaynakları": "Other streaming sources", "Doğrudan eşleşme bulunamadı": "No direct match found", "Ek detaylar yükleniyor...": "Loading additional details...", "Farklı senaryoyla anlatılan aynı hikâye": "The same story told with a different screenplay", "Film bulunamadı": "Movie not found", "Film kartı açılamadı": "Could not open movie card", "Film verisi bulunamadı, sayfayı yenileyin.": "Movie data not found. Refresh the page.", "Filmde konuşulan diller (spoken)": "Languages spoken in the film", "Filmin diğer filmlerle ilgisi": "Connections to other films", "Gece/Gündüz": "Night/Day", "Görseller": "Images", "Görselleri gizle": "Hide images", "Hikâye Dönemi": "Story period", "Karakter Niteliği": "Character traits", "Klişeler / Anlatı Motifleri": "Tropes / narrative motifs", "Kullanıcı": "User", "Mekân Sayısı": "Number of locations", "Puan dağılımını gör": "View rating distribution", "Semantik filtre hatası: ": "Semantic filter error: ", "Site Puanı": "Site rating", "Sonraki görsel": "Next image", "TMDB Puanı": "TMDB rating", "Tekrar yükle": "Reload", "Türkçe ad + yıl + platform": "Localized title + year + platform", "Türkçe adla Google'da ara": "Search Google with localized title", "Yapım Kategorisi": "Production category", "Yapım Ülkeleri": "Production countries", "Yapım Şirketleri": "Production companies", "Yapımcı": "Producer", "Yaş Sınırı": "Age rating", "Yeniden başlatma": "Reboot", "Yeniden çevrim": "Remake", "Yenileme sonuç döndürmedi.": "Refresh returned no results.", "Özgün Eser": "Original work", "Üye puanı": "Member rating", "İzleme Platformları": "Streaming platforms", "İç/Dış Mekân": "Interior/Exterior", "Çıkış": "Sign out", "Giriş Yap": "Sign in", "Hesap Aç": "Create account", "Şifre": "Password", "Şifremi Unuttum": "Forgot password", "İzlediklerim": "Watched", "İzleyeceklerim": "Want to watch", "İzlemeyeceklerim": "Won't watch", "Yönetim": "Admin", "Kullanıcı adı": "Username", "Şifre (min 6 karakter)": "Password (min. 6 characters)", "Şifre (tekrar)": "Confirm password", "Şifreler eşleşmiyor": "Passwords do not match", "Mevcut şifre": "Current password", "Yeni kullanıcı adı": "New username", "Kullanıcı Adı Değiştir": "Change username", "Şifre Değiştir": "Change password", "İzledim": "Watched", "İzlerim": "Want to watch", "İzlemem": "Won't watch", "Kaldır": "Remove", "İşleniyor...": "Processing...", "CSV boş.": "CSV is empty.", "Tamamlandı": "Completed", "İptal edildi": "Cancelled", "Çalışıyor": "Running", "Özet": "Summary", "Önceki": "Previous", "İptal et": "Cancel", "Seçilmedi": "Not selected", "Kart Oluştur": "Create card", "Kart güncellendi.": "Card updated.", "Kart oluşturuldu.": "Card created.", "Kullanıcı Listeleri": "User lists", "Kullanıcılar": "Users", "Öneriler": "Suggestions", "Veritabanı": "Database", "Toplu Görevler": "Bulk tasks", "Harici Liste Yükleme": "Import external list", "Kartları Sil": "Delete cards", "Kartları Yenile": "Refresh cards", "Listelerden Kaldır": "Remove from lists", "Seçilenleri Sil": "Delete selected", "Seçilenleri Yenile": "Refresh selected", "Eksik Kartları Oluştur": "Create missing cards", "Veri kümesi seçin": "Select a dataset", "Başlık (TR)": "Title (TR)", "Özgün Başlık": "Original title", "Çıkış Tarihi (YYYY-AA-GG)": "Release date (YYYY-MM-DD)", "Alkol kullanımı": "Alcohol use", "Alt türler (çoklu seçim)": "Subgenres (multi-select)", "Ana konu (çok yoğun)": "Main topic (very strong)", "Argo ve küfür kullanımı": "Profanity and offensive language", "Cinsel sahneler ve çıplaklık": "Sexual content and nudity", "Ek açıklama (isteğe bağlı)": "Additional notes (optional)", "Filmin diğer filmlerle ilgisi (çoklu seçim)": "Connections to other films (multi-select)", "Gündüz oranı (%)": "Daytime ratio (%)", "Hiç yok": "None", "Irkçılık, ayrımcılık, dini değerlere hakaret ve nefret suçu": "Racism, discrimination, religious insults and hate crimes", "Kötü gösteriyor": "Portrays negatively", "LGBT+ içeriği": "LGBT+ content", "Meşrulaştırıyor": "Justifies", "Nikahsız ilişkiler": "Unmarried relationships", "Pedofili, ensest ve diğer cinsel sapkınlıklar": "Pedophilia, incest and other sexual abuse", "Tarafsız kalıyor": "Neutral", "Terör": "Terrorism", "Tütün ürünleri kullanımı": "Tobacco use", "Uyuşturucu kullanımı": "Drug use", "Yan konu (yoğun)": "Secondary topic (strong)", "Yasadışı eylemler": "Illegal activities", "Yaşam tarzı propagandası": "Lifestyle propaganda", "Ürpertici veya ürkütücü sahneler": "Disturbing or frightening scenes", "İnsanlığa karşı suçlar": "Crimes against humanity", "İç mekân oranı (%)": "Interior ratio (%)", "Şiddet ve kan": "Violence and blood"});
  Object.assign(DICT.ar, {"Arama yapmak için giriş yapmalısınız.": "يجب تسجيل الدخول لإجراء البحث.", "Bu turda yeni film bulunamadı.": "لم يتم العثور على أفلام جديدة في هذه الجولة.", "Bütçe": "الميزانية", "CSV okunamadı.": "تعذرت قراءة ملف CSV.", "CSV yüklenmedi.": "لم يتم تحميل CSV.", "CSV önbelleği kontrol ediliyor...": "جارٍ التحقق من ذاكرة CSV المؤقتة...", "Coğrafya": "الجغرافيا", "Diğer filmlerle ilgi": "الارتباط بأفلام أخرى", "Dönem": "الفترة الزمنية", "En-boy oranı": "نسبة الأبعاد", "Film ilişkisi": "العلاقة بين الأفلام", "Gerçeklik": "الواقعية", "Global katalog taranıyor...": "جارٍ فحص الفهرس العام...", "Hasılat": "الإيرادات", "IMDb puanı": "تقييم IMDb", "Klişe/motif": "نمط سردي", "Ses ve müzik": "الصوت والموسيقى", "Ses/müzik": "الصوت/الموسيقى", "Sinemasal yaklaşım": "النهج السينمائي", "Stüdyo": "الاستوديو", "Süre (dk)": "المدة (دقيقة)", "TMDB havuz istekleri başarısız oldu.": "فشلت طلبات مجموعة TMDB.", "TMDB puanı": "تقييم TMDB", "Tüm sıralamalar ve genişletilmiş arama denendi. Bu filtrelerle eşleşen yeni film yok.": "تمت تجربة جميع ترتيبات الفرز والبحث الموسّع. لا توجد أفلام جديدة تطابق هذه الفلاتر.", "Tür": "النوع", "Uyarlama kaynağı": "مصدر الاقتباس", "Yapay zekaya özel talimatın uygulanması için 'Yapay zekayı kullan' seçeneğini etkinleştirin.": "فعّل خيار «استخدام الذكاء الاصطناعي» لتطبيق التعليمات المخصصة.", "Yapım kategorisi": "فئة الإنتاج", "Yaş sınırı": "التصنيف العمري", "Yetişkin: var": "محتوى للبالغين: نعم", "Yetişkin: yok": "محتوى للبالغين: لا", "Yönetmen": "المخرج", "Yükleniyor...": "جارٍ التحميل...", "Yıl": "السنة", "alt sınır yok": "لا يوجد حد أدنى", "eşleşme bulunamadı": "لم يتم العثور على تطابق", "Çekim yeri": "موقع التصوير", "Çekim yeri sayısı": "عدد مواقع التصوير", "Ödül": "جائزة", "Ödül adaylığı": "ترشيح لجائزة", "Ülke": "البلد", "üst sınır yok": "لا يوجد حد أقصى", "İzleme platformu": "منصة المشاهدة", "Şirket": "الشركة", "İlişkili filmler": "أفلام ذات صلة", "Altyazı": "الترجمة النصية", "Anlatım Tarzı (Yapı)": "بنية السرد", "Anlatım Temposu": "إيقاع السرد", "Arama servisi hata verdi; bağlantıları elle kontrol edin": "حدث خطأ في خدمة البحث؛ تحقق من الروابط يدوياً.", "Arama sonuçlarında kayıt bulunamadı": "لم يتم العثور على سجلات في نتائج البحث", "Araştırma kesin sonuca ulaşmadı; bağlantıları elle kontrol edin": "لم يصل البحث إلى نتيجة مؤكدة؛ تحقق من الروابط يدوياً.", "Aynı hikâyenin farklı açıdan anlatımı": "القصة نفسها من منظور مختلف", "Ayrıntı verilmedi": "لم يتم تقديم تفاصيل", "Bazı alanlar bilinmiyor.": "بعض الحقول غير معروفة.", "Benzer senaryoyla anlatılan aynı hikâye": "القصة نفسها بسيناريو مشابه", "Bir dizideki hikâyenin devamı": "استكمال قصة من مسلسل تلفزيوني", "Bir dizideki hikâyenin öncesi": "قصة سابقة لأحداث مسلسل تلفزيوني", "Bir dizideki karakterlerin farklı hikâyesi": "قصة مختلفة لشخصيات من مسلسل تلفزيوني", "Devam filmi (önceki filmin doğrudan devamı)": "جزء لاحق (استكمال مباشر للفيلم السابق)", "Diyalog Yoğunluğu": "كثافة الحوار", "Diğer": "أخرى", "Diğer izleme kaynakları": "مصادر مشاهدة أخرى", "Doğrudan eşleşme bulunamadı": "لم يتم العثور على تطابق مباشر", "Ek detaylar yükleniyor...": "جارٍ تحميل تفاصيل إضافية...", "Farklı senaryoyla anlatılan aynı hikâye": "القصة نفسها بسيناريو مختلف", "Film bulunamadı": "لم يتم العثور على الفيلم", "Film kartı açılamadı": "تعذر فتح بطاقة الفيلم", "Film verisi bulunamadı, sayfayı yenileyin.": "بيانات الفيلم غير موجودة. حدّث الصفحة.", "Filmde konuşulan diller (spoken)": "اللغات المنطوقة في الفيلم", "Filmin diğer filmlerle ilgisi": "ارتباط الفيلم بأفلام أخرى", "Gece/Gündüz": "ليل/نهار", "Görseller": "الصور", "Görselleri gizle": "إخفاء الصور", "Hikâye Dönemi": "الفترة الزمنية للقصة", "Karakter Niteliği": "سمات الشخصيات", "Klişeler / Anlatı Motifleri": "الأنماط السردية", "Kullanıcı": "المستخدم", "Mekân Sayısı": "عدد المواقع", "Puan dağılımını gör": "عرض توزيع التقييمات", "Semantik filtre hatası: ": "خطأ في الفلتر الدلالي: ", "Site Puanı": "تقييم الموقع", "Sonraki görsel": "الصورة التالية", "TMDB Puanı": "تقييم TMDB", "Tekrar yükle": "إعادة التحميل", "Türkçe ad + yıl + platform": "الاسم المحلي + السنة + المنصة", "Türkçe adla Google'da ara": "ابحث في Google بالاسم المحلي", "Yapım Kategorisi": "فئة الإنتاج", "Yapım Ülkeleri": "بلدان الإنتاج", "Yapım Şirketleri": "شركات الإنتاج", "Yapımcı": "المنتج", "Yaş Sınırı": "التصنيف العمري", "Yeniden başlatma": "إعادة تشغيل", "Yeniden çevrim": "إعادة إنتاج", "Yenileme sonuç döndürmedi.": "لم تُرجع عملية التحديث أي نتائج.", "Özgün Eser": "العمل الأصلي", "Üye puanı": "تقييم العضو", "İzleme Platformları": "منصات المشاهدة", "İç/Dış Mekân": "داخلي/خارجي", "Çıkış": "تسجيل الخروج", "Giriş Yap": "تسجيل الدخول", "Hesap Aç": "إنشاء حساب", "Şifre": "كلمة المرور", "Şifremi Unuttum": "نسيت كلمة المرور", "İzlediklerim": "شاهدتها", "İzleyeceklerim": "أرغب بمشاهدتها", "İzlemeyeceklerim": "لن أشاهدها", "Yönetim": "الإدارة", "Kullanıcı adı": "اسم المستخدم", "Şifre (min 6 karakter)": "كلمة المرور (6 أحرف على الأقل)", "Şifre (tekrar)": "تأكيد كلمة المرور", "Şifreler eşleşmiyor": "كلمتا المرور غير متطابقتين", "Mevcut şifre": "كلمة المرور الحالية", "Yeni kullanıcı adı": "اسم المستخدم الجديد", "Kullanıcı Adı Değiştir": "تغيير اسم المستخدم", "Şifre Değiştir": "تغيير كلمة المرور", "İzledim": "شاهدت", "İzlerim": "أرغب بالمشاهدة", "İzlemem": "لن أشاهد", "Kaldır": "إزالة", "İşleniyor...": "جارٍ التنفيذ...", "CSV boş.": "ملف CSV فارغ.", "Tamamlandı": "اكتمل", "İptal edildi": "تم الإلغاء", "Çalışıyor": "قيد التشغيل", "Özet": "ملخص", "Önceki": "السابق", "İptal et": "إلغاء", "Seçilmedi": "غير محدد", "Kart Oluştur": "إنشاء بطاقة", "Kart güncellendi.": "تم تحديث البطاقة.", "Kart oluşturuldu.": "تم إنشاء البطاقة.", "Kullanıcı Listeleri": "قوائم المستخدمين", "Kullanıcılar": "المستخدمون", "Öneriler": "الاقتراحات", "Veritabanı": "قاعدة البيانات", "Toplu Görevler": "المهام المجمعة", "Harici Liste Yükleme": "استيراد قائمة خارجية", "Kartları Sil": "حذف البطاقات", "Kartları Yenile": "تحديث البطاقات", "Listelerden Kaldır": "إزالة من القوائم", "Seçilenleri Sil": "حذف المحدد", "Seçilenleri Yenile": "تحديث المحدد", "Eksik Kartları Oluştur": "إنشاء البطاقات الناقصة", "Veri kümesi seçin": "اختر مجموعة بيانات", "Başlık (TR)": "العنوان (تركي)", "Özgün Başlık": "العنوان الأصلي", "Çıkış Tarihi (YYYY-AA-GG)": "تاريخ الإصدار (YYYY-MM-DD)", "Alkol kullanımı": "استخدام الكحول", "Alt türler (çoklu seçim)": "الأنواع الفرعية (اختيار متعدد)", "Ana konu (çok yoğun)": "الموضوع الرئيسي (مكثف جداً)", "Argo ve küfür kullanımı": "الألفاظ النابية والشتائم", "Cinsel sahneler ve çıplaklık": "المشاهد الجنسية والعري", "Ek açıklama (isteğe bağlı)": "ملاحظات إضافية (اختياري)", "Filmin diğer filmlerle ilgisi (çoklu seçim)": "الارتباط بأفلام أخرى (اختيار متعدد)", "Gündüz oranı (%)": "نسبة النهار (%)", "Hiç yok": "لا يوجد", "Irkçılık, ayrımcılık, dini değerlere hakaret ve nefret suçu": "العنصرية والتمييز والإساءة إلى القيم الدينية وجرائم الكراهية", "Kötü gösteriyor": "يعرض بصورة سلبية", "LGBT+ içeriği": "محتوى LGBT+", "Meşrulaştırıyor": "يبرر", "Nikahsız ilişkiler": "العلاقات خارج الزواج", "Pedofili, ensest ve diğer cinsel sapkınlıklar": "الاعتداء الجنسي على الأطفال وسفاح القربى وغيره من الانتهاكات الجنسية", "Tarafsız kalıyor": "محايد", "Terör": "الإرهاب", "Tütün ürünleri kullanımı": "استخدام منتجات التبغ", "Uyuşturucu kullanımı": "تعاطي المخدرات", "Yan konu (yoğun)": "موضوع ثانوي (مكثف)", "Yasadışı eylemler": "أنشطة غير قانونية", "Yaşam tarzı propagandası": "دعاية نمط الحياة", "Ürpertici veya ürkütücü sahneler": "مشاهد مزعجة أو مخيفة", "İnsanlığa karşı suçlar": "جرائم ضد الإنسانية", "İç mekân oranı (%)": "نسبة المشاهد الداخلية (%)", "Şiddet ve kan": "العنف والدم"});
  Object.assign(DICT.en, {"Dil ara veya yaz...": "Search or enter a language...", "Tema ara veya yaz...": "Search or enter a theme...", "Ülke ara veya yaz...": "Search or enter a country...", "0/300": "0/300"});
  Object.assign(DICT.ar, {"Dil ara veya yaz...": "ابحث عن لغة أو أدخلها...", "Tema ara veya yaz...": "ابحث عن موضوع أو أدخله...", "Ülke ara veya yaz...": "ابحث عن بلد أو أدخله...", "0/300": "0/300"});
  Object.assign(DICT.en, {"En nefret ettiğin film?": "Your most disliked movie?", "En çok film izlediğin gün?": "The day you watch the most movies?", "En çok film izlediğin saat?": "The time you watch the most movies?", "En çok film izlediğin yıl?": "The year you watched the most movies?", "Favori film türün?": "Your favorite movie genre?", "Favori film yapım ülkesi?": "Your favorite film-producing country?", "Favori film şehri?": "Your favorite film city?", "Favori yönetmen?": "Your favorite director?", "Geçerli bir e-posta adresi girin": "Enter a valid email address", "Her güvenlik sorusuna cevap verin": "Answer every security question", "Kullanıcı adı (3-32 karakter)": "Username (3–32 characters)", "Kullanıcı adı veya kayıt numarası": "Username or registration number", "Lütfen güvenlik doğrulamasını tamamlayın": "Please complete the security verification", "Ortalama film puanın?": "Your average movie rating?", "Veritabanı yoğunluğu nedeniyle kayıt geçici olarak alınamıyor. Lütfen biraz sonra tekrar deneyin.": "Registration is temporarily unavailable due to database load. Please try again shortly.", "Yeni şifre (min 6)": "New password (min. 6)", "Üyeliğiniz aktifleşti. E-posta doğrulaması gerekebileceğinden gerçek e-posta adresinizi kullandığınızdan emin olun.": "Your account has been activated. Use a valid email address in case email verification is required.", "İlk izlediğin film?": "The first movie you watched?", "İzlediğin film sayısı?": "How many movies have you watched?", "Şifre (min 6 karakter)": "Password (min. 6 characters)", "Şifreniz güncellendi. Giriş yapabilirsiniz.": "Your password has been updated. You can sign in now.", "Yönetim paneli yüklenemedi; sayfayı yenileyin.": "The admin panel could not be loaded; refresh the page.", "Aramayı sürdür": "Continue search", "Bu film için henüz kart oluşturulmadı.": "No card has been created for this movie yet.", "Aktarım başlatıldı.": "Import started.", "Aktarım tamamlandı.": "Import completed.", "Aktarım zaten tamamlanmış.": "The import has already been completed.", "Kullanıcı Adı Değiştir": "Change username", "Şifre Değiştir": "Change password", "İşlenen:": "Processed:", "Kaydedilen:": "Saved:", "Çakışma:": "Conflicts:", "Atlanan/hatalı:": "Skipped/failed:", "Durum:": "Status:", "Liste sıfırlanamadı.": "The list could not be reset.", "Listeden kaldırılsın mı?": "Remove from the list?", "Oluşturulacak kart yok.": "No cards to create.", "Önceki aktarım bulundu; kaldığı yerden sürdürülüyor.": "A previous import was found; resuming where it left off.", "İptal edildi; kaydedilmiş kayıtlar korundu.": "Cancelled; saved records were preserved.", "Bu liste zaten boş.": "This list is already empty.", "CSV dosyası en fazla 5 MB olabilir.": "CSV files can be up to 5 MB.", "CSV en fazla 5.000 film içerebilir.": "CSV can contain up to 5,000 movies.", "Veri kümesi seçin": "Select a dataset", "Bu panel yalnızca admin içindir.": "This panel is for administrators only.", "Onay bekleyen öneri yok.": "There are no suggestions awaiting approval.", "İşlem tamamlandı": "Operation completed", "Kart güncellendi.": "Card updated.", "Kart oluşturuldu.": "Card created."});
  Object.assign(DICT.ar, {"En nefret ettiğin film?": "ما الفيلم الذي تكرهه أكثر؟", "En çok film izlediğin gün?": "في أي يوم تشاهد أكبر عدد من الأفلام؟", "En çok film izlediğin saat?": "في أي وقت تشاهد أكبر عدد من الأفلام؟", "En çok film izlediğin yıl?": "في أي سنة شاهدت أكبر عدد من الأفلام؟", "Favori film türün?": "ما نوع أفلامك المفضل؟", "Favori film yapım ülkesi?": "ما بلد إنتاج أفلامك المفضل؟", "Favori film şehri?": "ما مدينة الأفلام المفضلة لديك؟", "Favori yönetmen?": "من مخرجك المفضل؟", "Geçerli bir e-posta adresi girin": "أدخل عنوان بريد إلكتروني صالحاً", "Her güvenlik sorusuna cevap verin": "أجب عن جميع أسئلة الأمان", "Kullanıcı adı (3-32 karakter)": "اسم المستخدم (3 إلى 32 حرفاً)", "Kullanıcı adı veya kayıt numarası": "اسم المستخدم أو رقم التسجيل", "Lütfen güvenlik doğrulamasını tamamlayın": "يرجى إكمال التحقق الأمني", "Ortalama film puanın?": "ما متوسط تقييمك للأفلام؟", "Veritabanı yoğunluğu nedeniyle kayıt geçici olarak alınamıyor. Lütfen biraz sonra tekrar deneyin.": "يتعذر التسجيل مؤقتاً بسبب ضغط قاعدة البيانات. حاول مرة أخرى بعد قليل.", "Yeni şifre (min 6)": "كلمة مرور جديدة (6 أحرف على الأقل)", "Üyeliğiniz aktifleşti. E-posta doğrulaması gerekebileceğinden gerçek e-posta adresinizi kullandığınızdan emin olun.": "تم تفعيل عضويتك. استخدم عنوان بريد إلكتروني حقيقياً لاحتمال الحاجة إلى التحقق منه.", "İlk izlediğin film?": "ما أول فيلم شاهدته؟", "İzlediğin film sayısı?": "كم عدد الأفلام التي شاهدتها؟", "Şifre (min 6 karakter)": "كلمة المرور (6 أحرف على الأقل)", "Şifreniz güncellendi. Giriş yapabilirsiniz.": "تم تحديث كلمة المرور. يمكنك تسجيل الدخول الآن.", "Yönetim paneli yüklenemedi; sayfayı yenileyin.": "تعذر تحميل لوحة الإدارة؛ حدّث الصفحة.", "Aramayı sürdür": "متابعة البحث", "Bu film için henüz kart oluşturulmadı.": "لم يتم إنشاء بطاقة لهذا الفيلم بعد.", "Aktarım başlatıldı.": "بدأ الاستيراد.", "Aktarım tamamlandı.": "اكتمل الاستيراد.", "Aktarım zaten tamamlanmış.": "اكتمل الاستيراد بالفعل.", "Kullanıcı Adı Değiştir": "تغيير اسم المستخدم", "Şifre Değiştir": "تغيير كلمة المرور", "İşlenen:": "تمت المعالجة:", "Kaydedilen:": "تم الحفظ:", "Çakışma:": "التعارضات:", "Atlanan/hatalı:": "تم التخطي/الأخطاء:", "Durum:": "الحالة:", "Liste sıfırlanamadı.": "تعذر إعادة ضبط القائمة.", "Listeden kaldırılsın mı?": "هل تريد الإزالة من القائمة؟", "Oluşturulacak kart yok.": "لا توجد بطاقات لإنشائها.", "Önceki aktarım bulundu; kaldığı yerden sürdürülüyor.": "تم العثور على استيراد سابق؛ جارٍ الاستئناف من حيث توقف.", "İptal edildi; kaydedilmiş kayıtlar korundu.": "تم الإلغاء؛ تم الاحتفاظ بالسجلات المحفوظة.", "Bu liste zaten boş.": "هذه القائمة فارغة بالفعل.", "CSV dosyası en fazla 5 MB olabilir.": "يجب ألا يتجاوز حجم ملف CSV خمسة ميغابايت.", "CSV en fazla 5.000 film içerebilir.": "يمكن أن يحتوي CSV على 5000 فيلم كحد أقصى.", "Veri kümesi seçin": "اختر مجموعة بيانات", "Bu panel yalnızca admin içindir.": "هذه اللوحة مخصصة للمسؤولين فقط.", "Onay bekleyen öneri yok.": "لا توجد اقتراحات بانتظار الموافقة.", "İşlem tamamlandı": "اكتملت العملية", "Kart güncellendi.": "تم تحديث البطاقة.", "Kart oluşturuldu.": "تم إنشاء البطاقة."});
  const REPLACEMENT_KEYS = {
    en: Object.keys(DICT.en).filter(key => key.length >= 5).sort((a, b) => b.length - a.length),
    ar: Object.keys(DICT.ar).filter(key => key.length >= 5).sort((a, b) => b.length - a.length)
  };
  const UI_OPTIONS = window.FILM_OPTIONS?.ui || {};
  const LANG_KEY = UI_OPTIONS.languageStorageKey || "disfilm_language";
  const THEME_KEY = UI_OPTIONS.themeStorageKey || "disfilm_theme";
  const LANGUAGES = Array.isArray(UI_OPTIONS.languages) ? UI_OPTIONS.languages : [
    { value: "tr", label: "Türkçe", tmdbLocale: "tr-TR" },
    { value: "en", label: "English", tmdbLocale: "en-US" },
    { value: "ar", label: "العربية", tmdbLocale: "ar-SA" }
  ];
  const THEMES = Array.isArray(UI_OPTIONS.themes) ? UI_OPTIONS.themes : [
    { value: "default", label: "Modern" },
    { value: "theme-roman", label: "Antik Roma" },
    { value: "theme-ottoman", label: "Osmanlı" },
    { value: "theme-seljuk", label: "Selçuklu" },
    { value: "theme-andalus", label: "Endülüs" },
    { value: "theme-byzantine", label: "Bizans" },
    { value: "theme-egypt", label: "Antik Mısır" },
    { value: "theme-persian", label: "Pers / Safevi" },
    { value: "theme-greek", label: "Antik Yunan" }
  ];
  const VALID_LANGS = new Set(LANGUAGES.map(item => item.value));
  const VALID_THEMES = new Set(THEMES.map(item => item.value));
  const originals = new WeakMap();
  const lastApplied = new WeakMap();
  const attrOriginals = new WeakMap();
  const attrLast = new WeakMap();
  let currentLanguage = "tr";
  let currentTheme = "default";
  let userChangedPreferences = false;
  let hasStoredLanguagePreference = false;
  let hasStoredThemePreference = false;
  let observer = null;

  function trMap(lang) { return DICT[lang] || {}; }
  function translated(value, lang) {
    if (lang === "tr") return value;
    const map = trMap(lang);
    if (map[value]) return map[value];
    // Dynamic progress/status sentences may contain interpolated numbers.
    // Replace only known UI phrases; user/movie titles without these phrases remain unchanged.
    let result = value;
    const keys = REPLACEMENT_KEYS[lang] || [];
    for (const key of keys) {
      if (result.includes(key)) result = result.split(key).join(map[key]);
    }
    return result;
  }
  function rememberText(node) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    else if (node.nodeValue !== lastApplied.get(node)) originals.set(node, node.nodeValue);
    return originals.get(node);
  }
  function translateTextNode(node, lang) {
    const source = rememberText(node);
    const trimmed = source.trim();
    if (!trimmed) return;
    const result = translated(trimmed, lang);
    const leading = source.match(/^\s*/)?.[0] || "";
    const trailing = source.match(/\s*$/)?.[0] || "";
    const next = leading + result + trailing;
    if (node.nodeValue !== next) {
      node.nodeValue = next;
      lastApplied.set(node, next);
    }
  }
  const ATTRS = ["placeholder", "aria-label", "title"];
  function translateElement(el, lang) {
    if (!(el instanceof Element)) return;
    let saved = attrOriginals.get(el);
    if (!saved) { saved = {}; attrOriginals.set(el, saved); }
    let last = attrLast.get(el);
    if (!last) { last = {}; attrLast.set(el, last); }
    for (const attr of ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      const value = el.getAttribute(attr);
      if (!(attr in saved) || value !== last[attr]) saved[attr] = value;
      const next = translated(saved[attr], lang);
      if (value !== next) {
        el.setAttribute(attr, next);
        last[attr] = next;
      }
    }
    if (el.tagName === "OPTION") {
      const value = el.textContent;
      if (!saved.option || value !== last.option) saved.option = value;
      const next = translated(saved.option, lang);
      if (value !== next) { el.textContent = next; last.option = next; }
    }
  }
  function translateTree(root, lang) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const parent = node.parentElement;
      if (parent && /^(SCRIPT|STYLE|TEXTAREA|OPTION)$/i.test(parent.tagName)) return;
      translateTextNode(node, lang);
    });
    if (root instanceof Element) translateElement(root, lang);
    root.querySelectorAll?.("*").forEach(el => translateElement(el, lang));
  }
  function populateSelectors() {
    const languageSelect = document.getElementById("disfilm-language");
    const themeSelect = document.getElementById("disfilm-theme");
    if (languageSelect) {
      languageSelect.replaceChildren();
      LANGUAGES.forEach(item => {
        const option = document.createElement("option");
        option.value = item.value;
        option.textContent = item.label;
        languageSelect.appendChild(option);
      });
    }
    if (themeSelect) {
      themeSelect.replaceChildren();
      THEMES.forEach(item => {
        const option = document.createElement("option");
        option.value = item.value;
        option.textContent = item.label;
        themeSelect.appendChild(option);
      });
    }
  }

  function setTheme(theme) {
    currentTheme = VALID_THEMES.has(theme) ? theme : "default";
    const themes = [...VALID_THEMES].filter(x => x !== "default");
    document.body.classList.remove(...themes);
    if (currentTheme !== "default") document.body.classList.add(currentTheme);
    const selector = document.getElementById("disfilm-theme");
    if (selector) selector.value = currentTheme;
    try { localStorage.setItem(THEME_KEY, currentTheme); } catch {}
  }
  function setLanguage(lang) {
    currentLanguage = VALID_LANGS.has(lang) ? lang : "tr";
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    document.body.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    const selector = document.getElementById("disfilm-language");
    if (selector) selector.value = currentLanguage;
    translateTree(document.body, currentLanguage);
    window.DISFILM_LANGUAGE = currentLanguage;
    window.DISFILM_TMDB_LOCALE = LANGUAGES.find(item => item.value === currentLanguage)?.tmdbLocale || "tr-TR";
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = currentLanguage === "ar"
      ? "اكتشف الأفلام باستخدام فلاتر متقدمة والذكاء الاصطناعي."
      : currentLanguage === "en"
        ? "Discover films with advanced filters and AI."
        : "Film keşif motoru — gelişmiş filtrelerle film arayın.";
    window.disfilmTranslate = value => translated(String(value ?? ""), currentLanguage);
  }
  function getApiBase() {
    return window.FILM_OPTIONS?.api?.baseUrl || "";
  }
  async function savePreferences() {
    const base = getApiBase();
    if (!base) return;
    try {
      const response = await fetch(`${base}/user/preferences`, {
        method: "PUT", credentials: "include", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: currentLanguage, theme: currentTheme })
      });
      // 401 is expected for visitors who are not signed in; local preference remains active.
      if (!response.ok && response.status !== 401) console.warn("[disfilm preferences] save failed:", response.status);
    } catch (error) {
      console.warn("[disfilm preferences] save unavailable:", error?.message || error);
    }
  }
  async function loadAccountPreferences() {
    const base = getApiBase();
    if (!base) return;
    try {
      const response = await fetch(`${base}/user/preferences`, { credentials: "include", cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      if (data?.preferences && !userChangedPreferences) {
        if (VALID_LANGS.has(data.preferences.language)) setLanguage(data.preferences.language);
        if (VALID_THEMES.has(data.preferences.theme)) setTheme(data.preferences.theme);
        try {
          localStorage.setItem(LANG_KEY, currentLanguage);
          localStorage.setItem(THEME_KEY, currentTheme);
        } catch {}
      } else {
        // A Vercel/Cloudflare country hint chooses the initial language only
        // when the visitor has not explicitly saved a language.
        if (!userChangedPreferences && !hasStoredLanguagePreference &&
            !String(navigator.language || "").toLowerCase().startsWith("ar") &&
            VALID_LANGS.has(data?.suggestedLanguage)) {
          setLanguage(data.suggestedLanguage);
        }
        // Migrate explicit guest choices to the account on first authenticated visit.
        if (userChangedPreferences || hasStoredLanguagePreference || hasStoredThemePreference) {
          await savePreferences();
        }
      }
    } catch (error) {
      console.warn("[disfilm preferences] account preferences unavailable:", error?.message || error);
    }
  }
  function init() {
    populateSelectors();
    const browserLanguage = String(navigator.language || "tr").toLowerCase();
    let savedLang = browserLanguage.startsWith("ar") ? "ar" :
      (browserLanguage.startsWith("tr") ? "tr" : "en");
    let savedTheme = UI_OPTIONS.defaultTheme || "default";
    try {
      const l = localStorage.getItem(LANG_KEY);
      const t = localStorage.getItem(THEME_KEY);
      if (VALID_LANGS.has(l)) { savedLang = l; hasStoredLanguagePreference = true; }
      if (VALID_THEMES.has(t)) { savedTheme = t; hasStoredThemePreference = true; }
    } catch {}
    setTheme(savedTheme);
    setLanguage(savedLang);

    const langSelect = document.getElementById("disfilm-language");
    const themeSelect = document.getElementById("disfilm-theme");
    langSelect?.addEventListener("change", () => {
      userChangedPreferences = true;
      setLanguage(langSelect.value);
      try { localStorage.setItem(LANG_KEY, currentLanguage); } catch {}
      savePreferences();
    });
    themeSelect?.addEventListener("change", () => {
      userChangedPreferences = true;
      setTheme(themeSelect.value);
      savePreferences();
    });

    if (observer) observer.disconnect();
    observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData") translateTextNode(record.target, currentLanguage);
        else record.addedNodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) translateTextNode(node, currentLanguage);
          else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node, currentLanguage);
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    window.DISFILM_PREFERENCES_READY = loadAccountPreferences();
  }
  init();
})();
