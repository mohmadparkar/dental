import type { Metadata } from "next";
import { DoctorProfiles, PageHead, still } from "../../ui";

export const metadata: Metadata = { title: "Meet the Doctors" };

export default function Doctors() {
  return (
    <>
      <PageHead
        a="Two dentists,"
        b="one practice."
        body="Dr. Jude Roy and Dr. Karmen Battikha are general dentists who own the practice and will treat you themselves. Between them they speak English, Spanish, Tamil and Arabic."
        img={still("hero")}
      />
      <DoctorProfiles />
    </>
  );
}
