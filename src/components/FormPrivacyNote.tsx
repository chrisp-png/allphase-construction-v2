import { Link } from 'react-router-dom';

/**
 * PR-325: privacy + text-message notice shown inside every lead form, under the
 * submit button. Text only: it does not change how any form submits or what it sends.
 * Inherits the form's text colour so it stays readable on light and dark forms.
 */
export default function FormPrivacyNote({ className = '' }: { className?: string }) {
  return (
    <p className={`mt-3 text-xs leading-snug opacity-90 ${className}`}>
      By submitting, you agree to our{' '}
      <Link to="/privacy" className="underline">Privacy Policy</Link> and to receive calls and
      text messages from All Phase Construction USA about your request, including automated texts.
      Consent is not a condition of purchase. Msg &amp; data rates may apply. Reply STOP to opt out.
    </p>
  );
}
