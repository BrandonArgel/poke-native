import { toast } from "sonner";

export enum ToasterId {
  Global = "global",
  Pokemon = "pokemon",
}

interface MessageProps {
  title: string;
  description?: string;
  options?: {
    toasterId: ToasterId;
  };
}

const DEFAULT_OPTIONS = {
  toasterId: ToasterId.Global,
};

export const showErrorMessage = ({
  title,
  description,
  options = DEFAULT_OPTIONS,
}: MessageProps): void => {
  toast.error(title, { description, ...options });
};

export const showSuccessMessage = ({
  title,
  description,
  options = DEFAULT_OPTIONS,
}: MessageProps): void => {
  toast.success(title, { description, ...options });
};

export const showMessage = ({
  title,
  description,
  options = DEFAULT_OPTIONS,
}: MessageProps): void => {
  toast.message(title, { description, ...options });
};
