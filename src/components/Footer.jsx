export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <a href="#home" className="footer-brand">&lt;Miracle Gerges /&gt;</a>
      <p>© {year} Miracle Gerges. جميع الحقوق محفوظة.</p>
    </footer>
  );
}
