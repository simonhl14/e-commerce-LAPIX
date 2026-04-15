import { Head } from "$fresh/runtime.ts";

export default function App({ Component }: { Component: any }) {
  return (
    <html lang="es">
      <Head>
        <title>Tech Store E-Commerce</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <style>
          {`
            :root {
              --bg-primary: #f2f2f7;
              --card-bg: #ffffff;
              --accent-red: #ff3b30;
              --accent-black: #000000;
              --text-main: #1c1c1e;
              --text-dim: #8e8e93;
              --input-bg: #f2f2f7;
              --shadow-soft: 0 4px 20px rgba(0, 0, 0, 0.05);
              --radius-lg: 24px;
              --radius-md: 16px;
              --radius-sm: 12px;
            }

            * { 
              box-sizing: border-box; 
              -webkit-tap-highlight-color: transparent;
            }

             body { 
              font-family: 'Outfit', sans-serif; 
              margin: 0; 
              background-color: var(--bg-primary); 
              color: var(--text-main);
              line-height: 1.5;
              width: 100%;
              overflow-x: hidden;
            }

            .main-wrapper {
              width: 100%;
              max-width: 1200px;
              margin: 0 auto;
              min-height: 100vh;
              background-color: var(--bg-primary);
              position: relative;
              display: flex;
              flex-direction: column;
            }

            @media (max-width: 1200px) {
              .main-wrapper {
                max-width: 100%;
              }
            }

            button {
              cursor: pointer;
              transition: all 0.2s ease;
              border: none;
              outline: none;
            }

            button:active {
              transform: scale(0.95);
            }

            input {
              transition: all 0.2s ease;
            }

            input:focus {
              box-shadow: 0 0 0 2px rgba(0,0,0,0.1);
              outline: none;
            }
          `}
        </style>
      </Head>
      <body>
        <div class="main-wrapper">
          <Component />
        </div>
      </body>
    </html>
  );
}
