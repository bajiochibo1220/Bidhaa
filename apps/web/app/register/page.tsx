const registrationOptions = [
  {
    href: '/register/customer',
    title: 'Customer account',
    description: 'Join Social, discover businesses, save posts, and connect with people.',
    action: 'Continue as a customer',
  },
  {
    href: '/business/register',
    title: 'Business account',
    description: 'Create an owner account, then complete the category-specific business application.',
    action: 'Register a business',
  },
] as const;

export default function RegisterPage() {
  return <div className="auth-page"><section className="registration-choice" aria-labelledby="registration-choice-title">
    <a className="auth-back" href="/">Back to BidhaaLink</a>
    <span className="auth-eyebrow">Create an account</span>
    <h1 id="registration-choice-title">How will you use BidhaaLink?</h1>
    <p>Choose the account that fits you. You can browse the whole platform with either account.</p>
    <div className="registration-choice-options">{registrationOptions.map((option) => <article key={option.href}>
      <h2>{option.title}</h2>
      <p>{option.description}</p>
      <a className="auth-primary" href={option.href}>{option.action}</a>
    </article>)}</div>
    <p className="auth-switch">Already have an account? <a href="/login">Sign in</a></p>
  </section></div>;
}
