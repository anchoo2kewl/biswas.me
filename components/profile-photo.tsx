import Image from "next/image";

export function ProfilePhoto() {
  return (
    <figure className="p-profile-photo">
      <Image src="/anshuman-biswas-autumn-portrait.jpg" alt="Anshuman Biswas on an autumn woodland path" width={1536} height={1024} priority sizes="(max-width: 950px) 100vw, 75vw" />
    </figure>
  );
}
