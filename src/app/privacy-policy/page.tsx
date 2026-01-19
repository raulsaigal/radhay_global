export default function PrivacyPolicy() {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4 md:px-6 max-w-3xl">
            <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
            <div className="prose prose-invert max-w-none space-y-6 text-gray-400">
                <p>Last updated: {new Date().toLocaleDateString()}</p>
                <p>
                    Radhay Global Connectd Pvt Ltd ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by Radhay Global.
                </p>

                <h2 className="text-2xl font-bold text-white">1. Information We Collect</h2>
                <p>
                    We may collect personal information such as your name, email address, phone number, and other contact details when you fill out our contact form or request a quote.
                </p>

                <h2 className="text-2xl font-bold text-white">2. How We Use Your Information</h2>
                <p>
                    We use the information we collect to communicate with you, provide our services, improve our website, and comply with legal obligations.
                </p>

                <h2 className="text-2xl font-bold text-white">3. Information Sharing</h2>
                <p>
                    We do not sell, trade, or rent your personal information to third parties. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners.
                </p>

                <h2 className="text-2xl font-bold text-white">4. Contact Us</h2>
                <p>
                    If you have any questions about this Privacy Policy, please contact us at: <br />
                    <a href="mailto:radhayglobalconnectd@gmail.com" className="text-accent underline">radhayglobalconnectd@gmail.com</a>
                </p>
            </div>
        </div>
    );
}
