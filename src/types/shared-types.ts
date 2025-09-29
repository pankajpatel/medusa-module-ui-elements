export interface UnsavedElement {
  name: string;
  placement: string;
  enabled: boolean;
  order: number;
  type: string;
  data: string;
}

export interface UIElementWithID extends UnsavedElement {
  id: string;
}

export type UIElements = Array<UIElementWithID>;

export type FormImage = {
  url: string;
  name?: string;
  size?: number;
  nativeFile?: File;
};
export type ImageType = { selected: boolean } & FormImage;

export type MediaFormType = {
  images: ImageType[];
};

export type MediaFormWrapper = {
  media?: MediaFormType;
  name: string;
  type: string;
  title: string;
  text: string;
};
