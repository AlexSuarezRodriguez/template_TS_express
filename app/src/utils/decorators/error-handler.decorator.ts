export const handleErrors = (
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) => {
  const originalMethod = descriptor.value;

  descriptor.value = async function (...args: any[]) {
    try {
      return await originalMethod.apply(this, args);
    } catch (error: any) {
      const [, res] = args;

      console.error('error', error);

      const statusCode = error?.response?.status ?? error?.status ?? 500;
      const errorMessage =
        error?.response?.data?.detail ??
        error?.response?.data?.error ??
        error?.response?.statusText ??
        'Internal Server Error: ' + error;

      res.status(statusCode).json({ message: errorMessage });
    }
  };

  return descriptor;
};
