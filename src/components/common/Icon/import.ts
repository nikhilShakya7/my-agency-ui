type IconName = string;

const iconRegistry: Record<IconName, string> = {};

const getIcon = (name: IconName, _isActive?: boolean, _isDarkMode?: boolean): string | undefined =>
  iconRegistry[name];

export default getIcon;
