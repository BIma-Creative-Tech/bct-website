/**
 * Judul dengan satu frasa disorot warna aksen. Teks utuh tetap satu string dari copy;
 * komponen hanya memecahnya di kemunculan pertama `sorot`. Bila `sorot` kosong atau tidak
 * ada di `judul`, judul tampil polos — salah ketik di copy tidak pernah menghilangkan teks.
 * Frasa boleh pecah baris, jadi aman untuk frasa panjang di layar sempit.
 */
export function JudulSorot({ judul, sorot }: { judul: string; sorot?: string }) {
  const i = sorot ? judul.indexOf(sorot) : -1;
  if (!sorot || i < 0) return <>{judul}</>;
  return (
    <>
      {judul.slice(0, i)}
      <span className="font-bold text-accent">{sorot}</span>
      {judul.slice(i + sorot.length)}
    </>
  );
}
