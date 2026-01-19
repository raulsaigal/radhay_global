import { image } from "framer-motion/client";
import { Code, Search, Share2, Shield, PenTool, BarChart3, Globe, Zap, Cpu, VectorSquare } from "lucide-react";

export const siteData = {
    services: [
        {
            id: "web-development",
            title: "Website Development",
            shortDesc: "Futuristic, high-performance websites built with Next.js and 3D interactions.",
            icon: Code,
            color: "#00f2ff",
            features: ["3D Interactive Elements", "Next.js App Router", "CMS Integration"],
            details: "We build immersive web experiences that convert. From portfolio sites to complex web apps, our stack ensures speed, SEO, and visual impact.",
            carouselImages: [
                "/services/web-development/web-dev-1.jpg",
                "/services/web-development/web-dev-2.jpg",
                "/services/web-development/web-dev-3.jpg",
                "/services/web-development/web-dev-4.jpg"
            ],
            serviceStats: [
                { label: "Websites Launched", value: "100+" },
                { label: "Avg. Speed Score", value: "99" },
                { label: "Client Retention", value: "95%" },
                { label: "Support", value: "24/7" }
            ],
            technologies: [
                { name: "Next.js", icon: "/brand/nextjs-feature.jpg", description: "Server-side rendering and static site generation for blazing fast performance." },
                { name: "React", icon: "/brand/react-code.jpg", description: "Component-based architecture for interactive and dynamic user interfaces." },
                { name: "TypeScript", icon: "/brand/typescript-code.jpg", description: "Type-safe code ensuring robustness and fewer runtime errors." },
                { name: "Tailwind", icon: "/brand/tailwind-code.png", description: "Utility-first CSS for rapid, custom, and responsive designs." }
            ],
            process: [
                { title: "Discovery & Planning", description: "We analyze your brand, goals, and audience to create a strategic roadmap." },
                { title: "UI/UX Design", description: "Crafting wireframes and high-fidelity 3D prototypes." },
                { title: "Development", description: "Clean, performant code with modern frameworks." },
                { title: "Launch & Support", description: "Deployment, SEO setup, and post-launch monitoring." }
            ]
        },
        {
            id: "seo",
            title: "SEO Optimization",
            shortDesc: "AI-driven SEO strategies to dominate search rankings.",
            icon: Search,
            color: "#ffd700",
            features: ["Technical SEO", "Content Strategy", "AI Keyword Analysis"],
            details: "Rank higher and faster with our data-backed SEO approach. We analyze math-based signals to optimize your digital footprint.",
            carouselImages: [
                "/services/seo/seo-1.jpg",
                "/services/seo/seo-2.jpg",
                "/services/seo/seo-1.jpg",
                "/services/seo/seo-3.jpg",

            ],
            serviceStats: [
                { label: "Rank 1 Keywords", value: "500+" },
                { label: "Traffic Growth", value: "300%" },
                { label: "ROI Uplift", value: "15x" },
                { label: "Support", value: "24/7" }

            ],
            technologies: [
                { name: "Google Analytics", icon: "/brand/google-analytics.jpg", description: "Deep-dive data intelligence to track every user interaction and behavior pattern." },
                { name: "Semrush", icon: "/brand/semrush-diagram.png", description: "Comprehensive market dominance suite for competitor analysis and keyword strategy." },
                { name: "Google Search", icon: "/brand/google-seo.jpg", description: "Direct integration with the world's largest search engine for maximum visibility." },
                { name: "SurferSEO", icon: "/brand/surfer-seo.jpg", description: "AI-powered content optimization to ensure your pages are mathematically perfect for ranking." }
            ],
            process: [
                { title: "Audit", description: "Deep dive into your current site health and competitor analysis." },
                { title: "Strategy", description: "Keyword research and content planning tailored to your niche." },
                { title: "Optimization", description: "On-page, Off-page, and Technical SEO implementation." },
                { title: "Reporting", description: "Transparent monthly reports on rankings and traffic." }
            ]
        },
        {
            id: "social-media",
            title: "Social Media Handling",
            shortDesc: "Viral content strategies and community management.",
            icon: Share2,
            color: "#ff0080",
            features: ["Cross-platform Growth", "Content Creation", " Community Engagement"],
            details: "Turn followers into brand ambassadors. We handle everything from creative assets to daily engagement across all major platforms.",
            carouselImages: [
                "/services/social-media/social-1.jpg",
                "/services/social-media/social-2.jpg",
                "/services/social-media/social-1.jpg",
                "/services/social-media/social-3.jpg",
            ],
            serviceStats: [
                { label: "Followers Gained", value: "1M+" },
                { label: "Engagement Rate", value: "8.5%" },
                { label: "Viral Posts", value: "250+" },
                { label: "Support", value: "24/7" }

            ],
            technologies: [
                { name: "Instagram", icon: "/brand/instagram.jpg", description: "Strategic visual storytelling to captivate audiences and drive massive engagement." },
                { name: "LinkedIn", icon: "/brand/linkedin.png", description: "Professional network dominance for high-value B2B lead generation and authority building." },
                { name: "Canva", icon: "/brand/canva.jpg", description: "High-impact visual design creation for consistent and stunning brand aesthetics." },
                { name: "Meta Ads", icon: "/brand/meta-ads.png", description: "Targeted advertising precision to reach your ideal customer at scale." }
            ],
            process: [
                { title: "Brand Persona", description: "Defining your unique voice and visual style." },
                { title: "Content Calendar", description: "Planning posts, reels, and stories in advance." },
                { title: "Engagement", description: "Active community management and reply strategies." },
                { title: "Analytics", description: "Monitoring reach, impressions, and follower growth." }
            ]
        },
        {
            id: "cyber-security",
            title: "AI Cyber Security",
            shortDesc: "Next-gen protection for your digital assets.",
            icon: Shield,
            color: "#00ff00",
            features: ["Penetration Testing", "Real-time Monitoring", "Threat Analysis"],
            details: "Secure your infrastructure with AI-powered threat detection and military-grade encryption standards.",
            carouselImages: [
                "/services/cyber-security/security-1.jpg",
                "/services/cyber-security/security-3.jpg",
                "/services/cyber-security/security-1.jpg",
                "/services/cyber-security/security-2.png",
            ],
            serviceStats: [
                { label: "Threats Blocked", value: "10k+" },
                { label: "Uptime", value: "99.99%" },
                { label: "Response Time", value: "<1ms" },
                { label: "Support", value: "24/7" }

            ],
            technologies: [
                { name: "Python", icon: "/brand/python.jpg", description: "Advanced scripting for automated threat detection and rapid response algorithms." },
                { name: "Kali Linux", icon: "/brand/kali-linux.jpg", description: "The ultimate penetration testing platform for identifying system vulnerabilities." },
                { name: "Wireshark", icon: "/brand/wireshark.jpg", description: "Deep packet inspection to analyze network traffic and uncover hidden anomalies." },
                { name: "AI Sentinel", icon: "/brand/ai-sentinel.png", description: "Next-gen AI monitoring that predicts and neutralizes threats in real-time." }
            ],
            process: [
                { title: "Vulnerability Scan", description: "Identifying weak points in your system." },
                { title: "Hardening", description: "Patching security holes and reinforcing firewalls." },
                { title: "Monitoring", description: "24/7 AI-driven surveillance of network traffic." },
                { title: "Response", description: "Immediate action protocols for any detected anomalies." }
            ]
        },
        {
            id: "branding",
            title: "Branding & Designing",
            shortDesc: "Visual identity that speaks the language of the future.",
            icon: PenTool,
            color: "#9900ff",
            features: ["Logo Design", "Brand Guidelines", "UI/UX Design"],
            details: "We craft visual identities that resonate with modern audiences, blending aesthetics with psychology.",
            carouselImages: [
                "/services/branding/branding-1.jpg",
                "/services/branding/branding-2.jpg",
                "/services/branding/branding-3.jpg",
                "/services/branding/branding-1.jpg"
            ],
            serviceStats: [
                { label: "Brands Created", value: "50+" },
                { label: "Design Awards", value: "12" },
                { label: "Identity Systems", value: "100%" },
                { label: "Support", value: "24/7" }

            ],
            technologies: [
                { name: "Adobe Illustrator", icon: "/brand/illustrator.jpg", description: "Precision vector graphics for scalable logos and brand assets." },
                { name: "Adobe Photoshop", icon: "/brand/photoshop.jpg", description: "Industry-standard raster editing for breathtaking visuals and compositions." },
                { name: "Figma", icon: "/brand/figma.png", description: "Collaborative interface design for pixel-perfect prototypes and UI systems." },
                { name: "Adobe After Effects", icon: "/brand/after-effects.jpg", description: "Cinematic motion graphics and visual effects to bring your brand to life." }
            ],
            process: [
                { title: "Research", description: "Understanding market trends and competitor visuals." },
                { title: "Concept", description: "Sketching and ideating core visual metaphors." },
                { title: "Refinement", description: "Polishing typography, color palettes, and assets." },
                { title: "Guidelines", description: "Creating a manual to ensure brand consistency." }
            ]
        },
        {
            id: "performance-marketing",
            title: "Performance Marketing",
            shortDesc: "ROI-focused campaigns using AI analytics.",
            icon: BarChart3,
            color: "#ff8800",
            features: ["PPC Management", "Conversion Optimization", "AI Audience Targeting"],
            details: "Stop guessing and start growing. Our AI models predict and optimize ad performance in real-time for maximum ROI.",
            carouselImages: [
                "/services/performance-marketing/performance-1.jpg",
                "/services/performance-marketing/performance-2.jpg",
                "/services/performance-marketing/performance-1.jpg",
                "/services/performance-marketing/performance-3.jpg"
            ],
            serviceStats: [
                { label: "Ad Spend Managed", value: "$500k+" },
                { label: "Avg. ROAS", value: "4.5x" },
                { label: "Leads Gen", value: "50k+" },
                { label: "Support", value: "24/7" }

            ],
            technologies: [
                { name: "Google Ads", icon: "/brand/google-ads.jpg", description: "Precision-targeted campaigns that capture high-intent intent and maximize ROI." },
                { name: "Meta Business Suite", icon: "/brand/meta-suite.png", description: "Unified social media management for cohesive brand messaging and engagement." },
                { name: "Advanced Analytics", icon: "/brand/analytics-dashboard.jpg", description: "Data-driven insights to visualize performance and optimize future strategies." },
                { name: "Strategic Proposals", icon: "/brand/winning-business.jpg", description: "Winning business methodologies to secure high-value contracts and partnerships." }
            ],
            process: [
                { title: "targeting", description: "Defining exact audience personas using data." },
                { title: "Creative", description: "Designing high-conversion ad creatives." },
                { title: "Testing", description: "A/B testing headlines, visuals, and CTAs." },
                { title: "Scaling", description: "Increasing budget on winning strategies." }
            ]
        },
    ],
    stats: [
        { label: "Projects Delivered", value: "250+", icon: Globe },
        { label: "Client Satisfaction", value: "98%", icon: Zap },
        { label: "Website Launched", value: "50+", icon: Cpu },
        { label: "Social Media Handles", value: "100+", icon: VectorSquare },
    ],
    testimonials: [
        {
            name: "Amit Sharma",
            role: "CEO, TechFlow",
            text: "Radhay Global transformed our online presence. The 3D website they built increased our engagement by 400%.",
        },
        {
            name: "Sarah Jenkins",
            role: "Marketing Director, Aura",
            text: "Their AI performance marketing is a game changer. We saw ROI improve within the first month.",
        },
    ],
    portfolio: [
        {
            id: 1,
            title: "Movie Hub",
            category: "Web Development",
            subtitle: "Movie Streaming Platform",
            image: "/portfolio/movie-hub.jpg",
            description: "A modern streaming platform with immersive UI, real-time search, and dynamic content filtering.",
            tags: ["React", "Tailwind", "OMDB API"],
            liveLink: "https://movie-gallery-app.windsurf.build/"
        },
        {
            id: 2,
            title: "GigConnect",
            category: "Full Stack Development",
            subtitle: "Gig Management Platform",
            image: "/portfolio/gig-connect.jpg",
            description: "A comprehensive platform connecting freelancers with opportunities, featuring real-time dashboards and job tracking.",
            tags: ["React", "Node.js", "FirebaseDB"],
            liveLink: "https://gigconnect-h1yg.vercel.app/"
        },
        {
            id: 3,
            title: "Sharma Computers",
            category: "Branding and Design",
            subtitle: "Tech Retail Identity",
            image: "/portfolio/sharma-computers.jpg",
            description: "Complete brand identity design including logo, stationery, and visual assets for a computer retail brand.",
            tags: ["Identity", "Logo Design", "Print"],
            liveLink: "https://sharmascomputer.com/"
        },
        {
            id: 4,
            title: "The Skylite Hotel",
            category: "Branding and Design",
            subtitle: "Luxury Hospitality Web",
            image: "/portfolio/skylite-hotel.jpg",
            description: "A premium booking website for a luxury hotel featuring immersive galleries and seamless reservation flow.",
            tags: ["Identity", "Logo Design", "Print"],
            liveLink: "https://theskylitehotel.com"
        },
        {
            id: 5,
            title: "Facebook Ads",
            category: "Meta Ads",
            subtitle: "Traffic Surge",
            image: "/portfolio/facebook-ads.jpg",
            description: "Organic traffic growth of 300% for an e-commerce giant.",
            tags: ["Business", "Marketing", "Growth"],
            liveLink: "#"
        },
        {
            id: 6,
            title: "Instagram Ads",
            category: "Meta Ads",
            subtitle: "Traffic Surge",
            image: "/portfolio/instagram-ads.jpg",
            description: "Organic traffic growth of 300% for an e-commerce giant.",
            tags: ["Business", "Marketing", "Growth"],
            liveLink: "#"
        },
        {
            id: 7,
            title: "Google My Business",
            category: "GMB",
            subtitle: "Tools that manage and optimize your Google Business Profile",
            image: "/portfolio/gmb-ads.jpg",
            description: "Organic traffic growth of 300% for an e-commerce giant.",
            tags: ["Digital marketing", "Branding services", "Website Design"],
            liveLink: "#"
        },
    ]
};
