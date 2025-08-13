export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-100 p-4 border-t mt-8">
      <div className="max-w-4xl mx-auto text-center text-gray-600">
        <p>Copyright © {currentYear} | All Rights Reserved</p>
      </div>
    </footer>
  );
}