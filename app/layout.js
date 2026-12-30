import './globals.css';

export const metadata = {
  title: 'Visual Math Lab: Class 11, Class 12 and JEE mathematics',
  description: 'Interactive visual mathematics laboratories for Class 11, Class 12, JEE Main and JEE Advanced.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
