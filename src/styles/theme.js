import { theme } from "antd";

// Mirrors the Tailwind @theme tokens in index.css so antd and Tailwind match.
export const palette = {
  canvas: "#16161a",
  sidebar: "#1b1b21",
  surface: "#202027",
  raised: "#2a2a33",
  line: "#2f2f3a",
  ink: "#ececf1",
  ink2: "#a1a1b0",
  ink3: "#6e6e7e",
  success: "#3ecf8e",
  warning: "#f5a524",
  danger: "#f31260",
  info: "#4ea1ff",
};

export const variantAccent = {
  user: "#7b68ee",
  admin: "#b960f0",
};

export const fontFamily =
  '"Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export function getAntdTheme(variant = "user") {
  const primary = variantAccent[variant] ?? variantAccent.user;

  return {
    algorithm: theme.darkAlgorithm,
    token: {
      colorPrimary: primary,
      colorInfo: palette.info,
      colorSuccess: palette.success,
      colorWarning: palette.warning,
      colorError: palette.danger,
      colorBgBase: palette.canvas,
      colorBgLayout: palette.canvas,
      colorBgContainer: palette.surface,
      colorBgElevated: palette.raised,
      colorBorder: palette.line,
      colorBorderSecondary: palette.line,
      colorText: palette.ink,
      colorTextSecondary: palette.ink2,
      colorTextTertiary: palette.ink3,
      borderRadius: 6,
      fontSize: 13,
      fontFamily,
    },
    components: {
      Button: {
        controlHeight: 32,
        fontWeight: 500,
        primaryShadow: "none",
        defaultShadow: "none",
      },
      Input: { controlHeight: 32, colorBgContainer: palette.sidebar },
      Avatar: { groupOverlapping: -6 },
      Tooltip: { colorBgSpotlight: palette.raised },
      Table: {
        headerBg: palette.sidebar,
        rowHoverBg: "#25252d",
        borderColor: palette.line,
      },
    },
  };
}
