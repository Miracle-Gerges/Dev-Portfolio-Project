import { useState, useRef, useEffect, useId } from 'react';
import SectionTitle from './SectionTitle';

const CONTACT_API = 'https://jsonplaceholder.typicode.com/posts';
const EMPTY_FORM = { name: '', email: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'اكتبي اسمك';
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'راجعي البريد الإلكتروني';
  if (values.message.trim().length < 10) errors.message = 'اكتبي رسالة من 10 حروف على الأقل';
  return errors;
}

function Field({ label, htmlFor, error, children }) {
  return <div className={`field ${error ? 'invalid' : ''}`}><label htmlFor={htmlFor}>{label}</label>{children}{error && <span className="error">{error}</span>}</div>;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [sentTo, setSentTo] = useState('');
  const formRef = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!sentTo) return;
    const timer = setTimeout(() => setSentTo(''), 4000);
    return () => clearTimeout(timer);
  }, [sentTo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      formRef.current.elements[firstError].focus();
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(CONTACT_API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error();
      setSentTo(form.name);
      setForm(EMPTY_FORM);
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  };

  const sending = status === 'sending';
  return (
    <section id="contact" className="section">
      <SectionTitle eyebrow="خلينا نتواصل">لديك مشروع؟</SectionTitle>
      <div className="contact-box">
        <div className="contact-info">
          <h3>تواصلي معي</h3>
          <p>يسعدني استقبال رسائلك وأسئلتك أو أفكار التعاون. يمكنكِ إرسال رسالة من النموذج التالي.</p>
          <ul>
            <li>✉️ <span>البريد الإلكتروني:<a href="mailto:miraclegerges0@gmail.com">
  miraclegerges0@gmail.com
</a></span></li>
            <li>📍 <span>مصر</span></li>
            <li>💻 <span>مهتمة بتطوير الويب وتعلم تقنيات جديدة</span></li>
          </ul>
          <p className="contact-note">يمكنكِ إضافة روابط حساباتك الشخصية بعد تجهيزها.</p>
        </div>
        <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
          {sentTo && <div className="success">وصلت رسالتك يا {sentTo}، شكرًا لتواصلك!</div>}
          {status === 'error' && <div className="form-error">الرسالة متبعتتش، اتأكدي من الاتصال بالإنترنت وجربي تاني.</div>}
          <div className="form-row">
            <Field label="اسمك" htmlFor={`${id}-name`} error={errors.name}><input id={`${id}-name`} name="name" value={form.name} onChange={handleChange} placeholder="اكتبي اسمك" /></Field>
            <Field label="بريدك الإلكتروني" htmlFor={`${id}-email`} error={errors.email}><input id={`${id}-email`} name="email" type="email" value={form.email} onChange={handleChange} placeholder="name@example.com" /></Field>
          </div>
          <Field label="رسالتك" htmlFor={`${id}-message`} error={errors.message}><textarea id={`${id}-message`} name="message" rows="5" value={form.message} onChange={handleChange} placeholder="اكتبي تفاصيل رسالتك هنا..." /></Field>
          <button type="submit" className="btn primary" disabled={sending}>{sending ? 'جاري الإرسال...' : 'إرسال الرسالة'}</button>
        </form>
      </div>
    </section>
  );
}
