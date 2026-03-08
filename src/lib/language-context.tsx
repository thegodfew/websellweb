"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "th"

interface LanguageContextType {
    language: Language
    setLanguage: (lang: Language) => void
    t: (key: string) => string
}

const translations = {
    en: {
        home: "Home",
        product: "Product",
        about: "About",
        contact: "Contact",
        login: "Login to Google",
        heroTitle: "Sell. Buy. Launch Websites Faster.",
        heroSubtitle: "Ready-to-use websites for developers and businesses.",
        viewProjects: "View Projects",
        liveDemo: "Live Demo",
        aboutTitle: "About us",
        performanceTitle: "Performance",
        allProducts: "All Products",
        webAndMobile: "For web and mobile",
        forWeb: "For web",
        forMobile: "For mobile",
        filters: "Filters",
        newArrival: "New Arrival",
        bestSeller: "Best Seller",
        onDiscount: "On Discount",
        search: "Search",
        cart: "Cart",
        purchaseHistory: "Purchase History",
        settings: "Settings",
        logout: "Log out",
        categories: "Categories",
        profile: "Profile",
        cat_ecommerce: "E-Commerce",
        cat_dashboard: "Admin Template",
        cat_business: "Business",
        cat_landing: "Landing Page",
        cat_portfolio: "Portfolio",
        cat_blog: "Blog & News",
        cat_education: "Education & LMS",
        cat_booking: "Booking System",
        cat_entertainment: "Entertainment",
        cat_tools: "Tools & Utilities",
        cat_other: "Other",

        // Landing Hero
        landingHeroTitle: "Build Faster.\nLaunch Smarter.\nSell with Confidence.",
        landingHeroDesc: "Premium-ready website & mobile app projects designed for real-world use.\nSave development time, reduce costs, and launch your product with confidence.",
        browseProjects: "Browse Projects",
        viewDemo: "View Demo",

        // Features
        aboutPlatform: "About the Platform",
        aboutHeading: "A Marketplace for Ready-to-Use Digital Projects",
        aboutDesc1: "We provide professionally crafted website and mobile application projects that are ready to deploy, customize, and scale. Each project is built with modern frameworks, clean architecture, and real business use cases in mind.",
        aboutDesc2: "Whether you're a startup founder, developer, or agency — we help you move faster from idea to launch.",
        whyChooseUs: "Why Choose Us",
        whyTrustUs: "Why Developers & Businesses Trust Us",
        featProduction: "Production-Ready Projects",
        featProductionDesc: "No prototypes. Every project is structured, tested, and usable in real production environments.",
        featStack: "Modern Technology Stack",
        featStackDesc: "Built with up-to-date frameworks, tools, and best practices like Next.js, React, and Supabase.",
        featDocs: "Clear Documentation",
        featDocsDesc: "Each project includes setup guides, explanations, and usage instructions.",
        featLicense: "Flexible Licensing",
        featLicenseDesc: "Choose personal or commercial licenses based on your needs.",
        featSecure: "Secure & Controlled",
        featSecureDesc: "Protected access after purchase with download tracking and limits.",
        featCustom: "Highly Customizable",
        featCustomDesc: "Clean code structure allowing you to modify and extend functionality easily.",

        // Showcase
        keyBenefits: "Key Benefits",
        whatYouGet: "What You Get",
        ben1: "Save weeks or months of development time",
        ben2: "Reduce development and hiring costs",
        ben3: "Clean, scalable project structure",
        ben4: "Easily customizable codebase",
        ben5: "Ongoing updates and improvements",
        benTagline: "Your focus stays on business, not rebuilding the same system again.",
        useCases: "Use Cases",
        perfectFor: "Perfect For",
        ucStartup: "Startup Founders",
        ucStartupDesc: "Launching MVPs fast",
        ucDev: "Developers",
        ucDevDesc: "Needing solid foundations",
        ucAgency: "Agencies",
        ucAgencyDesc: "Delivering projects faster",
        ucBiz: "Businesses",
        ucBizDesc: "Modernizing internal systems",
        ucFreelance: "Freelancers",
        ucFreelanceDesc: "Scaling workflow",
        ucTagline: "If you need speed without sacrificing quality — this platform is built for you.",
        projectTypes: "Project Types",
        whatWeOffer: "What We Offer",
        ptCorporate: "Corporate Websites",
        ptEcommerce: "E-commerce Systems",
        ptLanding: "Landing Pages",
        ptAdmin: "Admin Dashboards",
        ptMobile: "Mobile Applications",
        ptDesc: "Each project includes previews, screenshots, feature lists, and technical details.",
        exploreProjects: "Explore Projects",

        // CTA
        qualityTitle: "Quality & Standards",
        qualityHeading: "Built with Quality in Mind",
        qualityDesc: "All projects follow structured architecture, reusable components, and maintainable code standards. We prioritize performance, scalability, and long-term usability.",
        startBuilding: "Start Building Today",
        browseCollection: "Browse our collection of ready-made projects and accelerate your next launch.",
        trustReliable: "Reliable Digital Products",
        trustRealUse: "Built for Real Use",
        trustScale: "Designed to Scale",

        // Footer
        blog: "Blog",
        team: "Meet The Team",
        support: "Support",
        shipping: "Shipping",
        return: "Return",
        faq: "FAQ",
        socialMedia: "Social Media",
        copyright: "Copyright @ 2025 WebSellWeb. All Rights Reserved.",
        terms: "Terms of Service",
        privacy: "Privacy Policy",
        aboutPageTitle: "Crafting Excellence \nTogether",
        aboutPageDesc: "At WebSellWeb we believe in the power of collaboration to achieve outstanding results. With a team of skilled professionals and a commitment to quality, we work hand-in-hand with our clients to bring their ideas to life. Together, we create spaces and solutions that stand the test of time.",
        teamImage: "Team Image",
        statProjects: "Complete Projects",
        statMembers: "Team Members",
        statReviews: "Client Reviews",
        statAwards: "Winning Awards",
        missionTitle: "Our Mission",
        missionDesc: "To provide exceptional construction services that exceed client expectations through innovation, quality craftsmanship, and a commitment to sustainability. We aim to build lasting relationships and create spaces that enhance communities.",
        mission1: "Fostering Sustainable Growth and Green Development",
        mission2: "Innovating for a Sustainable Future",
        mission3: "Customer-Centric Approach",
        mission4: "Building Stronger Communities",
        contactTitle: "Get in touch",
        contactDesc: "Have a question or want to work together? Send us a message!",
        contactNamePlaceholder: "Name",
        contactEmailPlaceholder: "Email",
        contactMessagePlaceholder: "Message",
        contactSend: "Send",
    },
    th: {
        home: "หน้าหลัก",
        product: "สินค้า",
        about: "เกี่ยวกับเรา",
        contact: "ติดต่อ",
        login: "เข้าสู่ระบบด้วย Google",
        heroTitle: "ซื้อ ขาย เปิดตัวเว็บไซต์ได้เร็วขึ้น",
        heroSubtitle: "เว็บไซต์พร้อมใช้งานสำหรับนักพัฒนาและธุรกิจ",
        viewProjects: "ดูโปรเจกต์",
        liveDemo: "ตัวอย่างสด",
        aboutTitle: "เกี่ยวกับเรา",

        aboutPageTitle: "สร้างสรรค์ความเป็นเลิศ \nไปด้วยกัน",
        aboutPageDesc: "ที่ WebSellWeb เราเชื่อในพลังของความร่วมมือเพื่อบรรลุผลลัพธ์ที่โดดเด่น ด้วยทีมงานมืออาชีพที่มีทักษะและความมุ่งมั่นในคุณภาพ เราทำงานร่วมกับลูกค้าอย่างใกล้ชิดเพื่อทำให้ไอเดียของพวกเขาเป็นจริง ร่วมกันเราสร้างพื้นที่และโซลูชันที่ยั่งยืนยาวนาน",
        teamImage: "รูปทีมงาน",
        statProjects: "โปรเจกต์ที่เสร็จสมบูรณ์",
        statMembers: "สมาชิกในทีม",
        statReviews: "รีวิวจากลูกค้า",
        statAwards: "รางวัลที่ได้รับ",
        missionTitle: "พันธกิจของเรา",
        missionDesc: "เพื่อให้บริการการก่อสร้างที่ยอดเยี่ยมเกินความคาดหวังของลูกค้าผ่านนวัตกรรม ฝีมือคุณภาพ และความมุ่งมั่นต่อความยั่งยืน เรามุ่งมั่นที่จะสร้างความสัมพันธ์ที่ยาวนานและสร้างพื้นที่ที่ส่งเสริมชุมชน",
        mission1: "ส่งเสริมการเติบโตที่ยั่งยืนและการพัฒนาสีเขียว",
        mission2: "นวัตกรรมเพื่ออนาคตที่ยั่งยืน",
        mission3: "แนวทางที่เน้นลูกค้าเป็นศูนย์กลาง",
        mission4: "สร้างชุมชนที่เข้มแข็งขึ้น",

        contactTitle: "ติดต่อเรา",
        contactDesc: "มีคำถามหรือต้องการร่วมงานกับเรา? ส่งข้อความหาเราได้เลย!",
        contactNamePlaceholder: "ชื่อ",
        contactEmailPlaceholder: "อีเมล",
        contactMessagePlaceholder: "ข้อความ",
        contactSend: "ส่งข้อความ",

        performanceTitle: "ประสิทธิภาพ",
        allProducts: "สินค้าทั้งหมด",
        webAndMobile: "เว็บและมือถือ",
        forWeb: "สำหรับเว็บ",
        forMobile: "สำหรับมือถือ",
        filters: "ตัวกรอง",
        newArrival: "มาใหม่",
        bestSeller: "ขายดี",
        onDiscount: "ลดราคา",
        search: "ค้นหา",
        cart: "ตะกร้า",
        purchaseHistory: "ประวัติการสั่งซื้อ",
        settings: "ตั้งค่า",
        logout: "ออกจากระบบ",
        categories: "หมวดหมู่",
        profile: "โปรไฟล์",
        cat_ecommerce: "อีคอมเมิร์ซ",
        cat_dashboard: "ระบบจัดการ (Admin)",
        cat_business: "ธุรกิจ / องค์กร",
        cat_landing: "หน้า Landing Page",
        cat_portfolio: "โปรไฟล์ / ผลงาน",
        cat_blog: "บล็อก / ข่าวสาร",
        cat_education: "การศึกษา / คอร์สเรียน",
        cat_booking: "ระบบจอง / นัดหมาย",
        cat_entertainment: "บันเทิง / เกม",
        cat_tools: "เครื่องมือ / ยูทิลิตี้",
        cat_other: "อื่นๆ",

        // Landing Hero
        landingHeroTitle: "สร้างเสร็จไว.\nเปิดตัวได้ฉลาดกว่า.\nขายงานได้อย่างมั่นใจ.",
        landingHeroDesc: "โปรเจกต์เว็บไซต์และโมบายแอพพร้อมใช้งานคุณภาพพรีเมียม ออกแบบมาเพื่อการใช้งานจริง\nช่วยประหยัดเวลาพัฒนา ลดต้นทุน และให้คุณเปิดตัวผลิตภัณฑ์ได้อย่างมั่นใจ",
        browseProjects: "ดูโปรเจกต์ทั้งหมด",
        viewDemo: "ชมตัวอย่าง",

        // Features
        aboutPlatform: "เกี่ยวกับแพลตฟอร์ม",
        aboutHeading: "ตลาดรวมโปรเจกต์ดิจิทัลพร้อมใช้งาน",
        aboutDesc1: "เราให้บริการโปรเจกต์เว็บไซต์และแอปพลิเคชันมือถือที่สร้างขึ้นอย่างมืออาชีพ พร้อมสำหรับการติดตั้ง ปรับแต่ง และขยายผล ทุกโปรเจกต์สร้างด้วยเฟรมเวิร์กทันสมัย โครงสร้างที่สะอาด และคำนึงถึงการใช้งานทางธุรกิจจริง",
        aboutDesc2: "ไม่ว่าคุณจะเป็นผู้ก่อตั้งสตาร์ทอัพ นักพัฒนา หรือเอเจนซี่ — เราช่วยให้คุณเปลี่ยนไอเดียให้เป็นจริงได้เร็วขึ้น",
        whyChooseUs: "ทำไมต้องเลือกเรา",
        whyTrustUs: "ทำไมถึงวางใจในเรา",
        featProduction: "โปรเจกต์พร้อมใช้งานจริง",
        featProductionDesc: "ไม่ใช่แค่ตัวต้นแบบ ทุกโปรเจกต์มีโครงสร้างที่ชัดเจน ผ่านการทดสอบ และใช้งานได้ในสภาพแวดล้อมจริง",
        featStack: "เทคโนโลยีทันสมัย",
        featStackDesc: "สร้างด้วยเฟรมเวิร์ก เครื่องมือ และแนวปฏิบัติที่ดีที่สุดในปัจจุบัน เช่น Next.js, React, Supabase",
        featDocs: "เอกสารคู่มือครบถ้วน",
        featDocsDesc: "ทุกโปรเจกต์มาพร้อมคู่มือการติดตั้ง คำอธิบาย และวิธีการใช้งานอย่างละเอียด",
        featLicense: "ลิขสิทธิ์ยืดหยุ่น",
        featLicenseDesc: "เลือกได้ระหว่างลิขสิทธิ์ส่วนบุคคลหรือเชิงพาณิชย์ตามความต้องการของคุณ",
        featSecure: "ปลอดภัยและควบคุมได้",
        featSecureDesc: "การเข้าถึงที่ได้รับการปกป้องหลังการซื้อ พร้อมระบบติดตามจำนวนการดาวน์โหลด",
        featCustom: "ปรับแต่งได้ง่าย",
        featCustomDesc: "โครงสร้างโค้ดที่สะอาด ช่วยให้คุณแก้ไขและเพิ่มฟังก์ชันการทำงานได้ง่าย",

        // Showcase
        keyBenefits: "ข้อดีหลัก",
        whatYouGet: "สิ่งที่คุณจะได้รับ",
        ben1: "ประหยัดเวลาพัฒนาไปเป็นสัปดาห์หรือเดือน",
        ben2: "ลดต้นทุนการพัฒนาและการจ้างงาน",
        ben3: "โครงสร้างโปรเจกต์ที่สะอาดและสเกลได้",
        ben4: "โค้ดเบสที่ปรับแต่งแก้ไขได้ง่าย",
        ben5: "มีการอัปเดตและปรับปรุงอย่างต่อเนื่อง",
        benTagline: "ให้คุณโฟกัสที่ธุรกิจ ไม่ต้องเสียเวลาสร้างระบบเดิมๆ ซ้ำใหม่",
        useCases: "เหมาะสำหรับ",
        perfectFor: "ใครบ้างที่เหมาะกับเรา",
        ucStartup: "ผู้ก่อตั้ง Startup",
        ucStartupDesc: "เปิดตัว MVP ได้อย่างรวดเร็ว",
        ucDev: "นักพัฒนา",
        ucDevDesc: "ต้องการรากฐานโปรเจกต์ที่แข็งแกร่ง",
        ucAgency: "เอเจนซี่",
        ucAgencyDesc: "ส่งมอบงานลูกค้าได้ไวขึ้น",
        ucBiz: "เลิกจ้างธุรกิจ",
        ucBizDesc: "ปรับปรุงระบบภายในองค์กรให้ทันสมัย",
        ucFreelance: "ฟรีแลนซ์",
        ucFreelanceDesc: "รับงานได้มากขึ้น ขยายขีดความสามารถ",
        ucTagline: "หากคุณต้องการความเร็วโดยไม่ลดทอนคุณภาพ — แพลตฟอร์มนี้สร้างมาเพื่อคุณ",
        projectTypes: "ประเภทโปรเจกต์",
        whatWeOffer: "สิ่งที่เรามีให้",
        ptCorporate: "เว็บไซต์บริษัท",
        ptEcommerce: "ระบบร้านค้า (E-commerce)",
        ptLanding: "Landing Pages",
        ptAdmin: "ระบบหลังบ้าน (Admin)",
        ptMobile: "แอปพลิเคชันมือถือ",
        ptDesc: "ทุกโปรเจกต์มาพร้อมตัวอย่าง ภาพหน้าจอ รายการฟีเจอร์ และรายละเอียดทางเทคนิคครบถ้วน",
        exploreProjects: "ดูโปรเจกต์ทั้งหมด",

        // CTA
        qualityTitle: "คุณภาพและมาตรฐาน",
        qualityHeading: "สร้างด้วยคุณภาพที่ใส่ใจ",
        qualityDesc: "ทุกโปรเจกต์ปฏิบัติตามสถาปัตยกรรมที่มีโครงสร้าง คอมโพเนนต์ที่ใช้ซ้ำได้ และมาตรฐานโค้ดที่ดูแลรักษาง่าย เราให้ความสำคัญกับประสิทธิภาพ การขยายตัว และการใช้งานในระยะยาว",
        startBuilding: "เริ่มสร้างเลยวันนี้",
        browseCollection: "เลือกดูคอลเลกชันโปรเจกต์พร้อมใช้งานของเรา และเร่งความเร็วในการเปิดตัวครั้งต่อไปของคุณ",
        trustReliable: "สินค้าดิจิทัลที่เชื่อถือได้",
        trustRealUse: "สร้างเพื่อการใช้งานจริง",
        trustScale: "ออกแบบเพื่อรองรับการขยายตัว",

        // Footer
        blog: "บทความ",
        team: "ทีมงานของเรา",
        support: "ช่วยเหลือ",
        shipping: "การจัดส่ง",
        return: "การคืนสินค้า",
        faq: "คำถามที่พบบ่อย",
        socialMedia: "ติดตามเรา",
        copyright: "สงวนลิขสิทธิ์ 2025 WebSellWeb",
        terms: "เงื่อนไขการให้บริการ",
        privacy: "นโยบายความเป็นส่วนตัว",
    },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>("th")

    useEffect(() => {
        const savedLang = localStorage.getItem("language") as Language
        if (savedLang) {
            setLanguage(savedLang)
        }
    }, [])

    const handleSetLanguage = (lang: Language) => {
        setLanguage(lang)
        localStorage.setItem("language", lang)
    }

    const t = (key: string) => {
        // @ts-expect-error - simple key access
        return translations[language][key] || key
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider")
    }
    return context
}
