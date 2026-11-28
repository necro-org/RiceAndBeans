import Swal, { type SweetAlertIcon } from "sweetalert2";

import { AxiosError, HttpStatusCode } from "axios";

interface ResponseData {
  status?: HttpStatusCode;
  title?: string;
  detail?: string | string[];
  errors?: Record<string, string[]>;
  errorCodes?: string[];
}

interface ExtractedError {
  title: string;
  messages: string[];
  icon: SweetAlertIcon;
}

const defaultTitle = "Oops...";
const defaultMessage = "Algo deu errado!";

const primaryColor = "var(--color-primary)";

function toMessages(data: ResponseData) {
  const details = Array.isArray(data.detail)
    ? data.detail
    : data.detail
      ? [data.detail]
      : [];

  const validationErrors = Object.values(data.errors ?? {}).flat();

  return [...details, ...validationErrors, ...(data.errorCodes ?? [])].filter(
    Boolean,
  );
}

function extractError(err: unknown): ExtractedError {
  if (err instanceof AxiosError) {
    const data: ResponseData | undefined = err.response?.data;
    const status = data?.status ?? err.response?.status;
    const messages = data ? toMessages(data) : [];

    return {
      title: data?.title || defaultTitle,
      messages: messages.length > 0 ? messages : [defaultMessage],
      icon:
        status === HttpStatusCode.BadRequest ||
        status === HttpStatusCode.Conflict
          ? "warning"
          : "error",
    };
  }

  if (err instanceof Error && err.message) {
    return { title: defaultTitle, messages: [err.message], icon: "error" };
  }

  return { title: defaultTitle, messages: [defaultMessage], icon: "error" };
}

function escapeHtml(value: string) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function buildMessagesHtml(messages: string[]) {
  const style = "margin:0;font-size:1rem;font-weight:500;line-height:1.5";

  if (messages.length === 1) {
    return `<p style="${style}">${escapeHtml(messages[0])}</p>`;
  }

  const items = messages
    .map((message) => `<li>${escapeHtml(message)}</li>`)
    .join("");

  return `<ul style="${style};text-align:left;padding-left:1.25rem">${items}</ul>`;
}

interface ConfirmActionOptions {
  title: string;
  text: string;
  confirmButtonText: string;
  onConfirm: () => void;
}

export function confirmAction({
  title,
  text,
  confirmButtonText,
  onConfirm,
}: ConfirmActionOptions) {
  Swal.fire({
    icon: "question",
    title,
    text,
    showCancelButton: true,
    reverseButtons: true,
    confirmButtonText,
    confirmButtonColor: primaryColor,
    cancelButtonText: "Voltar",
    cancelButtonColor: "var(--color-text-secondary)",
  }).then((result) => {
    if (result.isConfirmed) onConfirm();
  });
}

export function fireError(err: unknown) {
  const { icon, title, messages } = extractError(err);

  Swal.fire({
    icon,
    title,
    html: buildMessagesHtml(messages),
    confirmButtonText: "Beleza!",
    confirmButtonColor: primaryColor,
    showCloseButton: true,
  });
}

export function fireToast(title: string) {
  Swal.fire({
    toast: true,
    position: "top",
    icon: "success",
    iconColor: "var(--color-secondary)",
    title,
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true,
  });
}
