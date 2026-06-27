import { useState } from 'react';
import { useInView } from '../hooks/useAnimations';
import { Mail, Send, MapPin, Github, Linkedin,CheckCircle, Loader } from 'lucide-react';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'vishalsingh1166.4@gmail.com', href: 'mailto:vishalsingh1166.4@gmail.com' },
  { icon: MapPin, label: 'Location', value: 'Jaipur, Rajasthan', href: '#' },
  
];

const socialLinks = [
  { icon: Github, href: 'https://github.com/vishalsingh633', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/vishal-singh-366219325', label: 'LinkedIn' },
 
];

function FloatingInput({
  label,
  type = 'text',
  value,
  onChange,
  textarea = false,
  required = false,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  textarea?: boolean;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;

  const InputComponent = textarea ? 'textarea' : 'input';

  return (
    <div className="relative">
      <InputComponent
       required={required}
type={textarea ? undefined : type}
value={value}
onChange={(e) => onChange(e.target.value)}
onFocus={() => setFocused(true)}
onBlur={() => setFocused(false)}
        className={`w-full px-4 pt-6 pb-2 bg-dark-800/50 border-2 rounded-xl text-white transition-all duration-300 outline-none ${
          textarea ? 'h-40 resize-none' : 'h-14'
        } ${focused || hasValue ? 'border-primary-500' : 'border-dark-700'}`}
        placeholder=" "
      />
      <label
        className={`absolute left-4 transition-all duration-300 pointer-events-none ${
          focused || hasValue
            ? 'top-2 text-xs text-primary-400'
            : 'top-1/2 -translate-y-1/2 text-dark-400'
        } ${textarea && (focused || hasValue) ? 'top-3' : ''}`}
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const { ref, isInView } = useInView(0.2);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setStatus("sending");
console.log("Submitting...");
console.log(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

  try {
    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      }
    );

    const result = await response.json();
console.log(result);
    if (result.success) {
      setStatus("sent");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setTimeout(() => setStatus("idle"), 3000);
    } else {
      setStatus("error");
    }
  } catch (err) {
    console.error(err);
    setStatus("error");
  }
};

  return (
    <section id="contact" className="section py-32" ref={ref}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-3xl animate-morph" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-500/10 rounded-full blur-3xl animate-morph animation-delay-2000" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="section-title">
            <span className="gradient-text">Get in Touch</span>
          </h2>
          <p className="section-subtitle">
            Let's discuss your project or just say hello
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div
            className={`transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
          >
            <h3 className="text-2xl font-bold mb-6">
              Let's build something <span className="text-primary-400">amazing together</span>
            </h3>

            <p className="text-dark-400 mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be
              part of your visions. Whether you have a question or just want to say hi, feel free
              to reach out!
            </p>

            <div className="space-y-4 mb-8">
              {contactInfo.map(({ icon: Icon, label, value, href }, index) => (
                <a
                  key={label}
                  href={href}
                  className="group flex items-center gap-4 p-4 glass rounded-xl hover:bg-primary-500/10 transition-all duration-300"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-dark-800 group-hover:bg-primary-500/20 flex items-center justify-center transition-colors duration-300">
                    <Icon className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-sm text-dark-400">{label}</p>
                    <p className="text-white font-medium group-hover:text-primary-400 transition-colors duration-300">
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-dark-400">Follow me:</span>
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-primary-500/20 hover:scale-110 transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-dark-300 hover:text-primary-400 transition-colors duration-300" />
                </a>
              ))}
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FloatingInput
                  label="Your Name"
                  value={formData.name}
                  onChange={(v) => setFormData({ ...formData, name: v })}
                  required
                />
                <FloatingInput
                  label="Your Email"
                  type="email"
                  value={formData.email}
                  onChange={(v) => setFormData({ ...formData, email: v })}
                  required
                />
              </div>

              <FloatingInput
                label="Subject"
                value={formData.subject}
                onChange={(v) => setFormData({ ...formData, subject: v })}
              required  
              />

              <FloatingInput
                label="Your Message"
                value={formData.message}
                onChange={(v) => setFormData({ ...formData, message: v })}
                textarea
                required
              />

              <button
                type="submit"
                disabled={status !== 'idle'}
                className="relative w-full glow-button py-5 rounded-xl group overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {status === 'idle' && (
                    <>
                      Send Message
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </>
                  )}
                  {status === 'sending' && (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  )}
                  {status === 'sent' && (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Message Sent!
                    </>
                  )}
                  {status === 'error' && <>Something went wrong</>}
                </span>

                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
