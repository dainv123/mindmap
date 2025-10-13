export const MovieType = {
  REGULAR: "regular",
  NEW_RELEASE: "new_release",
  CHILDREN: "children",
  DOCUMENTARY: "documentary" // TODO: implement
};

export class Movie {
  constructor(title, type) {
    this.title = title;
    this.type = type;
  }
}
