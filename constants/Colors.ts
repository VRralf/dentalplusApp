/**
 * Colores de la aplicación DentalPlus
 * Paleta dental profesional con tonos verdes y celestes
 * Soporte para modo claro y oscuro
 */

const tintColorLight = '#00A896'; // Verde azulado dental
const tintColorDark = '#00A896'; // Mismo verde azulado para mejor contraste

export const Colors = {
  light: {
    text: '#1A3A3A', // Verde oscuro para texto
    textSecondary: '#5C7C7C', // Verde grisáceo
    background: '#E8F5F1', // Verde muy claro, casi menta
    backgroundSecondary: '#D4EDE6', // Verde menta medio
    tint: tintColorLight,
    tintText: '#FFFFFF', // Texto sobre el color tint
    icon: '#5C7C7C',
    tabIconDefault: '#5C7C7C',
    tabIconSelected: tintColorLight,
    border: '#C5E1DA', // Verde claro para bordes
    card: '#F5FFFE', // Blanco con tinte verde
    success: '#05B589', // Verde dental brillante
    warning: '#F7B731', // Amarillo cálido
    error: '#EB5757', // Rojo coral
    info: '#3AAFA9', // Celeste turquesa
  },
  dark: {
    text: '#E8F5F1', // Verde muy claro
    textSecondary: '#9BC4BC', // Verde grisáceo claro
    background: '#0D2626', // Verde oscuro profundo
    backgroundSecondary: '#163D3A', // Verde oscuro medio
    tint: tintColorDark,
    tintText: '#FFFFFF', // Texto sobre el color tint
    icon: '#9BC4BC',
    tabIconDefault: '#9BC4BC',
    tabIconSelected: tintColorDark,
    border: '#2A4F4A', // Verde oscuro para bordes
    card: '#1A3734', // Verde muy oscuro
    success: '#26DDB5', // Verde menta brillante
    warning: '#FFBE5C', // Amarillo brillante
    error: '#FF6B6B', // Rojo brillante
    info: '#5DD9C1', // Celeste verdoso brillante
  },
};
