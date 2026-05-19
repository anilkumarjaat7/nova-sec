export type AppRole = "ADMIN" | "EMPLOYEE" | "SELLER";

export type ApiSuccess<T> = {
  ok: true;
  data: T;
  meta?: Record<string, unknown>;
};

export type ApiFailure = {
  ok: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export type NavItem = {
  label: string;
  href: string;
};

export type DashboardMetric = {
  label: string;
  value: string;
  delta: string;
};
