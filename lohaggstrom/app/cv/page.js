import Image from "next/image";

export default function Home() {
    const rubrik = {
        fontSize: '30px',
        fontWeight: 'bold',
        marginTop: '20px',
        textAlign: 'center',
        marginBottom: '5px',
    }
    const vanligText = {
        fontSize: '20px',
        textAlign: 'center',
    }
  return (
    <main>
      <h1 style={rubrik}>Lo Häggström – CV</h1>
      <h2 style={vanligText}>hej</h2>

    </main>
  );
}