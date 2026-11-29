import React, { useMemo } from "react";
import { validateInput } from "../services/helper/validateInput";
import { CardTypeEnum } from "../types/BarcodeTypes";
import BarcodeGeneratorView from "../views/BarcodeGeneratorView";

interface BarcodeGeneratorContainerProps {
  value: string;
  type: CardTypeEnum;
  width: number;
  color?: string;
}

const BarcodeGeneratorContainer: React.FC<BarcodeGeneratorContainerProps> = ({
  value,
  type,
  width,
  color = "#000000",
}) => {
  const error = useMemo<string | null>(() => {
    try {
      validateInput(value);

      if (type === CardTypeEnum.EAN13 && ![12, 13].includes(value.length)) {
        throw new Error("EAN-13 needs to have 12 or 13 numbers.");
      }
      if (type === CardTypeEnum.UPC_A && ![11, 12].includes(value.length)) {
        throw new Error("UPC-A needs to have 11 or 12 numbers.");
      }

      return null;
    } catch (err: unknown) {
      return err instanceof Error ? err.message : String(err);
    }
  }, [value, type]);

  return <BarcodeGeneratorView value={value} type={type} width={width} color={color} error={error} />;
};

export default BarcodeGeneratorContainer;
