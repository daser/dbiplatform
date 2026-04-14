export const metadata = {
  title: 'DBI Skills Assessment',
  description: 'Digital Bridge Institute lead funnel',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'Arial, sans-serif', background: '#020617', color: '#fff' }}>
        {children}
      </body>
    </html>
  );
}
