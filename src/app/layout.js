import './globals.css';

export const metadata = {
  title: 'Netflix Clone',
  description: 'Advanced Netflix Clone',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
