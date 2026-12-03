"use client";

import Image from "next/image";
import { useState } from "react";

const imageAlt =
  "Dr. Dianna Cho performing a comprehensive eye evaluation";

export default function DoctorClinicImage() {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <div className="doctor-image-wrap">
      {imageUnavailable ? (
        <div
          className="doctor-image-placeholder"
          role="img"
          aria-label={`Placeholder for ${imageAlt.toLowerCase()}`}
        >
          <span className="clinic-placeholder-mark" aria-hidden="true">
            ✳
          </span>
          <span>Clinical image coming soon</span>
        </div>
      ) : (
        <Image
          src="/images/clinic-exam.jpg"
          alt={imageAlt}
          fill
          sizes="(max-width: 760px) 90vw, 42vw"
          className="doctor-image"
          onError={() => setImageUnavailable(true)}
        />
      )}
      <div className="doctor-image-label">
        <span>Comprehensive care, with you in mind</span>
        <span aria-hidden="true">✳</span>
      </div>
    </div>
  );
}
