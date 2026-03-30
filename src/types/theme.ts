export interface Theme {
  colors: {
    brand: {
      primary: string;
      secondary: string;
      accent: string;
      /** Shade palette: primary at 10%-90% opacity */
      s10: string;
      s20: string;
      s30: string;
      s40: string;
      s50: string;
      s60: string;
      s70: string;
      s80: string;
      s90: string;
    };
  };
}

export interface ColorPalette {
  name: string;
  colors: string[];
  primaryColor: string;
}
