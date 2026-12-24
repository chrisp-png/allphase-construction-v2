import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Shield, Lock, Eye, UserX, Mail, FileText } from 'lucide-react';

export default function PrivacyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Privacy Policy | All Phase Construction USA';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', "All Phase Construction USA privacy policy. How we collect, use, and protect personal information from website visitors and customers in Broward & Palm");
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Privacy Policy for All Phase Construction USA. Learn how we collect, use, and protect your personal information.';
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <><div className="min-h-screen bg-zinc-950 text-white pt-36 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center space-x-2 text-sm mb-8 text-zinc-400">
          <Link to="/" className="hover:text-red-500 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-white">Privacy Policy</span>
        </nav>

        <h1 className="text-4xl md:text-5xl font-bold mb-8">Privacy Policy</h1>

        <div className="prose prose-invert max-w-none">
          <p className="text-lg text-zinc-400 mb-8">
            Last Updated: December 24, 2026
          </p>

          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-bold">Information You Give Us</h2>
            </div>
            <div className="space-y-4 text-zinc-300">
              <p>When you fill out a form on this website, call us, text us or email us, we collect what you share, such as:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Your name, phone number, email address and property address</li>
                <li>Details about your roof and the service you are asking about</li>
                <li>Anything you write in a message to us</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-bold">Cookies, Analytics and Advertising Tools</h2>
            </div>
            <div className="space-y-4 text-zinc-300">
              <p>This website uses cookies and similar tools from other companies. They collect information about your visit, such as the pages you view, the website or ad that sent you here, your browser and device, and your IP address. We use these tools to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Google Analytics</strong>: to understand how visitors use the website</li>
                <li><strong className="text-white">Google Ads</strong>: to measure which ads lead to calls and form requests, and to show our ads to people who have visited the website</li>
                <li><strong className="text-white">Meta (Facebook and Instagram) Pixel</strong>: to measure our Facebook and Instagram ads and to show our ads to people who have visited the website</li>
                <li><strong className="text-white">OpenAI (ChatGPT ads)</strong>: to measure which ChatGPT ads lead to calls and form requests</li>
                <li><strong className="text-white">CallRail</strong>: to show a tracking phone number based on how you found us, so we know which ads and pages lead to calls and form requests</li>
              </ul>
              <p>These companies handle the information they collect under their own privacy policies. This website does not record your mouse movements or keystrokes.</p>
            </div>
          </section>

          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-bold">Phone Calls and Text Messages</h2>
            </div>
            <div className="space-y-4 text-zinc-300">
              <p><strong className="text-white">Calls.</strong> Calls to our phone numbers may be recorded for quality assurance. Callers hear a recorded notice at the start of the call. Call recordings and call details are kept by our call-tracking provider, CallRail.</p>
              <p><strong className="text-white">Texts.</strong> When you submit a form with your phone number, we send a text to confirm we received your request, and we may call or text you about scheduling and your project. Some of these texts are sent automatically. Message and data rates may apply, and message frequency varies. Reply STOP to stop texts or HELP for help. Agreeing to texts is not a condition of buying anything from us. We do not sell your phone number or share it with other companies for their own marketing.</p>
            </div>
          </section>

          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-bold">How We Use Your Information</h2>
            </div>
            <div className="space-y-4 text-zinc-300">
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>To respond to your request and schedule inspections</li>
                <li>To prepare estimates and complete roofing work</li>
                <li>To send updates about your request or project</li>
                <li>To measure and improve our website and advertising</li>
                <li>To comply with the law</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <UserX className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-bold">How We Share Information</h2>
            </div>
            <div className="space-y-4 text-zinc-300">
              <p>We do not sell your personal information. We share it only as needed to run our business:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Service providers that deliver our website forms and email (such as Formspree), keep our customer records (JobNimbus), and track and record calls (CallRail)</li>
                <li>The analytics and advertising companies listed above, which receive information about your visit to this website</li>
                <li>Suppliers and partners we need to complete your project</li>
                <li>Government authorities when the law requires it</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-bold">Your Choices</h2>
            </div>
            <div className="space-y-4 text-zinc-300">
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Block or delete cookies in your browser settings</li>
                <li>Opt out of Google Analytics with the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-red-500 hover:text-red-400 underline">Google Analytics opt-out add-on</a></li>
                <li>Manage Google ads at <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className="text-red-500 hover:text-red-400 underline">My Ad Center</a></li>
                <li>Manage Facebook and Instagram ads in your <a href="https://www.facebook.com/adpreferences" target="_blank" rel="noopener noreferrer" className="text-red-500 hover:text-red-400 underline">Meta ad preferences</a></li>
                <li>Reply STOP to any text from us to stop texts</li>
                <li>Email or call us to ask what information we have about you, to correct it, or to ask us to delete it</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-bold">Information Security</h2>
            </div>
            <div className="space-y-4 text-zinc-300">
              <p>We use reasonable technical and organizational measures to protect your information. No website or system is completely secure.</p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Children</h2>
            <p className="text-zinc-300">This website is not directed to children under 13, and we do not knowingly collect their information.</p>
          </section>

          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Mail className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-bold">Contact Us</h2>
            </div>
            <div className="space-y-4 text-zinc-300">
              <p>If you have questions about this Privacy Policy or our data practices, please contact us:</p>
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
                <p className="font-semibold text-white mb-2">All Phase Construction USA, LLC</p>
                <p>590 Goolsby Blvd, Deerfield Beach, FL 33442</p>
                <p>Email: <a href="mailto:leads@allphaseusa.com" className="text-red-500 hover:text-red-400">leads@allphaseusa.com</a></p>
                <p>Phone: <a href="tel:+17542275605" className="text-red-500 hover:text-red-400">(754) 227-5605</a></p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Changes to This Policy</h2>
            <p className="text-zinc-300">
              We may update this Privacy Policy from time to time. We will post the new version on this page and update the "Last Updated" date.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
    </>
  );
}
