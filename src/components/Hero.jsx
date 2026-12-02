import { useTypewriter } from '../hooks/useTypewriter';
import { scrollToSection } from '../utils/scroll';

const ROLES = ['React Developer', 'Frontend Developer', 'IT Student'];

export default function Hero() {
  const role = useTypewriter(ROLES);

  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <p className="hello">أهلاً، أنا Miracle 👋</p>
        <h1>Miracle Gerges</h1>
        <h2 className="hero-role"><span className="typed">{role}</span><span className="cursor">|</span></h2>
        <p className="lead">
          طالبة تكنولوجيا معلومات ومهتمة بتطوير واجهات الويب. أتعلم وأطبّق باستخدام
          React وJavaScript وHTML وCSS، وأسعى لبناء مواقع واضحة وسهلة الاستخدام.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn primary" onClick={(e) => scrollToSection(e, 'projects')}>استكشفي مشاريعي</a>
          <a href="#contact" className="btn ghost" onClick={(e) => scrollToSection(e, 'contact')}>تواصلي معي</a>
        </div>
      </div>

<div className="hero-visual">
  <div className="laptop-glow"></div>

  <div className="laptop">
    <div className="laptop-screen">
      <span>⚛</span>
    </div>
    <div className="laptop-base"></div>
    <div className="laptop-keyboard"></div>
  </div>

  <div className="code-badge">&lt;/&gt;</div>
  <div className="react-badge">React</div>
   </div>    
       <div className="visual-glow" />
        <div className="code-window">
          <div className="window-top"><span /><span /><span /><small>miracle-portfolio.jsx</small></div>
          <div className="code-lines" dir="ltr">
            <p><i>01</i> <b>const</b> developer = {'{'}</p>
            <p><i>02</i> &nbsp; name: <em>'Miracle Gerges'</em>,</p>
            <p><i>03</i> &nbsp; field: <em>'Information Technology'</em>,</p>
            <p><i>04</i> &nbsp; focus: [<em>'Web'</em>, <em>'React'</em>],</p>
            <p><i>05</i> {'}'}</p>
            <p><i>06</i> <strong>Let's build something!</strong></p>
          </div>
          <div className="code-mark">{'</>'}</div>
        </div>
        <div className="floating-chip chip-html">HTML · CSS</div>
        <div className="floating-chip chip-react">React</div>
        <div className="hero-orbit">MG</div>
      
    </section>
  );
}
