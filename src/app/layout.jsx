import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="Icon.svg" type="image/xml-image" />
        <meta
          name="description"
          content="this site build for help for reduce your customer care with help of using chatbox"
        />
        <title>QueryDesk</title>
      </head>
      <body>{children}</body>
    </html>
  );
}
