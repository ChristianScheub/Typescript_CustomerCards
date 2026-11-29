import React, { useMemo } from "react";
import QRCodeGeneratorView from "../views/QRCodeGeneratorView";

interface QRCodeGeneratorContainerProps {
  value: string;
  size?: number;
  color?: string;
}

const QRCodeGeneratorContainer: React.FC<QRCodeGeneratorContainerProps> = ({
  value,
  size = 128,
  color = "#000000",
}) => {
  const error = useMemo<string | null>(
    () => (value.length === 0 ? "The QR Code shouldn t be 0" : null),
    [value]
  );

  return <QRCodeGeneratorView value={value} size={size} color={color} error={error} />;
};

export default QRCodeGeneratorContainer;
