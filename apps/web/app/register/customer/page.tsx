import { AuthForm } from '../../AuthForm';
import { isTestNoSmsSignupEnabled } from '../../api/auth/_signup-mode';

export default function CustomerRegistrationPage() {
  return <div className="auth-page"><AuthForm kind="register" testNoSmsEnabled={isTestNoSmsSignupEnabled()} /></div>;
}
