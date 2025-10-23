export const AVATARS = [
  {
    id: 1,
    name: "T-Rex",
    url: "https://github.com/Tarikul-Islam-Anik/tarikul-islam-anik/blob/main/assets/images/T-Rex.png?raw=true",
    requiredLevel: 1,
  },
  {
    id: 2,
    name: "Rocket",
    url: "https://github.com/Tarikul-Islam-Anik/tarikul-islam-anik/blob/main/assets/images/Rocket.png?raw=true",
    requiredLevel: 5,
  },
  {
    id: 3,
    name: "Video Game",
    url: "https://github.com/Tarikul-Islam-Anik/tarikul-islam-anik/blob/main/assets/images/Video%20Game.png?raw=true",
    requiredLevel: 10,
  },
  {
    id: 4,
    name: "Brain",
    url: "https://github.com/Tarikul-Islam-Anik/tarikul-islam-anik/blob/main/assets/images/Brain.png?raw=true",
    requiredLevel: 15,
  },
  {
    id: 5,
    name: "Robot",
    url: "https://github.com/Tarikul-Islam-Anik/tarikul-islam-anik/blob/main/assets/images/Robot.png?raw=true",
    requiredLevel: 20,
  },
  {
    id: 6,
    name: "Eyes",
    url: "https://github.com/Tarikul-Islam-Anik/tarikul-islam-anik/blob/main/assets/images/Eyes.png?raw=true",
    requiredLevel: 25,
  },
];

export const getDefaultAvatar = () => AVATARS[0];

export const getUnlockedAvatars = (level) => {
  return AVATARS.filter((avatar) => avatar.requiredLevel <= level);
};
