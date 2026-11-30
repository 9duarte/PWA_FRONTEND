declare module "*.module.css" {
  const classes: { [className: string]: string };
  export default classes;
}

declare module "*.module.scss" {
  const classes: { [className: string]: string };
  export default classes;
}

declare module "*.module.sass" {
  const classes: { [className: string]: string };
  export default classes;
}

declare module "*.css" {
  const stylesheet: string;
  export default stylesheet;
}

declare module "*.scss" {
  const stylesheet: string;
  export default stylesheet;
}
