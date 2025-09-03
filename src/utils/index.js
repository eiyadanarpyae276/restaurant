
export const getBgColor = () => {
  const bgarr = [
    "#b73e3e",
    "#5b45b0",
    "#7f167f",
    "#235f32",
    "#1d2569",
    "#285430",
    "#FFD700", // Yellow
    "#0000FF", // Blue
    "#FF0000", // Red
    "#008000", // Green
  ];
  const randomBg = Math.floor(Math.random() * bgarr.length);
  const color = bgarr[randomBg];
  return color;
};

export const getAvatarName = (name) => {
  if(!name) return "";

  return name.split(" ").map(word => word[0]).join("").toUpperCase();
};

export const formatDate = (date) => {
  const months = [
    'January','February','March','April','May','June','July','August','September','October','November','December'
  ];
  return `${months[date.getMonth()]} ${String(date.getDate()).padStart(2,'0')}, ${date.getFullYear()}`;
};

export const formatTime = (date) => 
  `${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}:${String(date.getSeconds()).padStart(2,'0')}`;
