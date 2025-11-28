export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white py-6 mt-12">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm opacity-80">
          © {new Date().getFullYear()} SignatureScents — All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
