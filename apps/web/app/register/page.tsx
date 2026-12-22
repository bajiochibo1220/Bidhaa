import { AuthForm } from '../AuthForm';
import { isPreviewSignupWithoutSmsEnabled } from '../api/auth/_signup-mode';

export default function RegisterPage() {
  return <div className="auth-page"><AuthForm kind="register" previewNoSmsEnabled={isPreviewSignupWithoutSmsEnabled()} /></div>;
}
