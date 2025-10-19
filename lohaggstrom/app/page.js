"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {

    const [hover1, setHover1] = useState(false);
    const [hover2, setHover2] = useState(false);
    const [hover3, setHover3] = useState(false);
    const [hover4, setHover4] = useState(false);
    const [hover5, setHover5] = useState(false);
    const [hover6, setHover6] = useState(false);

    const [isPhone, setIsPhone] = useState(false);
    const [isMobileBrowser, setIsMobileBrowser] = useState(false);

  // Logik för att bestämma dator eller telefon version. Först storlek sen webbläsare.

  useEffect(() => {
    const handleResize = () => {
      setIsPhone(800 >= window.innerWidth);
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const checkIfMobile = () => {
      const ua = navigator.userAgent || navigator.vendor || window.opera;
      const isMobile = /android|iphone|ipad|ipod|opera mini/i.test(ua);
      setIsMobileBrowser(isMobile);
    };

    checkIfMobile();
  }, []);

  // Hur layoten i grunden görs.

  const mainStyle = {
    display: 'flex',
    alignItems: "center",
    flexDirection: "column",
  }

  // Tar bort fult på länkarna.

  const linkStyle = {
    textDecoration: "none",
    color: "inherit",
    display: "block",
  } 

  // Rubriken på dators stil.

  const rubrik = {
      fontSize: '60px',
      fontWeight: 'bold',
      textAlign: 'center',
      alignSelf: "center",
      width: '100%',
      height: '100%',
  }
  
  // All information utom hover färger på länkarna och ramarna till dem.
  
  const baseLinkObject = {
    ...linkStyle,
    display: 'flex',
    alignItems: "center",
    flexDirection: "row",
    color: "var(--darker-foreground)",
    textAlign: 'center',
    justifyContent: "center",
    padding: '18px',
    borderRadius: '60px',
    width: '40%',
    maxWidth: '450px',
    minWidth: '340px',
    height: '95px',
    marginBottom: '23px',
    transition: "all 0.3s ease",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
  }

  // För att hover ska göra alla länkobjekt gråa behövs separata objekt.

  const linkObject1 = {
    ...baseLinkObject,
    backgroundColor: hover1 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--lighter-foreground)",
    border: `5px solid ${hover1 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--foreground)"}`,
    // cursor: hover1 ? "none" : "pointer",
    filter: hover1 && !isMobileBrowser ? "brightness(60%)" : "brightness(100%)",
    opacity: hover1 && !isMobileBrowser ? 0.9 : 1,
  }

  const linkObject2 = {
    ...baseLinkObject,
    backgroundColor: hover2 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--lighter-foreground)",
    border: `5px solid ${hover2 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--foreground)"}`,
    // cursor: hover2 ? "none" : "pointer",
    filter: hover2 && !isMobileBrowser ? "brightness(60%)" : "brightness(100%)",
    opacity: hover2 && !isMobileBrowser ? 0.9 : 1,
  }

  const linkObject3 = {
    ...baseLinkObject,
    backgroundColor: hover3 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--lighter-foreground)",
    border: `5px solid ${hover3 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--foreground)"}`,
    // cursor: hover3 ? "none" : "pointer",
    filter: hover3 && !isMobileBrowser ? "brightness(60%)" : "brightness(100%)",
    opacity: hover3 && !isMobileBrowser ? 0.9 : 1,
  }

  const linkObject4 = {
    ...baseLinkObject,
    backgroundColor: hover4 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--lighter-foreground)",
    border: `5px solid ${hover4 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--foreground)"}`,
    // cursor: hover4 ? "none" : "pointer",
    filter: hover4 && !isMobileBrowser ? "brightness(60%)" : "brightness(100%)",
    opacity: hover4 && !isMobileBrowser ? 0.9 : 1,
  }

  const linkObject5 = {
    ...baseLinkObject,
    backgroundColor: hover5 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--lighter-foreground)",
    border: `5px solid ${hover5 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--foreground)"}`,
    // cursor: hover5 ? "none" : "pointer",
    filter: hover5 && !isMobileBrowser ? "brightness(60%)" : "brightness(100%)",
    opacity: hover5 && !isMobileBrowser ? 0.9 : 1,
  }

  const linkObject6 = {
    ...baseLinkObject,
    backgroundColor: hover6 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--lighter-foreground)",
    border: `5px solid ${hover6 && !isMobileBrowser ? "rgba(151, 151, 151, 1)" : "var(--foreground)"}`,
    // cursor: hover6 ? "none" : "pointer",
    filter: hover6 && !isMobileBrowser ? "brightness(60%)" : "brightness(100%)",
    opacity: hover6 && !isMobileBrowser ? 0.9 : 1,
  }


  // Stilen på texten och bilden i länkobjekten.

  const linkText = {
      marginLeft: '10px',
      fontSize: 'clamp(30px, 4.5vw, 50px)',
      fontWeight: 'bold',
      userSelect: "none",
  }

  const linkImage = {
      marginRight: '10px',
  }

  // Allt för att skapa profilbild och namn i telefon ui:t.

  const pictureContainer = {
    position: "relative",
    width: "100%",
    height: "330px",
    overflow: "hidden",
  }

  const pictureOfPerson = {
    objectFit: "cover",
  }

  const blurLayer = {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: "100%",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    maskImage: "linear-gradient(to bottom, transparent 45%, black 100%)",
    WebkitMaskImage: "linear-gradient(to bottom, transparent 45%, black 100%)",
  }

  const fadeToBlack = {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: "45%", // 🔹 förläng fade-området lite
    background: "linear-gradient(to bottom, var(--background-transparent) 0%, var(--background-kind-of-transparent) 100%)",
  }

  const textOnPicture = {
    position: "absolute",
    bottom: "20px",
    width: "100%",
    textAlign: "center",
    color: "white",
    fontSize: "45px",
    fontWeight: "bold",
    textShadow: "0 2px 10px rgba(0,0,0,0.5)",
  }

  // Objektet som ska visas i koden, läggs som en const för att lättare kunna aktivera och avaktivera den i senare del.

  const profilePicturePhone = (
    <div style={pictureContainer}>
      <Image
        style={pictureOfPerson}
        fill
        src="/bild_lo_wide.jpg"
        alt="Bild av Lo Häggström"
        priority                 // ← talar om för Next att preloada
        fetchPriority="high"     // ← lägger fetchpriority=high på <img>
        sizes="100vw" 
      />
      <div style={blurLayer} />
      <div style={fadeToBlack} />

      <h1 style={textOnPicture}>Lo Häggström</h1>
    </div>
  )

  // Stilen för objekten till dator delen av namn och profilbild.

  const rubrikProfilePictureContainer = {
    display: 'flex',
    marginTop: '10px',
    marginBottom: '25px',
    textShadow: "2px 4px 10px rgba(0, 0, 0, 0.15)",
  }

  const profilePictureComputerStyle = {
    width: '180px',
    height: '180px',
    marginLeft: '30px',
    borderRadius: '90px',
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
  }

  const profilePictureComputer = (
    <div style={rubrikProfilePictureContainer}>
      <h1 style={rubrik}>Lo Häggström</h1>
      <Image
            src="/bild_lo.jpg"
            alt="Instagram Logo"
            width={1000}
            height={1000}
            style={profilePictureComputerStyle}
            priority
            fetchPriority="high"
      />
    </div>
  )

  // Koden för att visa något på hemsidan.

  return (
    <main style={mainStyle}>

        {isPhone && profilePicturePhone}
        {!isPhone && profilePictureComputer}

        <a href="https://www.instagram.com/lohaggstrom/"
          style={linkObject1}
          onMouseEnter={() => setHover1(true)}
          onMouseLeave={() => setHover1(false)}
          onFocus={() => setHover1(true)}
          onBlur={() => setHover1(false)}
        >
            <Image
              style={linkImage}
              src="/instagram_icon.png"
              alt="Instagrams Logga"
              width={60}
              height={60}
              draggable={false}
            />
          <p style={linkText}>
            Instagram
          </p>
        </a>

        <a href="https://www.facebook.com/lo.haggstrom/"
          style={linkObject2}
          onMouseEnter={() => setHover2(true)}
          onMouseLeave={() => setHover2(false)}
          onFocus={() => setHover2(true)}
          onBlur={() => setHover2(false)}
        >
            <Image
              style={linkImage}
              src="/facebook_icon.png"
              alt="Facebooks logga"
              width={60}
              height={60}
              draggable={false}
            />
          <p style={linkText}>
            Facebook
          </p>
        </a>


        <a href="https://www.linkedin.com/in/lo-häggström-406197246/"
          style={linkObject3}
          onMouseEnter={() => setHover3(true)}
          onMouseLeave={() => setHover3(false)}
          onFocus={() => setHover3(true)}
          onBlur={() => setHover3(false)}
        >
            <Image
              style={linkImage}
              src="/linkedin_icon.png"
              alt="LinkedIns logga"
              width={60}
              height={60}
              draggable={false}
            />
          <p style={linkText}>
            LinkedIn
          </p>
        </a>


        <a href="https://www.youtube.com/c/Ironblocks"
          style={linkObject4}
          onMouseEnter={() => setHover4(true)}
          onMouseLeave={() => setHover4(false)}
          onFocus={() => setHover4(true)}
          onBlur={() => setHover4(false)}
        >
            <Image
              style={linkImage}
              src="/youtube_icon.png"
              alt="Youtubes logga"
              width={60}
              height={60}
              draggable={false}
            />
          <p style={linkText}>
            Youtube
          </p>
        </a>

        <a href="https://github.com/Redstone-Machine"
          style={linkObject5}
          onMouseEnter={() => setHover5(true)}
          onMouseLeave={() => setHover5(false)}
          onFocus={() => setHover5(true)}
          onBlur={() => setHover5(false)}
        >
            <Image
              style={linkImage}
              src="/github_icon.png"
              alt="GitHubs logga"
              width={60}
              height={60}
              draggable={false}
            />
          <p style={linkText}>
            GitHub
          </p>
        </a>


        <a href="/discord"
          style={linkObject6}
          onMouseEnter={() => setHover6(true)}
          onMouseLeave={() => setHover6(false)}
          onFocus={() => setHover6(true)}
          onBlur={() => setHover6(false)}
        >
            <Image
              style={linkImage}
              src="/discord_icon.png"
              alt="Discords logga"
              width={60}
              height={60}
              draggable={false}
            />
          <p style={linkText}>
            Discord
          </p>
        </a>



    </main>
  );
}