import Image from 'next/image';
import avatar from '../../image/avatabluedark.png';

export default function AboutPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Giới thiệu
      </h1>
      <p className="mt-2">
        Mình là sinh viên Vật lý yêu thích web.
      </p>
      <Image
        src={avatar}
        alt="Ảnh chân dung"
        width={200}
        height={200}
        className="object-cover"
      />
    </main>
  );
}