// Colors for the game, from the new AWS visual style (re:Invent "Kernel" palette).
// Change these to personalize your game.

export const SMILE_ORANGE = "#FF6200"; // the constant: the snake's head

// Each apple takes the next color in this list. When the snake eats it,
// the color joins the snake's body right behind the head, so the snake becomes
// a record of every apple it ate. Mix of bright and dark palette colors,
// with no two neighbors the same.
export const APPLE_COLORS = [
  "#F3C300", // Bright Yellow 1
  "#0578FF", // Prime Blue
  "#B85E97", // Dark Pink 1
  "#6EE750", // Bright Green 1
  "#FF4D8B", // Bright Pink 1
  "#AC6F5C", // Dark Orange 1
  "#B052FF", // Bright Purple 1
  "#FFDD42", // Bright Yellow 2
  "#B49E61", // Dark Yellow 1
  "#5F95F0", // Bright Blue 1
  "#FE7AAA", // Bright Pink 2
  "#86C348", // Bright Green 2
];

// Starting body, behind the orange head: a darker color between a bright one and Smile Orange.
export const START_BODY = ["#B49E61", "#0578FF"]; // Dark Yellow 1, Prime Blue

export const BOARD_BG = "#000000";
export const GRID_LINE = "rgba(255, 255, 255, 0.07)";
export const EYE = "#000000"; // marks inside blocks are always black
