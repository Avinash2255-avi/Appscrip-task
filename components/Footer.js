export default function Footer(){
  return (
    <footer className="footer">
      <div className="container footerInner">
        <p>© {new Date().getFullYear()} ShopX. All rights reserved.</p>
        <p>Built for Appscrip PLP assignment • <a href="https://fakestoreapi.com/" target="_blank" rel="noreferrer">Fake Store API</a></p>
      </div>
    </footer>
  );
}
