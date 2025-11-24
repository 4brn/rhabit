export default function Footer() {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-base-200 text-base-content p-4 z-0">
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by Rhabit
        </p>
      </aside>
    </footer>
  );
}
