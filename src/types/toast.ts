export type Toast = {
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
};
