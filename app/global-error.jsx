'use client';


export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#F5F0E6",
          color: "#242824",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            textAlign: "center",
          }}
        >
          <div style={{ maxWidth: "560px" }}>
            <p
              style={{
                color: "#C76A43",
                fontSize: "13px",
                fontWeight: "bold",
                letterSpacing: "3px",
                textTransform: "uppercase",
              }}
            >
              Visit Adun
            </p>

            <h1
              style={{
                color: "#244B36",
                fontSize: "36px",
                margin: "20px 0",
              }}
            >
              Something unexpected happened.
            </h1>

            <p style={{ lineHeight: 1.7, color: "#72776F" }}>
              We are unable to load the website right now. Please try again.
            </p>

            <button
              onClick={() => reset()}
              style={{
                marginTop: "24px",
                padding: "13px 28px",
                border: "none",
                borderRadius: "30px",
                backgroundColor: "#244B36",
                color: "#FFFFFF",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Try Again
            </button>
          </div>
        </main>
      </body>
    </html>
  )
}