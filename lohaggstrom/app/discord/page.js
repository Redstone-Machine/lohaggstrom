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
        fontSize: '25px',
        textAlign: 'center',
    }
  return (
    <main>
      <h1 style={rubrik}>Discord stödjer inte direktlänkar.
      </h1>
      <h2 style={vanligText}>Mitt användarnamn är:</h2>
      <h2 style={vanligText}>"redstone_machine"</h2>


    </main>
  );
}