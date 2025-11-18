export const metadata = {
  title: 'Squad Ranking Pereba',
  description: 'Ranking do squad do Pereba - BF6 e muito mais!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-900 text-white">
        {children}
      </body>
    </html>
  );
}