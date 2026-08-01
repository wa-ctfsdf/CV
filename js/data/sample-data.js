/**
 * Wadifa Builder - Sample Localized Data Provider
 * Populates realistic, high-quality data for CVs and Cover Letters.
 */

export const SAMPLE_DATA = {
  ar: {
    resume: {
      personal: {
        fullName: 'أحمد بناني',
        title: 'مهندس برمجيات أول / مطور فول ستاك',
        email: 'ahmed.bennani@example.com',
        phone: '+212 6 12 34 56 78',
        location: 'الدار البيضاء، المغرب',
        website: 'https://ahmedbennani.ma',
        summary: 'مهندس برمجيات شغوف بخبرة أكثر من 6 سنوات في تطوير تطبيقات الويب عالية الأداء وقابلة للتوسع. متخصص في هندسة الأنظمة، JavaScript الحديثة، وتصميم واجهات المستخدم السلسة.',
        photo: ''
      },
      experience: [
        {
          id: 'exp-1',
          role: 'قائد فريق المطورين',
          company: 'شركة تكنولوجيا المستقبل',
          location: 'الدار البيضاء',
          startDate: '2022-01',
          endDate: 'الان',
          current: true,
          description: '• قيادة فريق من 8 مهندسين لتطوير منصة دفع إلكتروني معالجة لأكثر من 500,000 معاملة شهرياً.\n• تحسين أداء التطبيق بنسبة 40% وتخفيض زمن استجابة السيرفر.\n• الإشراف على معايير جودة الكود واختبارات الأتمتة.'
        },
        {
          id: 'exp-2',
          role: 'مطور برمجيات أول',
          company: 'حلول الويب المبتكرة',
          location: 'الرباط',
          startDate: '2019-03',
          endDate: '2021-12',
          current: false,
          description: '• بناء واجهات مستخدم متجاوبة باستخدام التقنيات الحديثة.\n• تطوير APIs عالية الأمان وتكامل الخدمات السحابية.'
        }
      ],
      education: [
        {
          id: 'edu-1',
          degree: 'دبلوم مهندس دولة في المعلوماتية',
          school: 'المدرسة الوطنية العليا للمعلوماتية وتحليل الأنظمة (ENSIAS)',
          location: 'الرباط',
          startDate: '2014-09',
          endDate: '2019-06',
          details: 'تخصص هندسة البرمجيات والأنظمة الموزعة - مرتبة الشرف'
        }
      ],
      skills: [
        { name: 'JavaScript ES2023 / TypeScript', level: '95' },
        { name: 'Node.js & Express / Python', level: '90' },
        { name: 'Architecture System & Cloud', level: '85' },
        { name: 'UI/UX & CSS Responsive', level: '90' }
      ],
      languages: [
        { name: 'العربية', level: 'اللغة الأم' },
        { name: 'الفرنسية', level: 'متقن (C1)' },
        { name: 'الإنجليزية', level: 'متقن (C1)' }
      ],
      projects: [
        {
          name: 'منصة وظيفة لتوليد السير الذاتية',
          description: 'تطبيق ويب سريع وآمن لتوليد السير الذاتية ورسائل الدافع المتوافقة مع أنظمة ATS.',
          link: 'https://cv.wadifa.site'
        }
      ]
    },
    coverLetter: {
      standard: {
        senderName: 'أحمد بناني',
        senderTitle: 'مهندس برمجيات أول',
        senderEmail: 'ahmed.bennani@example.com',
        senderPhone: '+212 6 12 34 56 78',
        senderAddress: 'شارع المسيرة الخضراء، الدار البيضاء',
        recipientName: 'السيد مدير الموارد البشرية',
        recipientOrg: 'مجموعة التكنولوجيا الرقمية',
        recipientAddress: 'شارع محمد الخامس، الرباط',
        date: '2026-08-01',
        subject: 'الموضوع: طلب ترشيح لوظيفة قائد فريق تطوير البرمجيات',
        body: 'يشرفني أن أتقدم لسيادتكم بطلب الترشيح هذا لشغل وظيفة قائد فريق تطوير البرمجيات المعلم عنها في مؤسستكم الموقرة.\n\nمن خلال خبرتي الممتدة لأكثر من 6 سنوات في مجال هندسة البرمجيات وإدارة الفرق التقنية، تمكنت من تطوير حلول رقمية مبتكرة ساهمت في رفع كفاءة العمليات وتحسين تجربة المستخدم.\n\nأتطلع برغبة كبيرة للانضمام إلى فريقكم السامي والمساهمة في تحقيق أهدافكم الاستراتيجية.',
        signOff: 'وتفضلوا بقبول فائق عبارات التقدير والاحترام.'
      },
      morocco: {
        senderName: 'أحمد بناني',
        cin: 'AB123456',
        senderEmail: 'ahmed.bennani@example.com',
        senderPhone: '+212 6 12 34 56 78',
        senderAddress: 'حي الرياض، الرباط',
        recipientTitle: 'إلى السيد: مدير المركز الجهوي للاستثمار',
        locationDate: 'الرباط في: 01 أغسطس 2026',
        subject: 'الموضوع: طلب المشاركة في مباراة توظيف مهندس دولة من الدرجة الأولى',
        reference: 'المرجع: إعلان المباراة رقم 04/2026 بتاريخ 15 يوليو 2026',
        body: 'سلام تام بوجود مولانا الإمام المؤيد بالله،\n\nوبعد، يشرفني أن أتقدم إلى سيادتكم المحترمة بطلبي هذا قصد المشاركة في مباراة توظيف مهندس دولة من الدرجة الأولى (تخصص هندسة البرمجيات)، المعلن عنها من طرف مصالحكم الموقرة.\n\nوأحيطكم علماً أنني حاصل على دبلوم مهندس دولة من المدرسة الوطنية العليا للمعلوماتية وتحليل الأنظمة، وأتوقع أن تكون مهاراتي وخبرتي الميدانية قيمة مضافة لمؤسستكم.\n\nتجدون برفقة هذا الطلب كافة الوثائق المكونة لملف الترشيح.',
        attachments: '• نسخة من بطاقة التعريف الوطنية\n• نسخة مطابقة للأصل من دبلوم مهندس دولة\n• السيرة الذاتية (CV)',
        signOff: 'وفي انتظار قبول ترشيحي، تقبلوا فائق عبارات الاحترام والتقدير والسلام.'
      }
    }
  },
  fr: {
    resume: {
      personal: {
        fullName: 'Ahmed Bennani',
        title: 'Ingénieur de État Senior Full Stack',
        email: 'ahmed.bennani@example.com',
        phone: '+212 6 12 34 56 78',
        location: 'Casablanca, Maroc',
        website: 'https://ahmedbennani.ma',
        summary: 'Ingénieur logiciel passionné avec plus de 6 ans d\'expérience dans la conception d\'applications web à haute performance. Spécialisé en architecture logicielle et JavaScript moderne.',
        photo: ''
      },
      experience: [
        {
          id: 'exp-1',
          role: 'Lead Tech Software',
          company: 'Tech Solutions Maroc',
          location: 'Casablanca',
          startDate: '2022-01',
          endDate: 'Présent',
          current: true,
          description: '• Direction d\'une équipe de 8 ingénieurs pour le développement d\'une plateforme SaaS.\n• Amélioration de la vitesse de chargement de 45%.'
        }
      ],
      education: [
        {
          id: 'edu-1',
          degree: 'Diplôme d\'Ingénieur d\'État en Informatique',
          school: 'ENSIAS Rabat',
          location: 'Rabat',
          startDate: '2014-09',
          endDate: '2019-06',
          details: 'Option Génie Logiciel - Mention Très Bien'
        }
      ],
      skills: [
        { name: 'JavaScript / TypeScript', level: '95' },
        { name: 'Node.js & Python', level: '90' },
        { name: 'Architecture Cloud', level: '85' }
      ],
      languages: [
        { name: 'Arabe', level: 'Langue maternelle' },
        { name: 'Français', level: 'Courant (C1)' },
        { name: 'Anglais', level: 'Courant (C1)' }
      ],
      projects: []
    },
    coverLetter: {
      standard: {
        senderName: 'Ahmed Bennani',
        senderTitle: 'Ingénieur Senior',
        senderEmail: 'ahmed.bennani@example.com',
        senderPhone: '+212 6 12 34 56 78',
        senderAddress: 'Casablanca, Maroc',
        recipientName: 'Monsieur le Directeur des Ressources Humaines',
        recipientOrg: 'Groupe Digital',
        recipientAddress: 'Rabat, Maroc',
        date: '2026-08-01',
        subject: 'Objet: Candidature au poste de Lead Développeur',
        body: 'C\'est avec un grand intérêt que je vous adresse ma candidature pour le poste de Lead Développeur au sein de votre entreprise...',
        signOff: 'Veuillez agréer, Madame, Monsieur, l\'expression de mes salutations distinguées.'
      },
      morocco: {
        senderName: 'Ahmed Bennani',
        cin: 'AB123456',
        senderEmail: 'ahmed.bennani@example.com',
        senderPhone: '+212 6 12 34 56 78',
        senderAddress: 'Rabat, Maroc',
        recipientTitle: 'À Monsieur le Directeur Général',
        locationDate: 'Fait à Rabat, le 01 Août 2026',
        subject: 'Objet: Candidature au concours de recrutement d\'Ingénieur d\'État 1er grade',
        reference: 'Réf: Avis de concours N° 04/2026',
        body: 'J\'ai l\'honneur de solliciter votre haute bienveillance pour l\'inscription de ma candidature au concours de recrutement d\'Ingénieur d\'État...',
        attachments: '• Copie de la CIN\n• Copie légalisée du diplôme d\'ingénieur\n• Curriculum Vitae (CV)',
        signOff: 'Dans l\'attente de votre réponse, je vous prie d\'agréer l\'expression de ma haute considération.'
      }
    }
  },
  en: {
    resume: {
      personal: {
        fullName: 'Ahmed Bennani',
        title: 'Senior Full Stack Software Engineer',
        email: 'ahmed.bennani@example.com',
        phone: '+212 6 12 34 56 78',
        location: 'Casablanca, Morocco',
        website: 'https://ahmedbennani.ma',
        summary: 'Passionate Senior Software Engineer with 6+ years of experience building high-performance web applications and scalable distributed systems.',
        photo: ''
      },
      experience: [
        {
          id: 'exp-1',
          role: 'Lead Software Engineer',
          company: 'Future Tech Inc',
          location: 'Casablanca',
          startDate: '2022-01',
          endDate: 'Present',
          current: true,
          description: '• Leading a team of 8 engineers building payment gateway handling 500k monthly transactions.\n• Optimized application rendering speed by 40%.'
        }
      ],
      education: [
        {
          id: 'edu-1',
          degree: 'State Engineering Degree in Computer Science',
          school: 'ENSIAS Graduate School',
          location: 'Rabat',
          startDate: '2014-09',
          endDate: '2019-06',
          details: 'Software Engineering Major - High Honors'
        }
      ],
      skills: [
        { name: 'JavaScript / TypeScript', level: '95' },
        { name: 'Node.js & Python', level: '90' },
        { name: 'System Architecture', level: '85' }
      ],
      languages: [
        { name: 'Arabic', level: 'Native' },
        { name: 'French', level: 'Fluent (C1)' },
        { name: 'English', level: 'Fluent (C1)' }
      ],
      projects: []
    },
    coverLetter: {
      standard: {
        senderName: 'Ahmed Bennani',
        senderTitle: 'Senior Software Engineer',
        senderEmail: 'ahmed.bennani@example.com',
        senderPhone: '+212 6 12 34 56 78',
        senderAddress: 'Casablanca, Morocco',
        recipientName: 'Hiring Manager',
        recipientOrg: 'Digital Global Corp',
        recipientAddress: 'Rabat, Morocco',
        date: '2026-08-01',
        subject: 'Subject: Application for Lead Engineer Position',
        body: 'I am writing to express my strong enthusiasm for the Lead Software Engineer position at your organization...',
        signOff: 'Sincerely,'
      },
      morocco: {
        senderName: 'Ahmed Bennani',
        cin: 'AB123456',
        senderEmail: 'ahmed.bennani@example.com',
        senderPhone: '+212 6 12 34 56 78',
        senderAddress: 'Rabat, Morocco',
        recipientTitle: 'To: The General Director',
        locationDate: 'Rabat, August 1, 2026',
        subject: 'Subject: Public Sector Competition Application - State Engineer 1st Grade',
        reference: 'Ref: Competition Notice No. 04/2026',
        body: 'I have the honor to submit my application for the Public Sector State Engineer position...',
        attachments: '• Copy of National Identity Card (CIN)\n• Certified copy of Engineering Degree\n• Curriculum Vitae (CV)',
        signOff: 'Respectfully yours,'
      }
    }
  }
};
