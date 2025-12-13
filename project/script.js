/* =========================================== */
/* == أكواد JavaScript (JS Logic) == */
/* =========================================== */
        
// Global variables and Data setup
let universityMap = null;

// **هيكل بيانات الجامعات (تم إضافة حقول جديدة)**
const initialUniversitiesData = [
    // 1. جامعة القاهرة - الجيزة
    { id: 1, name: "جامعة القاهرة", type: "حكومية", location: "الجيزة، مصر", features: ["تصنيف عالمي", "تاريخ عريق", "طب وهندسة"], housing: true, establishmentYear: 1908, avgTuition: 8000, isAccredited: true, fullDetails: "تُعد جامعة القاهرة أقدم وأعرق الجامعات المصرية، وتتميز بتقديمها لمجموعة واسعة من التخصصات. لها تصنيف متقدم وتُعرف بقوة البحث العلمي وموقعها المركزي الاستراتيجي.", housingDetails: "تتوفر سكن جامعي للطلاب والطالبات في حرم الجامعة وخارجه، مع مرافق رياضية وخدمات إعاشة متكاملة. يفضل التقديم المبكر لكثرة الطلب.", lat: 30.0270, lng: 31.2091 },
    // 2. الجامعة الأمريكية - القاهرة الجديدة
    { id: 2, name: "الجامعة الأمريكية بالقاهرة (AUC)", type: "خاصة", location: "القاهرة الجديدة، مصر", features: ["نظام تعليم أمريكي", "بنية تحتية حديثة", "إدارة الأعمال"], housing: true, establishmentYear: 1919, avgTuition: 300000, isAccredited: true, fullDetails: "تعتمد الجامعة الأمريكية على النظام التعليمي الأمريكي، وتشتهر ببرامجها في إدارة الأعمال والعلوم السياسية والإعلام. تعطي شهادات معتمدة دولياً وتجذب طلابًا من مختلف الجنسيات.", housingDetails: "مساكن فاخرة داخل الحرم الجامعي، تشمل غرف مفردة ومزدوجة ومناطق ترفيهية مشتركة، وتتميز بإطلالات مميزة.", lat: 29.9871, lng: 31.4394 },
    // 3. جامعة الإسكندرية
    { id: 3, name: "جامعة الإسكندرية", type: "حكومية", location: "الإسكندرية، مصر", features: ["تخصصات علمية فريدة", "موقع ساحلي", "تاريخ بحري"], housing: true, establishmentYear: 1942, avgTuition: 7500, isAccredited: true, fullDetails: "من أكبر وأفضل الجامعات في منطقة الدلتا، تركز على العلوم المتقدمة. تقدم منحًا داخلية وخارجية للطلاب المتميزين وتتميز بموقعها الجذاب قرب شاطئ البحر.", housingDetails: "يتوفر سكن داخلي متكامل للطلاب، مع نادي رياضي ومكتبة مخصصة للمقيمين. السكن يتطلب شروط قبول صارمة.", lat: 31.2001, lng: 29.9187 },
    // 4. جامعة العلمين الدولية
    { id: 4, name: "جامعة العلمين الدولية", type: "أهلية", location: "العلمين الجديدة، مصر", features: ["جامعة ذكية", "برامج دولية مشتركة", "موقع ساحلي"], housing: true, establishmentYear: 2020, avgTuition: 120000, isAccredited: false, fullDetails: "جامعة أهلية جديدة تتبع أحدث المعايير العالمية في التصميم والتعليم. تقدم برامج مشتركة مع جامعات أوروبية وتتمتع بأحدث التقنيات في المدن الذكية.", housingDetails: "سكن طلابي حديث بإطلالات على البحر المتوسط، يوفر بيئة دراسية هادئة ومريحة ويشمل خدمات النقل.", lat: 30.8661, lng: 28.9329 },
    // 5. جامعة مصر للمعلوماتية (EUI)
    { id: 5, name: "جامعة مصر للمعلوماتية (EUI)", type: "أهلية", location: "مدينة المعرفة، مصر", features: ["متخصصة في تكنولوجيا المعلومات", "شراكات مع شركات التكنولوجيا"], housing: false, establishmentYear: 2021, avgTuition: 95000, isAccredited: false, fullDetails: "جامعة متخصصة تركز بشكل كامل على مجالات الاتصالات وتكنولوجيا المعلومات. برامجها مصممة بالتعاون مع الشركات الكبرى وتهدف لتخريج قادة التحول الرقمي.", housingDetails: "لا يوجد سكن داخلي متوفر حاليًا. يمكن للجامعة توجيه الطلاب إلى خيارات السكن الخارجي المتاحة في المنطقة المحيطة.", lat: 30.0131, lng: 31.4646 },
    // 6. جامعة النيل
    { id: 6, name: "جامعة النيل", type: "خاصة", location: "الشيخ زايد، مصر", features: ["ريادة الأعمال", "برامج هندسية متطورة"], housing: false, establishmentYear: 2006, avgTuition: 150000, isAccredited: true, fullDetails: "جامعة خاصة رائدة في مجالات التكنولوجيا وريادة الأعمال. تتميز ببرامجها الهندسية المعتمدة دولياً وباحتكاكها القوي بالصناعة، وتوفر بيئة تعليمية محفزة للابتكار.", housingDetails: "لا يوجد سكن داخلي. المنطقة المحيطة بها العديد من المجمعات السكنية الخاصة التي توفر خيارات للإيجار الطلابي.", lat: 30.0094, lng: 30.9859 },
    // 7. جامعة عين شمس
    { id: 7, name: "جامعة عين شمس", type: "حكومية", location: "القاهرة، مصر", features: ["كليات طب وهندسة مرموقة", "موقع مركزي", "رسوم منخفضة"], housing: true, establishmentYear: 1950, avgTuition: 6000, isAccredited: true, fullDetails: "تعتبر جامعة عين شمس ثاني أقدم جامعة حكومية، وتشتهر بخريجيها البارزين في المجالات الطبية والهندسية. الحرم الجامعي كبير ومقسم على عدة أماكن في قلب القاهرة.", housingDetails: "توفر سكنًا جامعيًا بعدد محدود من الغرف، يتم التقديم له في بداية العام الأكاديمي ويعتمد على الكثافة وتاريخ التقديم. الخدمات الأساسية متوفرة.", lat: 30.0813, lng: 31.2829 },
    // 8. الجامعة البريطانية في مصر (BUE)
    { id: 8, name: "الجامعة البريطانية في مصر (BUE)", type: "خاصة", location: "مدينة الشروق، مصر", features: ["اعتماد بريطاني", "بيئة تعليمية حديثة", "شراكات دولية"], housing: true, establishmentYear: 2005, avgTuition: 180000, isAccredited: true, fullDetails: "جامعة خاصة تعمل بالتعاون مع جامعات بريطانية، مما يتيح للطلاب الحصول على شهادات معتمدة بريطانياً ومصرياً. تركز على جودة التعليم والبحث العلمي التطبيقي.", housingDetails: "توفر وحدات سكنية حديثة ومجهزة بالكامل للطلاب. يتميز السكن بقربه من الكليات وبمستوى عالٍ من الأمان والخدمات الترفيهية.", lat: 30.1264, lng: 31.6429 },
    // 9. أكاديمية الشروق (The Modern Academy)
    { id: 9, name: "أكاديمية الشروق", type: "خاصة", location: "مدينة الشروق، القاهرة", features: ["هندسة متقدمة", "علوم إدارية", "إعلام حديث"], housing: true, establishmentYear: 1995, avgTuition: 55000, isAccredited: true, fullDetails: "تُعرف الأكاديمية الحديثة للهندسة والتكنولوجيا بالشروق ببرامجها المتميزة في الهندسة وعلوم الكمبيوتر والإعلام. تعتبر من المعاهد الخاصة الكبرى المعتمدة ذات تاريخ طويل.", housingDetails: "يتوفر سكن جامعي للطلاب والطالبات مع نظام أمني على مدار الساعة وخدمات كاملة، وتعتبر منشآته حديثة ومريحة.", lat: 30.1400, lng: 31.6600 }
];

// Function to generate mock data to reach 129
const generateMockUniversities = (count) => {
    const mockData = [];
    const types = ["حكومية", "خاصة", "أهلية"];
    const locations = [
        { name: "المنصورة", lat: 31.0409, lng: 31.3787 },
        { name: "أسيوط", lat: 27.1812, lng: 31.1852 },
        { name: "قنا", lat: 26.1557, lng: 32.7238 },
        { name: "الزقازيق", lat: 30.5898, lng: 31.5039 },
        { name: "حلوان", lat: 29.8653, lng: 31.3259 }
    ];

    for (let i = 10; i <= count; i++) { 
        const type = types[i % 3];
        const loc = locations[(i - 10) % locations.length]; 
        
        const lat = loc.lat + (Math.random() - 0.5) * 0.1;
        const lng = loc.lng + (Math.random() - 0.5) * 0.1;
        
        const hasHousing = i % 2 === 0;
        const isAccredited = i % 4 !== 0; 
        const tuitionBase = type === 'حكومية' ? 5000 : (type === 'أهلية' ? 80000 : 130000);
        const avgTuition = tuitionBase + Math.floor(Math.random() * 20000);
        const establishmentYear = 1980 + (i % 40); 
        
        const mockHousingDetails = hasHousing 
            ? `تتوفر خيارات سكن متوسطة التكلفة ومريحة للطلاب المقيمين في مدينة ${loc.name}.`
            : "لا يوجد سكن"; 

        mockData.push({
            id: i,
            name: `جامعة النيل الجديدة - ${loc.name} (${i})`,
            type: type,
            location: `${loc.name}، مصر`,
            features: [`تخصص ${type === 'حكومية' ? 'تاريخي' : 'حديث'}`, `بحث علمي متقدم`, `موقع متميز`],
            housing: hasHousing,
            establishmentYear: establishmentYear, 
            avgTuition: avgTuition, 
            isAccredited: isAccredited, 
            fullDetails: `هذه جامعة تجريبية رقم ${i} تابعة لفئة ${type} وتقع في ${loc.name}. تهدف إلى تعزيز التنمية المحلية وتقديم تعليم عالي الجودة.`,
            housingDetails: mockHousingDetails, 
            lat: lat,
            lng: lng
        });
    }
    return mockData;
};

// Merge data
const totalUniversitiesCount = 129; 
const mockUniversities = generateMockUniversities(totalUniversitiesCount);
const universities = [...initialUniversitiesData, ...mockUniversities];

let currentFilterType = 'All';

// دالة لعرض الأيقونات حسب الحالة
const getHousingIcon = (hasHousing) => hasHousing ? 
    `<span class="text-secondary ml-1">🏠</span> سكن جامعي متوفر` : 
    `<span class="text-red-500 ml-1">🛑</span> لا يوجد سكن داخلي`;

const getAccreditationIcon = (isAccredited) => isAccredited ? 
    `<span class="text-accent ml-1">🏆</span> معتمدة` : 
    `<span class="text-gray-400 ml-1">⏳</span> في طور الاعتماد`;
    
// دالة لإنشاء بطاقة الجامعة (Card)
const createUniversityCard = (university) => {
    const card = document.createElement('div');
    // Add custom class for hover accent color
    card.className = `university-card bg-white rounded-xl shadow-lg hover:shadow-xl p-5 border border-gray-100 card-type-${university.type.split('/')[0]}`; 
    card.setAttribute('onclick', `showDetails(${university.id})`);
    
    // Determine type color for badge
    let typeColor = 'bg-primary/10 text-primary';
    if (university.type.includes('خاصة')) {
        typeColor = 'bg-accent/10 text-accent';
    } else if (university.type.includes('أهلية')) {
        typeColor = 'bg-secondary/10 text-secondary';
    }

    card.innerHTML = `
        <div class="flex justify-between items-start mb-3 pb-3 border-b border-gray-100">
            <h3 class="text-xl font-bold text-gray-900">${university.name}</h3>
            <span class="px-3 py-1 text-xs font-bold rounded-full ${typeColor}">
                ${university.type}
            </span>
        </div>
        
        <p class="text-sm text-gray-500 mb-4 flex items-center">
            <span class="ml-2 text-xl text-red-400">📍</span> ${university.location}
        </p>

        <div class="space-y-2 text-sm text-gray-700">
            <p class="flex items-center text-primary font-medium">
                <span class="ml-2 text-xl text-primary">💡</span>
                ${university.features[0] || 'لا توجد ميزات مذكورة'}
            </p>
            <p class="flex items-center text-gray-600">
                ${getAccreditationIcon(university.isAccredited)}
            </p>
            <p class="flex items-center text-gray-600">
                <span class="text-xl text-indigo-400 ml-1">🗓️</span> تأسست: ${university.establishmentYear}
            </p>
            <p class="flex items-center text-gray-600">
                ${getHousingIcon(university.housing)}
            </p>
        </div>
        
        <div class="mt-5 text-center">
            <button class="w-full bg-secondary text-white py-3 px-4 rounded-xl text-base font-bold hover:bg-secondary/90 transition shadow-md shadow-secondary/30 hover:shadow-lg">
                عرض التفاصيل
            </button>
        </div>
    `;
    return card;
};

// دالة لتصفية وعرض الجامعات
const renderUniversities = (filteredList) => {
    const grid = document.getElementById('universities-grid');
    const resultsCount = document.getElementById('results-count');
    const noResults = document.getElementById('no-results');
    const loadingPlaceholder = document.getElementById('loading-placeholder');
    
    if (!grid || !resultsCount || !noResults) {
        console.error("Critical DOM elements for rendering are missing.");
        return;
    }

    grid.innerHTML = ''; 
    
    if (loadingPlaceholder) {
        loadingPlaceholder.classList.add('hidden'); 
    }
    
    if (filteredList.length === 0) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
    }

    filteredList.forEach(uni => {
        grid.appendChild(createUniversityCard(uni));
    });

    resultsCount.textContent = filteredList.length;
};

// دالة الفلترة الرئيسية
const filterUniversities = () => {
    const searchInput = document.getElementById('search-input');
    const searchText = searchInput ? searchInput.value.toLowerCase().trim() : '';
    
    const filtered = universities.filter(uni => {
        const typeToMatch = currentFilterType.split('/')[0]; 
        const uniTypeBase = uni.type.split('/')[0];
        const typeMatch = currentFilterType === 'All' || uniTypeBase === typeToMatch;
        
        const searchMatch = !searchText || 
                             uni.name.toLowerCase().includes(searchText) || 
                             uni.location.toLowerCase().includes(searchText) ||
                             uni.fullDetails.toLowerCase().includes(searchText) ||
                             uni.features.some(feature => feature.toLowerCase().includes(searchText)); 
                             
        return typeMatch && searchMatch;
    });

    renderUniversities(filtered);
};

// إعداد مستمعي أحداث أزرار الفلترة
document.getElementById('filter-buttons').addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        currentFilterType = e.target.getAttribute('data-type'); 
        
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active-filter'));
        e.target.classList.add('active-filter');
        
        filterUniversities();
    }
});

// دالة لتهيئة وعرض الخريطة
const initMap = (lat, lng, name) => {
    if (universityMap) {
        universityMap.remove();
        universityMap = null;
    }
    
    const mapElement = document.getElementById('university-map');
    if (!mapElement) return;

    // Ensure map container is visible before initializing
    mapElement.style.height = '300px'; 
    
    universityMap = L.map('university-map', {
        attributionControl: false // Hide default attribution
    }).setView([lat, lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '<span class="text-xs text-gray-500">OpenStreetMap &copy; contributors</span>'
    }).addTo(universityMap);

    L.marker([lat, lng]).addTo(universityMap)
        .bindPopup(`<b>${name}</b>`, { closeButton: false })
        .openPopup();
        
    universityMap.invalidateSize();
};

// دالة لعرض بند مقياس جديد بتصميم عصري
const metricItem = (icon, label, value) => {
    // Safely convert value to string to prevent TypeError
    const stringValue = String(value); 

    // Determine color class based on content for visual hierarchy
    let valueClass = 'text-gray-800';
    if (stringValue.includes('معتمدة')) {
        valueClass = 'text-secondary font-bold'; 
    } else if (stringValue.includes('ج.م')) {
        valueClass = 'text-primary font-bold'; 
    } else if (stringValue.includes('في طور الاعتماد')) {
        valueClass = 'text-accent font-bold'; 
    }

    return `
        <div class="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100 transition duration-150 hover:bg-gray-100">
            <span class="flex items-center text-gray-600 text-sm font-medium">
                <span class="text-xl text-primary ml-2">${icon}</span> ${label}
            </span>
            <span class="font-extrabold ${valueClass} text-base">
                ${stringValue}
            </span>
        </div>
    `;
};

// دالة لعرض النافذة المنبثقة بالتفاصيل (Modal)
const showDetails = (id) => {
    const university = universities.find(u => u.id === id);
    if (!university) return;

    const modal = document.getElementById('details-modal');
    const modalContentWrapper = document.getElementById('modal-content-wrapper');
    
    document.getElementById('modal-name').textContent = university.name;
    document.getElementById('modal-type').textContent = `${university.type} | ${university.location}`;
    document.getElementById('modal-details').textContent = university.fullDetails;
    
    // تعبئة المعلومات الأساسية
    const basicInfo = document.getElementById('modal-basic-info');
    basicInfo.innerHTML = `
        <div class="flex items-center p-3 bg-gray-50 rounded-lg">
            <span class="ml-2 text-2xl text-red-500">📍</span>
            <p class="font-semibold">المدينة:</p>
            <span class="mr-auto font-medium">${university.location.split('،')[0]}</span>
        </div>
        <div class="flex items-center p-3 bg-gray-50 rounded-lg">
            <span class="ml-2 text-2xl text-primary">⭐</span>
            <p class="font-semibold">ميزات بارزة:</p>
            <span class="mr-auto font-medium">${university.features[0] || 'غير محدد'}</span>
        </div>
        <div class="flex items-center p-3 bg-gray-50 rounded-lg">
            <span class="ml-2 text-2xl">${university.housing ? '✅' : '❌'}</span>
            <p class="font-semibold">السكن الجامعي:</p>
            <span class="mr-auto font-medium">${university.housing ? 'متوفر' : 'غير متوفر'}</span>
        </div>
    `;
    
    // تعبئة المقاييس الأساسية
    const keyMetrics = document.getElementById('modal-key-metrics');
    keyMetrics.innerHTML = `
        ${metricItem('🗓️', 'سنة التأسيس', university.establishmentYear)}
        ${metricItem('💰', 'متوسط الرسوم السنوية', `${university.avgTuition.toLocaleString('ar-EG')} ج.م`)}
        ${metricItem('📜', 'الاعتماد', university.isAccredited ? 'معتمدة' : 'في طور الاعتماد')}
    `;

    // تعبئة تفاصيل السكن الجامعي
    const housingDetails = document.getElementById('modal-housing-details');
    if (university.housing) {
        housingDetails.innerHTML = `
            <div class="p-4 bg-secondary/5 border-r-4 border-secondary rounded-lg">
                <p class="text-gray-800 font-medium">${university.housingDetails}</p>
            </div>
        `;
    } else {
        housingDetails.innerHTML = `
            <div class="p-4 bg-red-50 border-r-4 border-red-500 rounded-lg">
                <p class="text-red-700 font-bold">لا يتوفر سكن جامعي داخلي حاليًا في هذه الجامعة.</p>
                <p class="text-red-600 mt-2 text-sm">${university.housingDetails === 'لا يوجد سكن' ? 'يرجى البحث عن خيارات سكن خارجية في المنطقة المحيطة.' : university.housingDetails}</p>
            </div>
        `;
    }

    // عرض النافذة المنبثقة وتطبيق انتقال
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modalContentWrapper.classList.remove('modal-transition-leave-active');
    modalContentWrapper.classList.add('modal-transition-enter-active');

    // تهيئة الخريطة
    if (university.lat && university.lng) {
        // تأخير لضمان عرض الخريطة بشكل صحيح داخل النافذة المنبثقة بعد ظهورها
        setTimeout(() => {
            initMap(university.lat, university.lng, university.name);
        }, 100); 
    }
};

// دالة لإغلاق النافذة المنبثقة
const closeModal = () => {
    const modal = document.getElementById('details-modal');
    const modalContentWrapper = document.getElementById('modal-content-wrapper');

    // تطبيق انتقال الإغلاق
    modalContentWrapper.classList.remove('modal-transition-enter-active');
    modalContentWrapper.classList.add('modal-transition-leave-active');

    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        modalContentWrapper.classList.remove('modal-transition-leave-active');
        if (universityMap) {
            universityMap.remove(); // إزالة الخريطة لتجنب الأخطاء عند الفتح التالي
            universityMap = null;
        }
    }, 300); // 300ms يتناسب مع مدة الانتقال في CSS
};

// إعداد مستمع الحدث لزر قائمة الجوال
document.getElementById('menu-toggle').addEventListener('click', () => {
    const nav = document.getElementById('sidebar-nav');
    nav.classList.toggle('hidden');
});

// إغلاق النافذة المنبثقة عند الضغط على مفتاح ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('details-modal').classList.contains('hidden')) {
        closeModal();
    }
});

// التهيئة الأولية عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('total-count').textContent = totalUniversitiesCount;
    filterUniversities(); // عرض جميع الجامعات عند التحميل
});
